/**
 * Everything drawn in 3D: the room, light, dominoes, blocks, balls and the small build-time markers.
 * Knows nothing about tools or physics; it is told where things are.
 */
import {
  BoxGeometry, Color, ConeGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap,
  PerspectiveCamera, Quaternion, Raycaster, RingGeometry, SRGBColorSpace, Scene, SphereGeometry, Vector2, Vector3, WebGLRenderer,
} from '../../vendor/three.js';
import { CAMERA } from '../config.js';
import { startCentreY } from '../physics/world.js';
import { groundAt, landing } from '../room.js';
import { createDominoes, dominoMaterial } from './dominoes.js';
import { createLight } from './light.js';
import { buildRoom, createBlocks } from './room-view.js';

/** What each quality level spends: shadow map size, lacquer on the dominoes, and how far away they stay rounded. */
export const QUALITY = {
  low: { shadow: 1024, rich: false, near: 16, sharp: 1.25 },
  medium: { shadow: 1536, rich: false, near: 30, sharp: 1.75 },
  high: { shadow: 2560, rich: true, near: 48, sharp: 2 },
};

export function createStage(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const scene = new Scene(), camera = new PerspectiveCamera(CAMERA.fov, 1, 0.3, 500);
  const light = createLight(scene, renderer);
  const room = buildRoom(scene, { coarse, smoothness: Math.min(8, renderer.capabilities.getMaxAnisotropy()) });

  const looks = {};
  const lookOf = (rich) => (looks[rich] ??= dominoMaterial({ rich }));
  let quality = QUALITY.medium, stale = true;
  const dominoes = createDominoes(scene, lookOf(false)), ghosts = createDominoes(scene, dominoMaterial({ rich: false, ghost: true }), { shadows: false });
  const blocks = createBlocks(scene, room.blockMaterial);
  const balls = new InstancedMesh(new SphereGeometry(1, 36, 24), new MeshPhysicalMaterial({ roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 }), 60);
  balls.count = 0; balls.frustumCulled = false; balls.castShadow = balls.receiveShadow = true;
  scene.add(balls);

  const marks = new Group(), startMarks = new Group(), joinMarks = new Group(), shotMarks = new Group();
  scene.add(marks);
  marks.add(startMarks, shotMarks);
  scene.add(joinMarks);
  const joinInk = new MeshBasicMaterial({ color: '#1f9d61', toneMapped: false, depthTest: false });
  const accent = new MeshBasicMaterial({ color: '#e8552f', toneMapped: false });
  const point = new ConeGeometry(0.2, 0.42, 20).rotateX(Math.PI), hoop = new RingGeometry(0.42, 0.52, 40).rotateX(-Math.PI / 2);

  // The last run, faint, and the player's own guide dots. Neither can be picked or touched.
  const echoInk = dominoMaterial({ rich: false, ghost: true, opacity: 0.3 }), echoes = createDominoes(scene, echoInk, { shadows: false });
  const trailInk = new MeshBasicMaterial({ color: '#e8552f', toneMapped: false }), markInk = new MeshBasicMaterial({ color: '#2458e6', toneMapped: false });
  const echoBallInk = new MeshStandardMaterial({ roughness: 0.4, transparent: true, opacity: 0.4 });
  const bead = new SphereGeometry(1, 10, 8), lists = {};
  /** Shows a list of small round things, growing its buffer when needed. */
  function beads(name, list, ink, size, flat = 1) {
    let mesh = lists[name];
    if (!mesh || mesh.instanceMatrix.count < list.length) {
      if (mesh) { scene.remove(mesh); mesh.dispose(); }
      mesh = lists[name] = new InstancedMesh(name === 'balls' ? balls.geometry : bead, ink, Math.max(64, Math.ceil(list.length * 1.5)));
      mesh.frustumCulled = false;
      scene.add(mesh);
    }
    mesh.count = list.length;
    list.forEach((b, i) => { const r = b.r ?? size; mesh.setMatrixAt(i, m.compose(p.set(b.x, b.y, b.z), q.identity(), sc.set(r, r * flat, r))); if (b.color) mesh.setColorAt(i, new Color(b.color)); });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  const m = new Matrix4(), q = new Quaternion(), p = new Vector3(), sc = new Vector3(), eye = new Vector3();
  const ray = new Raycaster(), ndc = new Vector2();
  let width = 1, height = 1, ratio = 1;

  return {
    camera, renderer,
    get size() { return { width, height, ratio }; },
    get sharp() { return quality.sharp; },

    setTheme(id) { light.set(id); room.set(id); stale = true; },
    setQuality(id) {
      quality = QUALITY[id];
      light.resolution(quality.shadow);
      dominoes.setMaterial(lookOf(quality.rich));
      stale = true;
    },

    resize(w, h, pixelRatio) {
      width = Math.max(1, w); height = Math.max(1, h); ratio = pixelRatio;
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Keep the view as wide as it is tall on upright phones.
      camera.fov = camera.aspect < 1 ? Math.min(62, (2 * Math.atan(Math.tan((CAMERA.fov * Math.PI) / 360) / Math.max(0.62, camera.aspect)) * 180) / Math.PI) : CAMERA.fov;
      camera.updateProjectionMatrix();
    },

    /** Shows a freshly expanded layout, everything standing. */
    show(built, lit) {
      dominoes.show(built.dominoes, lit);
      blocks.show(built.boxes);
      balls.count = built.balls.length;
      built.balls.forEach((b, i) => {
        balls.setMatrixAt(i, m.compose(p.set(b.x, b.y, b.z), q.identity(), sc.setScalar(b.r)));
        balls.setColorAt(i, new Color(b.color));
      });
      balls.instanceMatrix.needsUpdate = true;
      if (balls.instanceColor) balls.instanceColor.needsUpdate = true;
      stale = true;
    },

    /** See-through preview of a line being drawn or a piece being moved. */
    ghost(part) {
      const list = part?.dominoes ?? [];
      ghosts.show(list.length > 1600 ? list.filter((_, i) => i % Math.ceil(list.length / 1600) === 0) : list);
      blocks.ghost(part?.boxes ?? []);
    },

    /** Makes dominoes vanish until the next `show`. */
    hide(indexes) { for (const i of indexes) dominoes.place(i, 0, -9, 0, 0, 0, 0, 1, 1e-4); dominoes.flush(); stale = true; },
    /** Shows how the last run went (see trace.js), or nothing. `stale`: the build has changed since. */
    echo(run, stale = false) {
      echoInk.opacity = stale ? 0.14 : 0.3;
      echoBallInk.opacity = stale ? 0.2 : 0.4;
      trailInk.color.set(stale ? '#8d8780' : '#e8552f');
      const list = run?.dominoes ?? [];
      echoes.show(list.map((d) => ({ ...d, x: d.pose[0], z: d.pose[2] })));
      list.forEach((d, i) => echoes.place(i, ...d.pose, d.s));
      echoes.flush();
      const at = ([x, y, z]) => ({ x, y, z });
      beads('trail', (run?.paths ?? []).flatMap((path) => path.map(at)), trailInk, 0.065);
      beads('ends', (run?.ends ?? []).map((e) => ({ ...at(e.at), y: groundAt(e.at[0], e.at[2]) + 0.03 })), trailInk, 0.32, 0.12);
      beads('balls', (run?.balls ?? []).map((b) => ({ ...at(b.pose), r: b.r, color: b.color })), echoBallInk, 1);
    },
    /** The player's guide dots. @param {{x, y, z, lit}[]} list */
    dots(list) { beads('dots', list.map((d) => ({ x: d.x, y: d.y + 0.03, z: d.z, r: d.lit ? 0.3 : 0.2 })), markInk, 0.2, 0.3); },

    /** Rings round the line ends that a stroke is about to join. */
    markJoins(list) {
      while (joinMarks.children.length < list.length) joinMarks.add(new Mesh(hoop, joinInk));
      joinMarks.children.forEach((g, i) => { const e = list[i]; g.visible = Boolean(e); if (e) { g.position.set(e.x, e.y + 0.07, e.z); g.scale.setScalar(Math.max(1.5, camera.position.distanceTo(g.position) / 16)); } });
    },

    /** Lights up the dominoes for which test(domino) is true. */
    glow(list, test) { dominoes.light(list, test); },

    /**
     * Moves bodies. @param {Float32Array} poses id, x, y, z, qx, qy, qz, qw for each; ids ≥ n are balls
     * @param {number} n how many bodies are dominoes
     */
    pose(poses, n, scales, radii) {
      let ball = false;
      for (let k = 0; k < poses.length; k += 8) {
        const i = poses[k];
        if (i < n) dominoes.place(i, poses[k + 1], poses[k + 2], poses[k + 3], poses[k + 4], poses[k + 5], poses[k + 6], poses[k + 7], scales[i].s);
        else {
          balls.setMatrixAt(i - n, m.compose(p.set(poses[k + 1], poses[k + 2], poses[k + 3]), q.set(poses[k + 4], poses[k + 5], poses[k + 6], poses[k + 7]), sc.setScalar(radii[i - n].r)));
          ball = true;
        }
      }
      if (!poses.length) return;
      dominoes.flush();
      if (ball) balls.instanceMatrix.needsUpdate = true;
      stale = true;
    },

    /** A bobbing arrow over every domino that Topple will push. */
    markStart(list, seconds) {
      while (startMarks.children.length < list.length) {
        const g = new Group(), ring = new Mesh(hoop, accent);
        ring.position.y = 0.06;
        g.add(new Mesh(point, accent), ring);
        startMarks.add(g);
      }
      startMarks.children.forEach((g, i) => {
        const d = list[i];
        g.visible = Boolean(d);
        if (!d) return;
        g.position.set(d.x, d.y, d.z);
        // Grows with distance, so it can still be found from across the room.
        g.scale.setScalar(Math.max(1, d.s * 0.9, camera.position.distanceTo(g.position) / 26));
        g.children[0].position.y = 1.55 + Math.sin(seconds * 3.2 + i) * 0.09;
      });
    },
    showMarks(v) { marks.visible = v; },

    /** Little cameras where the player placed shots. */
    markShots(poses) {
      while (shotMarks.children.length > poses.length) shotMarks.remove(shotMarks.children[shotMarks.children.length - 1]);
      while (shotMarks.children.length < poses.length) {
        const g = new Group();
        g.add(new Mesh(new BoxGeometry(0.5, 0.36, 0.62), accent));
        const lens = new Mesh(new ConeGeometry(0.24, 0.36, 18), accent);
        lens.rotation.x = -Math.PI / 2;
        lens.position.z = 0.42;
        g.add(lens);
        shotMarks.add(g);
      }
      poses.forEach((s, i) => { const g = shotMarks.children[i]; g.position.set(...s.eye); g.lookAt(...s.target); });
    },

    /** @returns {{x, y, z} | null} the spot in the room under a screen point: a tabletop, or open floor */
    surface(px, py) {
      ray.setFromCamera(ndc.set((px / width) * 2 - 1, 1 - (py / height) * 2), camera);
      const { origin: o, direction: d } = ray.ray;
      return landing([o.x, o.y, o.z], [d.x, d.y, d.z]);
    },
    /** @returns {{x, z} | null} where a screen point meets the level plane at height y */
    ground(px, py, y = 0) {
      ray.setFromCamera(ndc.set((px / width) * 2 - 1, 1 - (py / height) * 2), camera);
      const { origin: o, direction: d } = ray.ray;
      if (d.y > -0.02) return null;
      const t = (y - o.y) / d.y;
      return t > 0 ? { x: o.x + d.x * t, z: o.z + d.z * t } : null;
    },
    /** Index of the domino under a screen point, with a little slack for fingertips, or -1. */
    pick(px, py, list, poses, slack = 16, skip = null) {
      let best = -1, bestDepth = Infinity, bestMiss = slack;
      for (let i = 0; i < list.length; i++) {
        if (skip?.has(i)) continue;
        const k = i * 7, s = list[i].s;
        if (poses) p.set(poses[k], poses[k + 1], poses[k + 2]); else p.set(list[i].x, startCentreY(list[i]), list[i].z);
        const depth = p.distanceTo(camera.position);
        p.project(camera);
        if (p.z > 1) continue;
        const scale = height / (2 * Math.tan((camera.fov * Math.PI) / 360) * depth) * s;
        const dx = Math.abs(((p.x + 1) / 2) * width - px), dy = Math.abs(((1 - p.y) / 2) * height - py);
        const miss = Math.hypot(Math.max(0, dx - scale * 0.24), Math.max(0, dy - scale * 0.46));
        if (miss < bestMiss - 1 || (miss <= bestMiss && depth < bestDepth)) { best = i; bestMiss = miss; bestDepth = depth; }
      }
      return best;
    },
    toScreen(x, y, z) { p.set(x, y, z).project(camera); return { x: ((p.x + 1) / 2) * width, y: ((1 - p.y) / 2) * height, behind: p.z > 1 }; },

    render(rig) {
      camera.position.copy(eye.set(...rig.eye));
      camera.lookAt(...rig.target);
      const near = Math.max(0.12, Math.min(2, rig.distance * 0.05));
      if (Math.abs(near - camera.near) > 0.1) { camera.near = near; camera.updateProjectionMatrix(); }
      room.look(rig.eye, rig.target);
      dominoes.detail(eye, quality.near);
      // Shadows are only drawn again when something in them moved.
      if (light.follow(rig.target, rig.distance) || stale) { renderer.shadowMap.needsUpdate = true; stale = false; }
      renderer.render(scene, camera);
    },
  };
}
