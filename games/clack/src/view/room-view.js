/** Builds the room you see from the description in room.js: floor, rug, furniture, walls, windows, lamp. */
import {
  BoxGeometry, Color, CylinderGeometry, DoubleSide, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SphereGeometry, Vector2,
} from '../../vendor/three.js';
import { FURNITURE, ROOM, RUG, WINDOWS } from '../room.js';
import { THEMES } from './themes.js';
import { rug as rugPicture, wood } from './textures.js';

/** Wood look: finer grain close up, and shine that follows the grain. */
function woodMaterial(map, { rough, scale, color = '#fff' }) {
  const material = new MeshStandardMaterial({ map, color, roughness: rough });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPlace;varying vec3 vFace;').replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vPlace = (instanceMatrix * vec4(position, 1.0)).xyz;
        #else
          vPlace = (modelMatrix * vec4(position, 1.0)).xyz;
        #endif
        vFace = normal;`);
    // Mapped by place in the room, so every board has the same grain size and no texture coordinates.
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPlace;varying vec3 vFace;')
      .replace('#include <map_fragment>', `
        vec3 facing = abs(vFace);
        vec2 at = facing.y > 0.5 ? vPlace.zx : facing.x > 0.5 ? vPlace.yz : vPlace.yx;
        vec4 board = texture2D(map, at / ${scale.toFixed(1)});
        float fine = texture2D(map, at * vec2(3.7, 1.3) / ${scale.toFixed(1)}).g;
        diffuseColor.rgb *= board.rgb * (0.8 + 0.42 * smoothstep(0.1, 0.6, fine));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness + 0.3 * (0.35 - board.g) + 0.12 * (0.4 - fine);');
  };
  return material;
}

