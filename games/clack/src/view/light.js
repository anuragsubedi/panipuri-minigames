/**
 * Room light. One shadow-casting key light plays the sun by day and the lamps by night. Its strength
 * at each spot is worked out in the shader by looking back towards it: through a window pane, past
 * the frame, or into a lamp's pool. That gives soft-edged patches of sun without a second shadow map.
 */
import {
  BackSide, BoxGeometry, Color, DirectionalLight, DoubleSide, HemisphereLight, Mesh, MeshBasicMaterial, PMREMGenerator, PlaneGeometry, Scene, ShaderChunk, Vector3,
} from '../../vendor/three.js';
import { FURNITURE, ROOM, RUG, WINDOWS } from '../room.js';
import { THEMES } from './themes.js';

const f = (v) => v.toFixed(3);
const side = Object.fromEntries(WINDOWS.map((w) => [w.wall, w]));
const pools = [FURNITURE[0], FURNITURE[1], RUG];

const SUN_FUNCTION = `
float windowPane( vec2 at, vec2 middle, vec2 half_, float blur ) {
  vec2 d = abs( at - middle );
  vec2 open = 1.0 - smoothstep( half_ - blur, half_ + blur, d );
  vec2 bar = smoothstep( vec2( 0.35 - blur ), vec2( 0.35 + blur ), abs( vec2( abs( at.x - middle.x ) - half_.x * 0.333, at.y - middle.y ) ) );
  return open.x * open.y * mix( 1.0, bar.x * bar.y, 1.0 / ( 1.0 + blur * 1.4 ) );
}
float keyLightAt( vec3 p, vec3 toLight ) {
  if ( toLight.y > 0.9 ) {
    float pool = 0.0;
    ${pools.map((q) => `{ vec2 r = ( p.xz - vec2( ${f(q.x)}, ${f(q.z)} ) ) / ${f(q.hx * 1.05)}; pool += exp( - dot( r, r ) * 1.5 ); }`).join('\n    ')}
    return 0.2 + 1.15 * min( pool, 1.15 );
  }
  float pane = 0.0;
  if ( toLight.x < -0.05 ) { float t = ( ${f(-ROOM.hx)} - p.x ) / toLight.x; pane += windowPane( p.zy + toLight.zy * t, vec2( ${f(side.left.at)}, ${f(side.left.y)} ), vec2( ${f(side.left.half)}, ${f(side.left.tall)} ), 0.2 + t * 0.012 ); }
  if ( toLight.z < -0.05 ) { float t = ( ${f(-ROOM.hz)} - p.z ) / toLight.z; pane += windowPane( p.xy + toLight.xy * t, vec2( ${f(side.back.at)}, ${f(side.back.y)} ), vec2( ${f(side.back.half)}, ${f(side.back.tall)} ), 0.2 + t * 0.012 ); }
  return 0.3 + min( pane, 1.0 );
}
`;

let patched = false;
/** Teaches every lit material about the windows. Must run before the first render. */
export function patchLighting() {
  if (patched) return;
  patched = true;
  ShaderChunk.lights_pars_begin += SUN_FUNCTION;
  ShaderChunk.lights_fragment_begin = ShaderChunk.lights_fragment_begin.replace(
    'getDirectionalLightInfo( directionalLight, directLight );',
    `getDirectionalLightInfo( directionalLight, directLight );
		directLight.color *= keyLightAt( cameraPosition - transpose( mat3( viewMatrix ) ) * vViewPosition, transpose( mat3( viewMatrix ) ) * directLight.direction );`,
  );
}

