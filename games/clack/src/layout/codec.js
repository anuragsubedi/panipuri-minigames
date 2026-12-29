/** Layout ↔ short text for links and storage. Works in browsers and Node. */
import { BUILD, CAMERA } from '../config.js';
import { clampX, clampZ } from '../room.js';
import { clamp, round2 } from './math.js';
import { cleanPiece } from './pieces.js';

const MAX_TEXT = 2_000_000;

/** Checks a layout from outside (a link, storage) and rebuilds it from known fields only. */
export function cleanLayout(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.pieces)) return null;
  const pieces = raw.pieces.slice(0, BUILD.pieces).map(cleanPiece).filter(Boolean);
  const shots = (Array.isArray(raw.shots) ? raw.shots : []).slice(0, CAMERA.maxShots).map(cleanShot).filter(Boolean);
  return { pieces, shots, theme: typeof raw.theme === 'string' ? raw.theme.slice(0, 20) : '' };
}

export function cleanShot(s) {
  const keys = ['x', 'y', 'z', 'yaw', 'pitch', 'distance'];
  if (!s || !keys.every((k) => Number.isFinite(s[k]))) return null;
  return {
    x: round2(clampX(s.x)), y: round2(clamp(s.y, 0, 30)), z: round2(clampZ(s.z)), yaw: round2(s.yaw % (Math.PI * 2)),
    pitch: round2(clamp(s.pitch, CAMERA.pitch.min, CAMERA.pitch.max)), distance: round2(clamp(s.distance, CAMERA.distance.min, CAMERA.distance.max)),
  };
}

/** Plain data without the ids, which are remade on load. */
export const packLayout = ({ pieces, shots, theme }) => ({ v: 1, theme, shots, pieces: pieces.map(({ id, ...rest }) => rest) });

const toUrl = (bytes) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
};
const fromUrl = (text) => Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));
const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

/** @returns {Promise<string>} URL-safe text: 'z' + deflated, or 'j' + plain where the browser can't compress */
export async function encodeLayout(layout) {
  const bytes = new TextEncoder().encode(JSON.stringify(packLayout(layout)));
  if (typeof CompressionStream === 'undefined') return 'j' + toUrl(bytes);
  return 'z' + toUrl(await pipe(bytes, new CompressionStream('deflate-raw')));
}

/** @returns {Promise<object | null>} a clean layout, or null if the text isn't one */
export async function decodeLayout(text) {
  try {
    if (text.length > MAX_TEXT) return null;
    let bytes = fromUrl(text.slice(1));
    if (text[0] === 'z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
    else if (text[0] !== 'j') return null;
    if (bytes.length > MAX_TEXT) return null;
    return cleanLayout(JSON.parse(new TextDecoder().decode(bytes)));
  } catch { return null; }
}