export function buildRoom(scene, { coarse, smoothness }) {
  const size = coarse ? 1024 : 2048;
  const oak = wood(size, smoothness, { planks: 9, seed: 5, tones: [[30, 38, 52], [28, 40, 47], [32, 36, 56], [27, 36, 43]] });
  const walnut = wood(size, smoothness, { planks: 4, seed: 11, joints: false, seam: 0.12, tones: [[24, 40, 31], [22, 38, 27], [25, 42, 34]] });
  const birch = wood(1024, smoothness, { planks: 4, seed: 21, joints: false, seam: 0.1, tones: [[36, 46, 70], [34, 44, 66]] });

  const mesh = (geometry, material, x, y, z, { cast = true, into = scene } = {}) => {
    const o = new Mesh(geometry, material);
    o.position.set(x, y, z);
    o.castShadow = cast; o.receiveShadow = true;
    into.add(o);
    return o;
  };
  const box = (w, h, d) => new BoxGeometry(w, h, d);
  const flat = (w, d) => new PlaneGeometry(w, d).rotateX(-Math.PI / 2);

  const floorWood = woodMaterial(oak, { rough: 0.42, scale: 24 });
  mesh(box(ROOM.hx * 2 + 2, 1.4, ROOM.hz * 2 + 2), floorWood, 0, -0.7, 0, { cast: false });

  const weave = rugPicture(1024, smoothness);
  mesh(flat(RUG.hx * 2, RUG.hz * 2), new MeshStandardMaterial({ map: weave, roughness: 0.97 }), RUG.x, 0.03, RUG.z, { cast: false });
  // A thicker edge, so it reads as cloth lying on wood.
  mesh(box(RUG.hx * 2 + 0.16, 0.05, RUG.hz * 2 + 0.16), new MeshStandardMaterial({ color: '#4d3d39', roughness: 1 }), RUG.x, 0.0, RUG.z, { cast: false });

  const tableWood = { big: woodMaterial(walnut, { rough: 0.34, scale: 22 }), low: woodMaterial(birch, { rough: 0.38, scale: 20 }), shelf: new MeshStandardMaterial({ color: '#f1ede4', roughness: 0.5 }), stool: woodMaterial(birch, { rough: 0.4, scale: 14, color: '#d9896a' }) };
  const shade = shadeTexture();
  for (const f of FURNITURE) {
    const m = tableWood[f.id];
    // Light can't get under furniture; a soft dark patch does what a real room would.
    const dark = new Mesh(flat(f.hx * 2.5, f.hz * 2.7), shade);
    dark.position.set(f.x, 0.05, f.z);
    dark.renderOrder = 1;
    scene.add(dark);
    if (f.slab) {
      mesh(box(f.hx * 2, f.slab, f.hz * 2), m, f.x, f.top - f.slab / 2, f.z);
      mesh(box(f.hx * 2 - 3, 0.9, f.hz * 2 - 3), m, f.x, f.top - f.slab - 0.45, f.z);
      for (const i of [-1, 1]) for (const j of [-1, 1]) mesh(new CylinderGeometry(f.leg, f.leg * 0.62, f.top - f.slab, 16), m, f.x + i * (f.hx - f.leg - 0.8), (f.top - f.slab) / 2, f.z + j * (f.hz - f.leg - 0.8));
    } else {
      mesh(box(f.hx * 2, 0.7, f.hz * 2), tableWood.low, f.x, f.top - 0.35, f.z);
      mesh(box(f.hx * 2 - 0.5, f.top - 1.9, f.hz * 2 - 0.5), m, f.x, (f.top - 1.9) / 2 + 1.2, f.z);
      const doors = 4, w = (f.hx * 2 - 0.5) / doors;
      for (let i = 0; i < doors; i++) {
        const x = f.x - f.hx + 0.25 + (i + 0.5) * w;
        mesh(box(w - 0.24, f.top - 2.6, 0.24), m, x, (f.top - 1.9) / 2 + 1.2, f.z + f.hz - 0.2);
        mesh(new SphereGeometry(0.26, 14, 10), brass(), x + (i % 2 ? -1 : 1) * (w / 2 - 0.9), f.top * 0.62, f.z + f.hz + 0.1);
      }
      for (const i of [-1, 1]) for (const j of [-1, 1]) mesh(new CylinderGeometry(0.4, 0.3, 1.2, 10), tableWood.low, f.x + i * (f.hx - 1.5), 0.6, f.z + j * (f.hz - 1.2));
    }
  }

  // Walls are only drawn from inside, so looking in from any side opens the room like a doll's house.
  const plaster = new MeshStandardMaterial({ color: '#e6dccb', roughness: 0.95 }), accent = new MeshStandardMaterial({ color: '#5f8583', roughness: 0.95 });
  const white = new MeshStandardMaterial({ color: '#f6f2ea', roughness: 0.55 });
  const glass = new MeshBasicMaterial({ color: '#fff', side: DoubleSide });
  const walls = [
    { id: 'left', length: ROOM.hz * 2, turn: Math.PI / 2, x: -ROOM.hx, z: 0, flip: -1, material: accent },
    { id: 'back', length: ROOM.hx * 2, turn: 0, x: 0, z: -ROOM.hz, flip: 1, material: plaster },
    { id: 'right', length: ROOM.hz * 2, turn: -Math.PI / 2, x: ROOM.hx, z: 0, flip: 1, material: plaster },
    { id: 'front', length: ROOM.hx * 2, turn: Math.PI, x: 0, z: ROOM.hz, flip: -1, material: plaster },
  ].map((w) => {
    const g = new Group(), L = w.length, H = ROOM.height;
    g.position.set(w.x, 0, w.z);
    g.rotation.y = w.turn;
    scene.add(g);
    const part = (x0, x1, y0, y1) => { if (x1 - x0 > 0.01 && y1 - y0 > 0.01) mesh(new PlaneGeometry(x1 - x0, y1 - y0), w.material, (x0 + x1) / 2, (y0 + y1) / 2, 0, { cast: false, into: g }); };
    const hole = WINDOWS.find((q) => q.wall === w.id);
    if (hole) {
      const c = hole.at * w.flip, a = c - hole.half, b = c + hole.half, lo = hole.y - hole.tall, hi = hole.y + hole.tall;
      part(-L / 2, a, 0, H); part(b, L / 2, 0, H); part(a, b, 0, lo); part(a, b, hi, H);
      const bar = (wd, ht, x, y, deep = 0.7) => mesh(box(wd, ht, deep), white, x, y, -0.1, { cast: false, into: g });
      bar(hole.half * 2 + 2, 1, c, hi + 0.5, 1.3); bar(hole.half * 2 + 3, 1, c, lo - 0.5, 3.4);
      bar(1, hole.tall * 2, a - 0.5, hole.y, 1.3); bar(1, hole.tall * 2, b + 0.5, hole.y, 1.3);
      bar(0.7, hole.tall * 2, c - hole.half / 3, hole.y); bar(0.7, hole.tall * 2, c + hole.half / 3, hole.y); bar(hole.half * 2, 0.7, c, hole.y);
      mesh(new PlaneGeometry(hole.half * 2, hole.tall * 2), glass, c, hole.y, -0.6, { cast: false, into: g });
    } else part(-L / 2, L / 2, 0, H);
    mesh(box(L, 2, 0.5), white, 0, 1, 0.25, { cast: false, into: g });
    return { ...w, group: g };
  });
  decorate(walls, { mesh, box, white });

  // The pendant over the big table.
  const big = FURNITURE[0], lamp = new Group();
  lamp.position.set(big.x, 41, big.z);
  scene.add(lamp);
  const enamel = new MeshStandardMaterial({ color: '#d2573a', roughness: 0.35, side: DoubleSide });
  const bowl = new LatheGeometry([[0.7, 3.2], [1.1, 3], [1.5, 2.4], [3.4, 1.4], [5, -0.4], [5.6, -2]].map(([x, y]) => new Vector2(x, y)), 40);
  mesh(bowl, enamel, 0, 0, 0, { into: lamp, cast: false });
  const bulb = new MeshBasicMaterial({ color: '#fff' });
  mesh(new SphereGeometry(1.5, 20, 14), bulb, 0, -0.6, 0, { into: lamp, cast: false });
  mesh(new CylinderGeometry(0.09, 0.09, 14, 6), new MeshStandardMaterial({ color: '#2b2724' }), 0, 9, 0, { into: lamp, cast: false });

  const warm = new Color();
  return {
    set(id) {
      const t = THEMES[id];
      glass.color.set(t.glass).multiplyScalar(t.lamps > 0.5 ? 0.8 : 1.6);
      bulb.color.copy(warm.set('#ffd9a0')).multiplyScalar(0.7 + t.lamps * 2.4);
      enamel.emissive.set('#ff7a3c'); enamel.emissiveIntensity = t.lamps * 0.35;
    },
    /** Opens the wall between the eye and the room. */
    look([x, y, z], [tx, ty, tz]) {
      walls[0].group.visible = x > -ROOM.hx; walls[1].group.visible = z > -ROOM.hz;
      walls[2].group.visible = x < ROOM.hx; walls[3].group.visible = z < ROOM.hz;
      // The lamp steps aside when it hangs in the way of what you're looking at.
      const t = (y - 38) / Math.max(1e-3, y - ty);
      lamp.visible = t < 0 || t > 1 || Math.hypot(x + (tx - x) * t - big.x, z + (tz - z) * t - big.z) > 24;
    },
    blockMaterial: woodMaterial(birch, { rough: 0.55, scale: 12 }),
  };
}