export function createLight(scene, renderer) {
  patchLighting();
  const sky = new HemisphereLight('#fff', '#999', 1), key = new DirectionalLight('#fff', 3);
  key.castShadow = true;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.03;
  scene.add(sky, key, key.target);
  const from = new Vector3(), across = new Vector3(), up = new Vector3(), at = new Vector3();
  const pmrem = new PMREMGenerator(renderer);
  let env = null, reach = 0;

  /** A tiny copy of the room with glowing windows, blurred into the reflections everything shares. */
  function reflections(t) {
    const s = new Scene(), dim = (hex, k) => new Color(hex).multiplyScalar(k);
    const shell = new Mesh(new BoxGeometry(ROOM.hx * 2, ROOM.height, ROOM.hz * 2), ['bounce', 'bounce', 'bounce', 'ground', 'bounce', 'bounce'].map((k, i) => new MeshBasicMaterial({ side: BackSide, color: dim(t[k], i === 2 ? 1.05 : i === 3 ? 0.55 : 0.72) })));
    shell.position.y = ROOM.height / 2 - 8;
    s.add(shell);
    for (const w of WINDOWS) {
      const m = new Mesh(new PlaneGeometry(w.half * 2, w.tall * 2), new MeshBasicMaterial({ side: DoubleSide, color: dim(t.sky, t.skyPower) }));
      if (w.wall === 'left') { m.position.set(-ROOM.hx + 0.5, w.y - 8, w.at); m.rotation.y = Math.PI / 2; } else m.position.set(w.at, w.y - 8, -ROOM.hz + 0.5);
      s.add(m);
    }
    // A broad soft panel overhead gives the tops and edges of the dominoes a highlight to catch.
    const panel = new Mesh(new PlaneGeometry(34, 12), new MeshBasicMaterial({ side: DoubleSide, color: dim(t.lamps > 0.5 ? t.key : '#ffffff', t.lamps > 0.5 ? 7 : 2.4) }));
    panel.rotation.x = Math.PI / 2;
    panel.position.set(6, ROOM.height - 10, 8);
    s.add(panel);
    const target = pmrem.fromScene(s, 0.02, 0.5, 300);
    s.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material ?? []].flat()) m.dispose(); });
    return target;
  }

  return {
    set(id) {
      const t = THEMES[id];
      from.set(...t.from).normalize();
      across.set(from.z, 0, -from.x).normalize();
      up.crossVectors(from, across);
      key.color.set(t.key); key.intensity = t.keyPower;
      sky.color.set(t.sky).lerp(new Color(t.bounce), 0.5); sky.groundColor.set(t.ground); sky.intensity = t.fill;
      env?.dispose();
      env = reflections(t);
      scene.environment = env.texture;
      scene.environmentIntensity = t.env;
      scene.background = new Color(t.backdrop);
      renderer.toneMappingExposure = t.exposure;
      reach = 0;
    },
    resolution(n) { key.shadow.mapSize.set(n, n); key.shadow.map?.dispose(); key.shadow.map = null; key.shadow.radius = n > 1600 ? 2.4 : 1.8; reach = 0; },
    /**
     * Keeps the sharp part of the shadows where the camera looks. Moves in whole steps, so edges don't crawl.
     * @returns {boolean} true if shadows must be drawn again
     */
    follow([x, y, z], distance) {
      const want = 9 * 1.35 ** Math.ceil(Math.log(Math.max(1, (distance * 0.72) / 9)) / Math.log(1.35));
      const grid = (Math.round((want * 0.2) / ((want * 2) / key.shadow.mapSize.x)) * (want * 2)) / key.shadow.mapSize.x;
      at.set(x, y, z);
      const a = Math.round(at.dot(across) / grid) * grid, b = Math.round(at.dot(up) / grid) * grid, c = Math.round(at.dot(from) / 4) * 4;
      if (want === reach && key.userData.a === a && key.userData.b === b && key.userData.c === c) return false;
      reach = want;
      Object.assign(key.userData, { a, b, c });
      key.target.position.set(0, 0, 0).addScaledVector(across, a).addScaledVector(up, b).addScaledVector(from, c);
      key.position.copy(key.target.position).addScaledVector(from, 130);
      const s = key.shadow.camera;
      s.left = s.bottom = -want * 1.25; s.right = s.top = want * 1.25; s.near = 1; s.far = 130 + want * 2.4 + 60;
      s.updateProjectionMatrix();
      return true;
    },
  };
}
