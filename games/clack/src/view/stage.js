/**
 * Everything drawn in 3D: table, light, dominoes, blocks, balls and the small build-time markers.
 * Knows nothing about tools or physics; it is told where things are.
 */
import {
  BackSide, Color, ConeGeometry, DirectionalLight, DynamicDrawUsage, Fog, Group, HemisphereLight, InstancedBufferAttribute, InstancedMesh,
  Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, CircleGeometry,
  Quaternion, Raycaster, RingGeometry, SRGBColorSpace, Scene, SphereGeometry, BoxGeometry, Vector2, Vector3, WebGLRenderer,
} from '../../vendor/three.js';
import { CAMERA, DOMINO, LIMITS } from '../config.js';
import { startCentreY, startRotation } from '../physics/world.js';
import { softBox } from './domino-geometry.js';
import { THEMES } from './themes.js';

const linear = new Map();
/** '#rrggbb' → linear RGB, remembered because thousands of dominoes share a few colours. */
function linearRgb(hex) {
  let c = linear.get(hex);
  if (!c) { const k = new Color(hex); c = [k.r, k.g, k.b]; if (linear.size < 4000) linear.set(hex, c); }
  return c;
}

export function createStage(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  scene.background = new Color('#e9dcc7');
  scene.fog = new Fog('#e9dcc7', 40, 160);
  const camera = new PerspectiveCamera(CAMERA.fov, 1, 0.3, 500);

  const hemi = new HemisphereLight('#fff', '#999', 1.5);
  const sun = new DirectionalLight('#fff', 2.5);
  sun.castShadow = true;
  const coarse = matchMedia('(pointer: coarse)').matches;
  sun.shadow.mapSize.set(coarse ? 1536 : 2048, coarse ? 1536 : 2048);
  sun.shadow.radius = 2.2;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(hemi, sun, sun.target);

  // Fully fogged, so the backdrop always matches the far edge of the table.
  const sky = new Mesh(new SphereGeometry(410, 24, 12), new MeshBasicMaterial({ side: BackSide }));
  scene.add(sky);
  const table = makeTable();
  scene.add(table.mesh);

  const dominoes = makeDominoes(LIMITS.dominoes, false), ghosts = makeDominoes(1500, true);
  scene.add(dominoes.mesh, ghosts.mesh);

  const blockMat = new MeshStandardMaterial({ roughness: 0.75 });
  const blocks = instanced(new BoxGeometry(2, 2, 2), blockMat, 6000), ghostBlocks = instanced(blocks.geometry, new MeshStandardMaterial({ roughness: 0.75, transparent: true, opacity: 0.45 }), 1500);
  ghostBlocks.castShadow = false;
  const balls = instanced(new SphereGeometry(1, 32, 20), new MeshStandardMaterial({ roughness: 0.22, metalness: 0.05 }), 60);
  scene.add(blocks, ghostBlocks, balls);

  const marks = new Group();
  scene.add(marks);
  const accent = new MeshBasicMaterial({ color: '#e8552f', toneMapped: false });
  const point = new ConeGeometry(0.2, 0.42, 20).rotateX(Math.PI), hoop = new RingGeometry(0.42, 0.52, 40).rotateX(-Math.PI / 2);
  const startMarks = new Group();
  marks.add(startMarks);
  const shotMarks = new Group();
  marks.add(shotMarks);

  const m = new Matrix4(), q = new Quaternion(), p = new Vector3(), sc = new Vector3();
  const ray = new Raycaster(), ndc = new Vector2();
  let width = 1, height = 1, ratio = 1, theme = THEMES.studio, count = 0;

  function instanced(geometry, material, max) {
    const mesh = new InstancedMesh(geometry, material, max);
    mesh.count = 0;
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  }

  /** Two colours per domino: c1 everywhere, c2 on the face that lands facing up. */
  function makeDominoes(max, ghost) {
    const geometry = softBox(DOMINO.w, DOMINO.h, DOMINO.t, 0.028);
    const attr = (name, size) => {
      const a = new InstancedBufferAttribute(new Float32Array(max * size), size);
      geometry.setAttribute(name, a);
      return a;
    };
    const c1 = attr('aFront', 3), c2 = attr('aBack', 3), glow = attr('aGlow', 1);
    const material = new MeshStandardMaterial({ roughness: 0.34, metalness: 0, transparent: ghost, opacity: ghost ? 0.62 : 1 });
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec3 aFront; attribute vec3 aBack; attribute float aGlow; varying vec3 vTint; varying float vGlow; varying float vUp;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint = mix(aFront, aBack, step(0.5, -normal.z)); vGlow = aGlow; vUp = (instanceMatrix * vec4(position, 1.0)).y;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vTint; varying float vGlow; varying float vUp;')
        // The darker foot stands in for ambient occlusion: it plants thousands of pieces on the table for free.
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = vTint * mix(0.6, 1.0, smoothstep(-0.02, 0.42, vUp));')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vGlow * (vec3(0.05) + vTint * 0.4);');
    };
    const mesh = instanced(geometry, material, max);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    if (ghost) mesh.castShadow = false;
    return { mesh, c1, c2, glow };
  }

  function makeTable() {
    const material = new MeshStandardMaterial({ roughness: 0.92 });
    const uniforms = { uDots: { value: 1 }, uDotColor: { value: new Color('#8a745a') } };
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vTable;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTable = vec2(position.x, position.y);');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vTable; uniform float uDots; uniform vec3 uDotColor;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 g = abs(fract(vTable * 0.5) - 0.5) * 2.0;
          float d = length(1.0 - g) , px = fwidth(vTable.x) + fwidth(vTable.y);
          float dot1 = (1.0 - smoothstep(0.045, 0.045 + px, d)) * (1.0 - smoothstep(0.06, 0.2, px));
          diffuseColor.rgb = mix(diffuseColor.rgb, uDotColor, dot1 * uDots * 0.55);`);
    };
    const mesh = new Mesh(new CircleGeometry(420, 72), material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    return { mesh, material, uniforms };
  }

  const setColor = (attr, i, hex) => attr.array.set(linearRgb(hex), i * 3);

  function placeStart(set, i, d) {
    const r = startRotation(d);
    m.compose(p.set(d.x, startCentreY(d), d.z), q.set(...r), sc.setScalar(d.s));
    m.toArray(set.mesh.instanceMatrix.array, i * 16);
    setColor(set.c1, i, d.c1);
    setColor(set.c2, i, d.c2);
  }
  function flush(set, n) {
    set.mesh.count = n;
    set.mesh.instanceMatrix.clearUpdateRanges();
    for (const a of [set.mesh.instanceMatrix, set.c1, set.c2, set.glow]) a.needsUpdate = true;
  }
  function fillBoxes(mesh, boxes) {
    const n = Math.min(boxes.length, mesh.instanceMatrix.count);
    for (let i = 0; i < n; i++) {
      const b = boxes[i];
      m.compose(p.set(b.x, b.y, b.z), q.set(0, Math.sin(b.yaw / 2), 0, Math.cos(b.yaw / 2)), sc.set(b.hx, b.hy, b.hz));
      mesh.setMatrixAt(i, m);
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
  }

  return {
    camera, renderer,
    get size() { return { width, height, ratio }; },

    setTheme(id) {
      theme = THEMES[id];
      table.material.color.set(theme.table);
      table.uniforms.uDotColor.value.set(theme.dots);
      hemi.color.set(theme.sky); hemi.groundColor.set(theme.ground); hemi.intensity = theme.fill;
      sun.color.set(theme.sun); sun.intensity = theme.sunPower;
      // Fog takes the colour the lit table has, worked out from the lights, so there's no line at the horizon.
      const lit = scene.fog.color.set(theme.table), a = hemi.color, b = sun.color, k = theme.fill / Math.PI, j = (theme.sunPower * 0.896) / Math.PI;
      lit.setRGB(lit.r * (a.r * k + b.r * j), lit.g * (a.g * k + b.g * j), lit.b * (a.b * k + b.b * j));
      scene.background.copy(lit);
      blockMat.color.set(theme.block); ghostBlocks.material.color.set(theme.block);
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
    show(built) {
      count = built.dominoes.length;
      built.dominoes.forEach((d, i) => placeStart(dominoes, i, d));
      dominoes.glow.array.fill(0, 0, count);
      flush(dominoes, count);
      fillBoxes(blocks, built.boxes);
      balls.count = built.balls.length;
      built.balls.forEach((b, i) => {
        balls.setMatrixAt(i, m.compose(p.set(b.x, b.y, b.z), q.identity(), sc.setScalar(b.r)));
        balls.setColorAt(i, new Color(b.color));
      });
      balls.instanceMatrix.needsUpdate = true;
      if (balls.instanceColor) balls.instanceColor.needsUpdate = true;
    },

    /** See-through preview of a line being drawn. */
    ghost(part) {
      const n = Math.min(part?.dominoes.length ?? 0, 1500);
      for (let i = 0; i < n; i++) placeStart(ghosts, i, part.dominoes[i]);
      flush(ghosts, n);
      fillBoxes(ghostBlocks, part?.boxes ?? []);
    },

    /** Lights up the dominoes for which test(domino, i) is true. */
    glow(list, test) {
      list.forEach((d, i) => { dominoes.glow.array[i] = test && test(d, i) ? 1 : 0; });
      dominoes.glow.needsUpdate = true;
    },

    /**
     * Draws moving bodies between two physics states.
     * @param {Iterable<number>} ids bodies to update; ids ≥ n are balls
     */
    pose(physics, ids, scales, radii, alpha) {
      const { now, before, n } = physics, out = dominoes.mesh.instanceMatrix.array;
      let lo = Infinity, hi = -1, ball = false;
      for (const i of ids) {
        const k = i * 7, dot = now[k + 3] * before[k + 3] + now[k + 4] * before[k + 4] + now[k + 5] * before[k + 5] + now[k + 6] * before[k + 6];
        const sign = dot < 0 ? -1 : 1, mix = (j) => before[k + j] + (now[k + j] - before[k + j]) * alpha;
        const turn = (j) => before[k + j] * sign + (now[k + j] - before[k + j] * sign) * alpha;
        p.set(mix(0), mix(1), mix(2));
        q.set(turn(3), turn(4), turn(5), turn(6)).normalize();
        if (i < n) {
          m.compose(p, q, sc.setScalar(scales[i].s)).toArray(out, i * 16);
          lo = Math.min(lo, i); hi = Math.max(hi, i);
        } else {
          balls.setMatrixAt(i - n, m.compose(p, q, sc.setScalar(radii[i - n].r)));
          ball = true;
        }
      }
      if (hi >= 0) {
        const a = dominoes.mesh.instanceMatrix;
        a.clearUpdateRanges();
        a.addUpdateRange(lo * 16, (hi - lo + 1) * 16);
        a.needsUpdate = true;
      }
      if (ball) balls.instanceMatrix.needsUpdate = true;
    },

    /** A bobbing arrow over every domino that Topple will push. */
    markStart(list, seconds) {
      while (startMarks.children.length < list.length) {
        const g = new Group(), ring = new Mesh(hoop, accent);
        ring.position.y = 0.015;
        g.add(new Mesh(point, accent), ring);
        startMarks.add(g);
      }
      startMarks.children.forEach((g, i) => {
        const d = list[i];
        g.visible = Boolean(d);
        if (!d) return;
        g.position.set(d.x, d.y, d.z);
        g.scale.setScalar(Math.max(1, d.s * 0.9));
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

    dots(v) { table.uniforms.uDots.value = v; },

    /** @returns {{x, z} | null} where a screen point meets the table (or a plane at height y) */
    ground(px, py, y = 0) {
      ray.setFromCamera(ndc.set((px / width) * 2 - 1, 1 - (py / height) * 2), camera);
      const { origin: o, direction: d } = ray.ray;
      if (d.y > -0.02) return null;
      const t = (y - o.y) / d.y;
      return { x: o.x + d.x * t, z: o.z + d.z * t };
    },
    /** Index of the domino under a screen point, with a little slack for fingertips, or -1. */
    pick(px, py, list, poses, slack = 16) {
      let best = -1, bestDepth = Infinity, bestMiss = slack;
      for (let i = 0; i < list.length; i++) {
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
      camera.position.set(...rig.eye);
      camera.lookAt(...rig.target);
      const reach = Math.min(70, Math.max(11, rig.distance * 0.95));
      const texel = (reach * 2) / sun.shadow.mapSize.x;
      const snap = (v) => Math.round(v / texel) * texel;
      sun.target.position.set(snap(rig.target[0]), 0, snap(rig.target[2]));
      sun.position.copy(sun.target.position).add(p.set(-0.52 * reach, 1.35 * reach, 0.42 * reach));
      const c = sun.shadow.camera;
      if (Math.abs(c.right - reach) > 0.5) {
        c.left = c.bottom = -reach; c.right = c.top = reach; c.near = 0.1; c.far = reach * 3.4;
        c.updateProjectionMatrix();
      }
      scene.fog.near = Math.max(32, rig.distance * 1.5);
      scene.fog.far = Math.min(400, Math.max(130, rig.distance * 4.5));
      renderer.render(scene, camera);
    },
  };
}
