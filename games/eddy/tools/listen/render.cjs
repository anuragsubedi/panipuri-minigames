/**
 * Step 1 of "listening" by script: plays Eddy's real engine in headless Chromium and saves WAV files, with the
 * notes that should be in them. Step 2 is ear.py.
 *   python3 -m http.server 5173 &      (repo root)
 *   NODE_PATH=$(npm root -g) node games/eddy/tools/listen/render.cjs <out folder> [live seconds]
 * With live seconds it instead captures the running page in real time, to look for gaps and clicks.
 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const out = process.argv[2], live = Number(process.argv[3] || 0), base = process.env.EDDY || 'http://localhost:5173';
if (!out) { console.error('Where to? render.cjs <out folder> [live seconds]'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

function wav(pcm, rate) {
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(3, 20); h.writeUInt16LE(2, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 8, 28); h.writeUInt16LE(8, 32); h.writeUInt16LE(32, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40); return Buffer.concat([h, pcm]);
}
(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), page = await browser.newPage();
  page.on('pageerror', (e) => { console.error('page error:', e.message); process.exitCode = 1; });
  if (live) await capture(page); else await offline(page);
  await browser.close();
})();

async function offline(page) {
  await page.goto(`${base}/index.html`);
  const cases = await page.evaluate(async () => {
    const at = '/games/eddy/src/', { PRESETS } = await import(at + 'piece/presets.js'), { SOUNDS, AIRS } = await import(at + 'config.js'), { cleanPiece } = await import(at + 'piece/piece.js');
    const plain = { x: 60, y: 50, echo: 0, space: 0, drift: 0, tempo: 90, root: 9 }, one = (sound, more = {}) => cleanPiece({ ...plain, ...more, rings: [{ sound, steps: 4, pace: 4, level: 80, echo: 0, notes: [0, 1, 2, 3].map((s) => ({ s, p: 1 + s })), ...more.ring }] });
    const hit = { sound: 'stab', steps: 16, pace: 8, notes: [{ s: 0, p: 1 }] };
    const list = [
      ...PRESETS.map((p) => ({ name: `piece-${p.id}`, piece: p.piece, seconds: 24 })),
      ...SOUNDS.map((s) => ({ name: `solo-${s.id}`, piece: one(s.id), seconds: 11 })),
      { name: 'echo', piece: cleanPiece({ ...plain, echo: 70, rings: [{ ...hit, echo: 80 }] }), seconds: 8 },
      { name: 'room', piece: cleanPiece({ ...plain, space: 70, rings: [{ ...hit, sound: 'knock', echo: 0 }] }), seconds: 6 },
      ...AIRS.slice(1).map((a) => ({ name: `air-${a.id}`, piece: cleanPiece({ air: a.id, airLevel: 50 }), seconds: 18 })),
      ...[[0, 50], [100, 50], [50, 0], [50, 100]].map(([x, y]) => ({ name: `pad-${x}-${y}`, piece: { ...PRESETS[1].piece, air: "none", x, y }, seconds: 20 })),
    ];
    window.cases = list; return list.map((c) => c.name);
  });
  const run = (p, i) => p.evaluate(async (n) => {
    const at = '/games/eddy/src/', { createBank } = await import(at + 'audio/desk.js'), { renderPiece } = await import(at + 'audio/clip.js'), { notesBetween } = await import(at + 'play/sequence.js'), { degreePc } = await import(at + 'music/scales.js');
    const c = window.cases[n], t = performance.now(), a = await renderPiece(c.piece, window.bank ??= createBank(), { seconds: c.seconds, tail: 3 }), ms = performance.now() - t;
    const l = a.getChannelData(0), r = a.getChannelData(1), both = new Float32Array(l.length * 2); for (let i = 0; i < l.length; i++) { both[i * 2] = l[i]; both[i * 2 + 1] = r[i]; }
    const b = new Uint8Array(both.buffer); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768));
    const tick = 60 / c.piece.tempo / 4;
    return { data: btoa(s), rate: a.sampleRate, info: { name: c.name, seconds: c.seconds, ms, tempo: c.piece.tempo, scale: [0, 1, 2, 3, 4, 5, 6].map((d) => degreePc(c.piece.mood, c.piece.root, d)),
      notes: notesBetween(c.piece, 0, c.seconds / tick).map((q) => ({ at: 0.05 + q.tick * tick, sound: q.sound, midi: q.midi })) } };
  }, i);
  for (let i = 0; i < cases.length; i++) { const r = await run(page, i); fs.writeFileSync(path.join(out, `${cases[i]}.wav`), wav(Buffer.from(r.data, 'base64'), r.rate)); fs.writeFileSync(path.join(out, `${cases[i]}.json`), JSON.stringify(r.info)); }
  console.log(`${cases.length} files in ${out}`);
}

/** Taps whatever the page sends to the speakers. */
async function capture(page) {
  await page.addInitScript(() => {
    window.heard = [];
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (to, ...rest) {
      if (to === this.context.destination && !(this.context instanceof OfflineAudioContext) && !this.tapped) {
        this.tapped = true; const node = this, ctx = this.context;
        const code = 'registerProcessor("tap", class extends AudioWorkletProcessor { process([i]) { if (i[0]) this.port.postMessage([i[0].slice(), (i[1] || i[0]).slice(), currentFrame]); return true; } })';
        ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))).then(() => { const tap = new AudioWorkletNode(ctx, 'tap'); tap.port.onmessage = (e) => window.heard.push(e.data); connect.call(node, tap); window.rate = ctx.sampleRate; });
      }
      return connect.call(this, to, ...rest);
    };
  });
  await page.goto(`${base}/games/eddy/${process.env.HASH || ''}`); await page.waitForTimeout(600);
  await page.evaluate(() => window.eddy.player.play()); await page.waitForTimeout(live * 1000);
  const r = await page.evaluate(() => { const h = window.heard, n = h.length * 128, d = new Float32Array(n * 2); let gaps = 0; h.forEach(([a, b, f], i) => { if (i && f !== h[i - 1][2] + 128) gaps++; for (let k = 0; k < 128; k++) { d[(i * 128 + k) * 2] = a[k]; d[(i * 128 + k) * 2 + 1] = b[k]; } });
    const u = new Uint8Array(d.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return { data: btoa(s), rate: window.rate, gaps, blocks: h.length, voices: window.eddy.player.voices, light: window.eddy.player.light }; });
  fs.writeFileSync(path.join(out, 'live.wav'), wav(Buffer.from(r.data, 'base64'), r.rate)); delete r.data; fs.writeFileSync(path.join(out, 'live.json'), JSON.stringify({ name: 'live', seconds: live, ...r })); console.log(r);
}