const brass = () => new MeshStandardMaterial({ color: '#c79a4b', metalness: 1, roughness: 0.3 });

/** Pictures, a shelf of books and curtains. High enough on the walls to stay out of the way. */
function decorate(walls, { mesh, box, white }) {
  const [left, back, right] = walls;
  const cloth = new MeshStandardMaterial({ color: '#efe3cd', roughness: 1 });
  for (const w of [left, back]) {
    const h = WINDOWS.find((q) => q.wall === w.id), c = h.at * w.flip;
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) mesh(new CylinderGeometry(0.62, 0.75, h.tall * 2 + 7, 10), cloth, c + s * (h.half + 1.8 + i * 0.95), h.y - 1, 0.9 + (i % 2) * 0.35, { into: w.group, cast: false });
    mesh(new CylinderGeometry(0.22, 0.22, h.half * 2 + 16, 10).rotateZ(Math.PI / 2), brass(), c, h.y + h.tall + 3, 1.2, { into: w.group, cast: false });
  }
  mesh(box(26, 0.7, 4.4), white, -26, 27, 2.2, { into: back.group });
  const hues = ['#c8452f', '#27506a', '#e0a33a', '#efe3cd', '#3f7d63', '#7a4a78', '#d97a5c'];
  let x = -38;
  for (let i = 0; i < 17; i++) {
    const w = 0.8 + ((i * 37) % 10) / 14, h = 4.4 + ((i * 53) % 10) / 4;
    mesh(box(w, h, 3.1), new MeshStandardMaterial({ color: hues[(i * 3) % hues.length], roughness: 0.75 }), x + w / 2, 27.35 + h / 2, 1.9, { into: back.group });
    x += w + 0.05;
  }
  const frames = [['#e0a33a', '#c8452f', -12, 29, 8, 10], ['#27506a', '#efe3cd', 0, 31, 9, 13], ['#3f7d63', '#e9b04a', 13, 28, 10, 8]];
  for (const [bg, ink, fx, y, w, h] of frames) {
    mesh(box(w + 1, h + 1, 0.5), white, fx, y, 0.25, { into: right.group, cast: false });
    mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({ color: bg, roughness: 0.8 }), fx, y, 0.52, { into: right.group, cast: false });
    mesh(new CylinderGeometry(Math.min(w, h) * 0.28, Math.min(w, h) * 0.28, 0.05, 30).rotateX(Math.PI / 2), new MeshStandardMaterial({ color: ink, roughness: 0.8 }), fx, y - h * 0.08, 0.56, { into: right.group, cast: false });
  }
}

