/** A tune as a strip of punched paper: one hole for each note, higher notes higher up. */
const NS = 'http://www.w3.org/2000/svg';

/** @param {{notes: {midi: number, at: number, length: number}[], seconds: number}} tune @returns {SVGElement} */
export function strip({ notes, seconds }) {
  const W = 200, H = 64, svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path'), pitches = notes.map((n) => n.midi), low = Math.min(...pitches), span = Math.max(7, Math.max(...pitches) - low), rest = (span - (Math.max(...pitches) - low)) / 2;
  const d = notes.map((n) => { const x = 8 + (n.at / seconds) * (W - 16), w = Math.max(2.5, (n.length / seconds) * (W - 16) - 1.5), y = H - 12 - ((n.midi - low + rest) / span) * (H - 24); return `M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}`; }).join('');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('class', 'strip'); svg.setAttribute('aria-hidden', 'true');
  path.setAttribute('d', d); svg.append(path); return svg;
}
