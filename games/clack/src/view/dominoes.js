/**
 * Draws tens of thousands of dominoes. They are sorted into squares of the room, one draw each, so
 * squares off screen cost nothing and far ones use a plain 12-triangle box.
 */
import {
  BoxGeometry, BufferGeometry, Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, MeshPhysicalMaterial, MeshStandardMaterial, Matrix4, Quaternion, Sphere, Vector3,
} from '../../vendor/three.js';
import { DOMINO } from '../config.js';
import { startCentreY, startRotation } from '../physics/world.js';
import { softBox } from './domino-geometry.js';

const SQUARE = 13;
const linear = new Map();
/** '#rrggbb' → linear RGB, remembered because thousands of dominoes share a few colours. */
export function linearRgb(hex) {
  let c = linear.get(hex);
  if (!c) { const k = new Color(hex); c = [k.r, k.g, k.b]; if (linear.size < 4000) linear.set(hex, c); }
  return c;
}

/** Physically based surface whose finish (plastic, wood, metal, glass) is chosen per domino. */
export function dominoMaterial({ rich, ghost = false, opacity = ghost ? 0.62 : 1 }) {
  const material = new (rich ? MeshPhysicalMaterial : MeshStandardMaterial)({ roughness: 0.3, metalness: 0, transparent: ghost, opacity });
  if (rich) { material.clearcoat = 1; material.clearcoatRoughness = 0.07; }
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aFront; attribute vec3 aBack; attribute vec2 aLook;
        varying vec3 vTint; varying vec2 vLook; varying vec3 vSpot; varying float vStand; varying float vSeed;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vTint = mix(aFront, aBack, step(0.5, -normal.z)); vLook = aLook; vSpot = position;
        vStand = abs(instanceMatrix[1].y) / length(instanceMatrix[1].xyz);
        vSeed = fract(sin(dot(aFront, vec3(12.9, 78.2, 37.7)) + float(gl_InstanceID) * 1.618) * 43758.5);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vTint; varying vec2 vLook; varying vec3 vSpot; varying float vStand; varying float vSeed;
        float speck(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
        float grain(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(speck(i), speck(i + vec2(1, 0)), f.x), mix(speck(i + vec2(0, 1)), speck(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float isWood = step(0.5, vLook.y) * step(vLook.y, 1.5), isMetal = step(1.5, vLook.y) * step(vLook.y, 2.5), isGlass = step(2.5, vLook.y);
        vec2 fibre = vec2((vSpot.x + vSpot.z * 0.7) * 34.0 + vSeed * 90.0, vSpot.y * 3.2 + vSeed * 17.0);
        float streak = isWood > 0.5 ? grain(fibre + grain(fibre * 0.4) * 2.0) : isMetal > 0.5 ? grain(vec2(vSpot.y * 150.0, vSpot.x * 3.0 + vSeed * 40.0)) : 0.5;
        vec3 tint = vTint * (0.95 + 0.1 * vSeed);
        tint = mix(tint, mix(tint, vec3(0.62, 0.38, 0.19), 0.3) * (0.62 + 0.55 * streak), isWood);
        tint = mix(tint, mix(tint, vec3(0.95), 0.18), isMetal);
        // The darker foot stands in for light that can't reach between neighbours.
        diffuseColor.rgb = tint * mix(1.0, mix(0.5, 1.0, smoothstep(-0.52, -0.02, vSpot.y)), vStand);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = 0.26 + 0.07 * vSeed + isWood * (0.3 + 0.12 * streak) + isMetal * (-0.04 + 0.16 * streak) - isGlass * 0.2;`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = isMetal;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
        totalEmissiveRadiance += vLook.x * (vec3(0.05) + vTint * 0.5) + isGlass * vTint * (0.1 + 0.42 * rim * rim);`);
    if (rich) shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        material.clearcoat *= 1.0 - isWood * 0.75 - isMetal;`);
  };
  return material;
}

const NEAR = softBox(DOMINO.w, DOMINO.h, DOMINO.t, 0.026), FAR = new BoxGeometry(DOMINO.w, DOMINO.h, DOMINO.t);

/** One draw call's worth of dominoes, with near and far shapes sharing the same per-domino data. */
function makeLot(material, room, shadows) {
  const attrs = { aFront: new InstancedBufferAttribute(new Float32Array(room * 3), 3), aBack: new InstancedBufferAttribute(new Float32Array(room * 3), 3), aLook: new InstancedBufferAttribute(new Float32Array(room * 2), 2) };
  const [near, far] = [NEAR, FAR].map((from) => {
    const g = new BufferGeometry();
    g.setIndex(from.index);
    for (const name of ['position', 'normal']) g.setAttribute(name, from.attributes[name]);
    for (const name of Object.keys(attrs)) g.setAttribute(name, attrs[name]);
    return g;
  });
  const mesh = new InstancedMesh(near, material, room);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.castShadow = mesh.receiveShadow = shadows;
  mesh.boundingSphere = new Sphere();
  return { mesh, near, far, attrs, room, lo: Infinity, hi: -1 };
}

export function createDominoes(parent, material, { shadows = true } = {}) {
  const lots = new Map();
  let lotOf = [], slotOf = new Uint32Array(0), used = [];
  const m = new Matrix4(), q = new Quaternion(), p = new Vector3(), sc = new Vector3();

  function put(lot, slot, x, y, z, qx, qy, qz, qw, s) {
    m.compose(p.set(x, y, z), q.set(qx, qy, qz, qw), sc.setScalar(s)).toArray(lot.mesh.instanceMatrix.array, slot * 16);
  }

  return {
    get lots() { return used; },
    setMaterial(next) { material = next; for (const l of lots.values()) l.mesh.material = next; },
    /** Shows a list of standing dominoes. `lit(d)` marks the picked ones. */
    show(list, lit) {
      const groups = new Map();
      if (slotOf.length < list.length) slotOf = new Uint32Array(Math.ceil(list.length * 1.3));
      lotOf = new Array(list.length);
      list.forEach((d, i) => {
        const k = Math.floor(d.x / SQUARE) * 64 + Math.floor(d.z / SQUARE);
        let g = groups.get(k);
        if (!g) groups.set(k, g = []);
        slotOf[i] = g.length;
        g.push(i);
      });
      for (const [k, l] of lots) if (!groups.has(k)) l.mesh.visible = false;
      used = [];
      for (const [k, g] of groups) {
        let lot = lots.get(k);
        if (!lot || lot.room < g.length) {
          if (lot) { parent.remove(lot.mesh); lot.near.dispose(); lot.far.dispose(); lot.mesh.dispose(); }
          lot = makeLot(material, Math.ceil(g.length * 1.4) + 32, shadows);
          lots.set(k, lot);
          parent.add(lot.mesh);
        }
        let x0 = 1e9, x1 = -1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
        g.forEach((i, slot) => {
          const d = list[i], r = startRotation(d);
          lotOf[i] = lot;
          put(lot, slot, d.x, startCentreY(d), d.z, r[0], r[1], r[2], r[3], d.s);
          lot.attrs.aFront.array.set(linearRgb(d.c1), slot * 3);
          lot.attrs.aBack.array.set(linearRgb(d.c2), slot * 3);
          lot.attrs.aLook.array[slot * 2] = lit?.(d) ? 1 : 0;
          lot.attrs.aLook.array[slot * 2 + 1] = d.m ?? 0;
          x0 = Math.min(x0, d.x); x1 = Math.max(x1, d.x); z0 = Math.min(z0, d.z); z1 = Math.max(z1, d.z); y1 = Math.max(y1, d.y + d.s);
        });
        // Roomy enough for anything that rolls away or drops to the floor.
        lot.mesh.boundingSphere.center.set((x0 + x1) / 2, y1 / 2, (z0 + z1) / 2);
        lot.mesh.boundingSphere.radius = Math.hypot(x1 - x0, y1, z1 - z0) / 2 + 3;
        lot.mesh.count = g.length;
        lot.mesh.visible = true;
        lot.mesh.instanceMatrix.clearUpdateRanges();
        lot.mesh.instanceMatrix.needsUpdate = true;
        lot.lo = Infinity; lot.hi = -1;
        for (const a of Object.values(lot.attrs)) a.needsUpdate = true;
        used.push(lot);
      }
    },
    /** Marks the picked dominoes without touching anything else. */
    light(list, lit) {
      list.forEach((d, i) => { lotOf[i].attrs.aLook.array[slotOf[i] * 2] = lit?.(d) ? 1 : 0; });
      for (const l of used) l.attrs.aLook.needsUpdate = true;
    },
    /** Moves domino i. Call `flush` once all are placed. */
    place(i, x, y, z, qx, qy, qz, qw, s) {
      const lot = lotOf[i], slot = slotOf[i];
      put(lot, slot, x, y, z, qx, qy, qz, qw, s);
      if (slot < lot.lo) lot.lo = slot;
      if (slot > lot.hi) lot.hi = slot;
    },
    flush() {
      for (const l of used) {
        if (l.hi < 0) continue;
        const a = l.mesh.instanceMatrix;
        a.clearUpdateRanges();
        a.addUpdateRange(l.lo * 16, (l.hi - l.lo + 1) * 16);
        a.needsUpdate = true;
        l.lo = Infinity; l.hi = -1;
      }
    },
    /** Swaps shapes by distance, with a gap between the two limits so nothing flickers. */
    detail(eye, limit) {
      for (const l of used) {
        const d = l.mesh.boundingSphere.distanceToPoint(eye);
        if (l.mesh.geometry === l.near ? d > limit * 1.15 : d < limit) l.mesh.geometry = l.mesh.geometry === l.near ? l.far : l.near;
      }
    },
  };
}