/** A dark patch with soft edges, for the floor under furniture. */
function shadeTexture() {
  const material = new MeshBasicMaterial({ color: '#140a05', transparent: true, depthWrite: false });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = uv;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vAt;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec2 e = smoothstep(vec2(0.0), vec2(0.3), 0.5 - abs(vAt - 0.5)); diffuseColor.a = 0.5 * e.x * e.y;');
  };
  return material;
}

/** Wooden steps and posts under raised lines. */
export function createBlocks(scene, material, limit = 9000) {
  const make = (m, max) => { const o = new InstancedMesh(new BoxGeometry(2, 2, 2), m, max); o.count = 0; o.frustumCulled = false; scene.add(o); return o; };
  const solid = make(material, limit), faint = make(new MeshStandardMaterial({ color: '#e8cfa6', transparent: true, opacity: 0.45 }), 1600);
  solid.castShadow = solid.receiveShadow = true;
  const m = new Matrix4();
  const fill = (o, boxes) => {
    const n = Math.min(boxes.length, o.instanceMatrix.count);
    for (let i = 0; i < n; i++) {
      const b = boxes[i], c = Math.cos(b.yaw), s = Math.sin(b.yaw);
      m.set(c * b.hx, 0, s * b.hz, b.x, 0, b.hy, 0, b.y, -s * b.hx, 0, c * b.hz, b.z, 0, 0, 0, 1).toArray(o.instanceMatrix.array, i * 16);
    }
    o.count = n;
    o.instanceMatrix.needsUpdate = true;
  };
  return { show: (boxes) => fill(solid, boxes), ghost: (boxes) => fill(faint, boxes) };
}
