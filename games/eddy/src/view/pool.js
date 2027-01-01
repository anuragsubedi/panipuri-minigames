/** Draws the rings, their notes, the chords round the edge and the pebbles. Reads state, changes none. */
import { TICKS_PER_BAR, soundOf } from '../config.js';
import { chordName } from '../music/scales.js';

import { bounceTurn, pebbleAt } from '../play/pebble.js';
import { chordAt } from '../play/sequence.js';
import { layoutPool, placeRadius, stepTurn } from './layout.js';
import { css } from './looks.js';

const TAU = Math.PI * 2;

export function createPool(canvas) {
  const ctx = canvas.getContext('2d'), eased = new Map(), hits = new Map(), glows = new Map();
  let width = 1, height = 1, dpr = 1, pool = null, slide = new Map();
  const kinOf = (sound) => soundOf(sound).kin;

  /** A soft light, painted once per colour: far cheaper than blurring every frame. */
  function glow(color) {
    const key = color.join();
    if (!glows.has(key)) {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, css(color, 0.75)); r.addColorStop(0.3, css(color, 0.28)); r.addColorStop(1, css(color, 0)); g.fillStyle = r; g.fillRect(0, 0, 64, 64); glows.set(key, c);
    }
    return glows.get(key);
  }
  const point = (r, turn) => [pool.cx + r * Math.sin(turn * TAU), pool.cy - r * Math.cos(turn * TAU)];
  const circle = (x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); };
  /** Slots glide to their new radius when a ring is added or its loop changes. */
  function ease(slot, dt) {
    let e = eased.get(slot.id); if (!e) eased.set(slot.id, e = { r: pool.hub, band: slot.band });
    const k = 1 - Math.exp(-dt * 9); e.r += (slot.r - e.r) * k; e.band += (slot.band - e.band) * k; return e;
  }

  function harmony(piece, tick, look, dim) {
    const n = piece.chords.length, span = n * piece.hold * TICKS_PER_BAR, r = (pool.R + pool.rim) / 2, wide = pool.R - pool.rim, here = chordAt(piece, tick), pad = 0.006;
    const phase = ((tick % span) + span) % span / span;
    ctx.font = `650 ${Math.round(Math.min(13, wide * 0.6))}px ui-rounded, system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      // Chord i passes the light while its share of the walk is playing.
      const from = phase - (i + 1) / n, to = phase - i / n, on = i === here;
      ctx.beginPath(); ctx.arc(pool.cx, pool.cy, r, (from + (n > 1 ? pad : 0) - 0.25) * TAU, (to - (n > 1 ? pad : 0) - 0.25) * TAU);
      ctx.strokeStyle = css(look.kins.chord, (on ? 0.42 : 0.16) * dim); ctx.lineWidth = wide - 4; ctx.stroke();
      const label = chordName(piece.mood, piece.root, piece.chords[i]).name;
      for (const at of n === 1 ? [0.125, 0.375, 0.625, 0.875].map((q) => q + phase) : [(from + to) / 2]) {
        const [x, y] = point(r, at); ctx.save(); ctx.translate(x, y); const m = ((at % 1) + 1) % 1;
        ctx.rotate((at + (m > 0.25 && m < 0.75 ? 0.5 : 0)) * TAU); ctx.fillStyle = css(look.line, (on ? 0.95 : 0.6) * dim); ctx.fillText(label, 0, 0.5); ctx.restore();
      }
    }
  }

  function ring(r, slot, tick, look, now, { dim, active, drag }) {
    const color = look.kins[kinOf(r.sound)], alpha = (r.mute ? 0.3 : 1) * dim, dot = Math.min(9.5, Math.max(4.5, slot.band * 0.2)), held = active === r.id;
    circle(pool.cx, pool.cy, slot.r); ctx.lineWidth = Math.min(30, slot.band * 0.62); ctx.strokeStyle = css(color, (held ? 0.2 : look.ink ? 0.09 : 0.075) * alpha); ctx.stroke();
    // One small mark per step, so the length of the loop can be seen.
    for (let s = 0; s < r.steps; s++) {
      if (r.notes.some((n) => n.s === s)) continue;
      const [x, y] = point(slot.r, stepTurn(r, s, tick)); circle(x, y, s ? 1.5 : 2.4); ctx.fillStyle = css(look.ink ? color : look.line, (s ? 0.4 : 0.7) * alpha); ctx.fill();
    }
    for (const n of r.notes) {
      const moving = drag?.id === r.id && drag.s === n.s, turn = stepTurn(r, n.s, tick), [x, y] = point(placeRadius(slot, n.p), turn), hit = hits.get(`${r.id}/${n.s}`), since = hit ? now - hit : 9, flash = r.mute ? 0 : Math.exp(-since * 3.5);
      const size = dot * (1 + 0.55 * flash + (moving ? 0.5 : 0)) * (0.8 + 0.2 * Math.min(1, r.level / 80));
      if (!look.ink || flash > 0.03) { const g = size * (look.ink ? 3 : 3.4 + 2.5 * flash); ctx.globalAlpha = Math.min(1, (0.5 + flash) * alpha); ctx.drawImage(glow(color), x - g, y - g, g * 2, g * 2); ctx.globalAlpha = 1; }
      circle(x, y, size); ctx.fillStyle = css(flash > 0.02 && !look.ink ? color.map((v) => v + (255 - v) * flash * 0.8) : color, alpha); ctx.fill();
      if (r.play === 'chord' && !soundOf(r.sound).drum && !soundOf(r.sound).bass) { circle(x, y, size + 3); ctx.lineWidth = 1.5; ctx.strokeStyle = css(color, 0.65 * alpha); ctx.stroke(); }
      if (r.play === 'run') for (let i = 1; i < 4; i++) { const [a, b] = point(placeRadius(slot, n.p), turn - (i * 0.55) / r.steps); circle(a, b, size * (0.5 - i * 0.09)); ctx.fillStyle = css(color, 0.6 * alpha); ctx.fill(); }
    }
  }

  function pebble(p, tick, look, now, { dim, held }) {
    const color = look.kins[kinOf(p.sound)], alpha = (p.mute ? 0.3 : 1) * dim, k = Math.floor((tick - p.o) / p.gap), R = pool.rim - 3;
    // The next few bounces, so the star it draws can be seen coming.
    ctx.lineWidth = 1.5;
    if (!held) for (let i = -2; i < 3; i++) {
      const a = point(R, bounceTurn(p, k + i)), b = point(R, bounceTurn(p, k + i + 1));
      ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.strokeStyle = css(color, [0.08, 0.16, 0.3, 0.16, 0.07][i + 2] * alpha); ctx.stroke();
    }
    let at = pebbleAt(p, tick), off = slide.get(p.id);
    if (held) at = held; else if (off) { const f = Math.exp(-(now - off.at) * 7); at = { x: at.x + off.x * f, y: at.y + off.y * f }; if (f < 0.01) slide.delete(p.id); }
    const x = pool.cx + at.x * R, y = pool.cy + at.y * R, g = 24;
    ctx.globalAlpha = alpha; ctx.drawImage(glow(color), x - g, y - g, g * 2, g * 2); ctx.globalAlpha = 1;
    circle(x, y, held ? 10 : 7.5); ctx.fillStyle = css(look.ink ? color : [255, 255, 255], alpha); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = css(color, alpha); ctx.stroke();
  }

  return {
    get pool() { return pool; },
    resize(w, h) { width = w; height = h; dpr = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); },
    layout(piece) { pool = layoutPool(width, height, piece.rings); return pool; },
    /** Where a sounding note is, in the canvas. */
    spot(note, piece) {
      hits.set(`${note.id}/${note.s ?? 'p'}`, performance.now() / 1000);
      if (note.turn !== undefined) return point(pool.rim - 3, note.turn);
      const slot = pool.rings.find((s) => s.id === note.id); return slot ? point(placeRadius(slot, note.place), 0) : null;
    },
    pebbleSpot(p, tick) { const at = pebbleAt(p, tick); return { x: pool.cx + at.x * (pool.rim - 3), y: pool.cy + at.y * (pool.rim - 3) }; },
    /** A thrown pebble slides onto its new path. */
    landed(id, from, p, tick) { const at = pebbleAt(p, tick); slide.set(id, { x: from.x - at.x, y: from.y - at.y, at: performance.now() / 1000 }); },
    forget() { eased.clear(); hits.clear(); slide.clear(); },
    /** @param {{dim, active, drag, held, tag}} ui */
    draw(piece, tick, look, dt, ui) {
      const now = performance.now() / 1000; pool = layoutPool(width, height, piece.rings);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, width, height);
      for (const id of eased.keys()) if (!piece.rings.some((r) => r.id === id)) eased.delete(id);
      circle(pool.cx, pool.cy, pool.rim); ctx.fillStyle = css(look.ink ? [255, 255, 255] : [4, 8, 22], (look.ink ? 0.3 : 0.26) * ui.dim); ctx.fill();
      harmony(piece, tick, look, ui.dim);
      // The light every note passes under.
      const top = pool.cy - pool.rim + 1, beam = ctx.createLinearGradient(0, top, 0, pool.cy - pool.hub); beam.addColorStop(0, css(look.line, 0.75 * ui.dim)); beam.addColorStop(1, css(look.line, 0.12 * ui.dim));
      ctx.beginPath(); ctx.moveTo(pool.cx - 7, top); ctx.lineTo(pool.cx + 7, top); ctx.lineTo(pool.cx + 1.2, pool.cy - pool.hub); ctx.lineTo(pool.cx - 1.2, pool.cy - pool.hub); ctx.closePath(); ctx.globalAlpha = 0.45; ctx.fillStyle = beam; ctx.fill(); ctx.globalAlpha = 1;
      const order = [...pool.rings];
      for (const slot of order) { const r = piece.rings.find((q) => q.id === slot.id); ring(r, ease(slot, dt), tick, look, now, ui); }
      for (const p of piece.pebbles) pebble(p, tick, look, now, { dim: ui.dim, held: ui.held?.id === p.id ? ui.held : null });
      if (ui.cursor) { const slot = pool.rings.find((s) => s.id === ui.cursor.id), r = piece.rings.find((q) => q.id === ui.cursor.id); if (slot && r) { const [x, y] = point(slot.r, stepTurn(r, ui.cursor.s, tick)); circle(x, y, 15); ctx.lineWidth = 3; ctx.strokeStyle = css(look.line, 0.95); ctx.stroke(); } }
      if (ui.tag) {
        ctx.font = '700 17px ui-rounded, system-ui, sans-serif'; const w = ctx.measureText(ui.tag.text).width + 24, x = Math.min(width - w / 2 - 4, Math.max(w / 2 + 4, ui.tag.x)), y = Math.max(20, ui.tag.y - 54);
        ctx.beginPath(); ctx.roundRect?.(x - w / 2, y - 17, w, 34, 17); if (!ctx.roundRect) ctx.rect(x - w / 2, y - 17, w, 34);
        ctx.fillStyle = css(look.line, 0.95); ctx.fill(); ctx.fillStyle = css(look.ink ? [255, 255, 255] : [12, 20, 40]); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ui.tag.text, x, y + 1);
      }
    },
    /** The pad's guides, over a dimmed pool. */
    drawPad(pad, look) {
      const edge = 14, w = width - edge * 2, h = height - edge * 2, line = (a, b, c, d, o) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.strokeStyle = css(look.line, o); ctx.lineWidth = 1; ctx.stroke(); };
      if (pad.names) pad.names.forEach((name, i) => {
        const x = edge + (w * i) / pad.names.length, on = pad.dot && Math.floor(pad.dot.x * pad.names.length) === i;
        if (on) { ctx.fillStyle = css(look.kins.tune, 0.24); ctx.fillRect(x, edge, w / pad.names.length, h); }
        if (i) line(x, edge, x, edge + h, 0.16);
        ctx.font = '650 13px ui-rounded, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = css(look.line, on ? 1 : 0.7); ctx.fillText(name, x + w / pad.names.length / 2, edge + h - 14);
      });
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(edge, edge, w, h, 22); else ctx.rect(edge, edge, w, h); ctx.strokeStyle = css(look.line, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
      if (!pad.dot) return;
      const x = edge + pad.dot.x * w, y = edge + (1 - pad.dot.y) * h, c = look.kins[pad.kin];
      if (!pad.names) { line(x, edge, x, edge + h, 0.3); line(edge, y, edge + w, y, 0.3); }
      const g = pad.dot.down ? 70 : 44; ctx.drawImage(glow(c), x - g, y - g, g * 2, g * 2); circle(x, y, pad.dot.down ? 17 : 12); ctx.fillStyle = css(look.ink ? c : [255, 255, 255]); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = css(c); ctx.stroke();
    },
  };
}
