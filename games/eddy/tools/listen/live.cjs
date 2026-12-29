/**
 * Plays Eddy live in headless Chromium and counts breaks in the sound.
 * Usage (server running on 5173): NODE_PATH=$(npm root -g) node live.cjs [minutes=5]
 * Uses the browser's own meters. A worklet probe reported gaps that weren't in the sound (D-057).
 * breaks: a steady test tone lost its place. silences: 100+ exact zeros in the music. late: a check came too late to see everything.
 */
const { chromium } = require('playwright');
const minutes = Number(process.argv[2] || 5);

/** Runs in the page, before Eddy: meters whatever is joined to the speakers. */
function installMeters() {
  const SIZE = 32768, TONE = 1000, WARM_UP = 4;
  const connect = AudioNode.prototype.connect;
  const found = window.found = { breaks: 0, silences: 0, late: 0, checks: 0 };
  let metered = false;
  function meter(node, context) {
    const analyser = () => { const a = context.createAnalyser(); a.fftSize = SIZE; return a; };
    const music = analyser(), tone = analyser(), osc = context.createOscillator(), mute = context.createGain();
    osc.frequency.value = TONE; mute.gain.value = 0; osc.start();
    connect.call(osc, tone); connect.call(tone, mute); connect.call(mute, context.destination); connect.call(node, music);
    // For an unbroken sine, next + previous is always this multiple of the sample between them.
    const turn = 2 * Math.cos(2 * Math.PI * TONE / context.sampleRate), wave = new Float32Array(SIZE), start = context.currentTime + WARM_UP;
    let last = context.currentTime;
    setInterval(() => {
      const now = context.currentTime, fresh = Math.round((now - last) * context.sampleRate), from = Math.max(1, SIZE - fresh);
      last = now; if (now < start) return;
      found.checks++; if (fresh > SIZE) found.late++;
      tone.getFloatTimeDomainData(wave);
      for (let i = from, was = false; i < SIZE - 1; i++) { const bad = Math.abs(wave[i + 1] + wave[i - 1] - turn * wave[i]) > 0.01; if (bad && !was) found.breaks++; was = bad; }
      music.getFloatTimeDomainData(wave);
      for (let i = from, run = 0; i < SIZE; i++) { run = wave[i] === 0 ? run + 1 : 0; if (run === 100) found.silences++; }
    }, 400);
  }
  AudioNode.prototype.connect = function (to, ...rest) {
    const out = connect.call(this, to, ...rest);
    if (!metered && to === this.context.destination && !(this.context instanceof OfflineAudioContext)) { metered = true; meter(this, this.context); }
    return out;
  };
}

(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 390, height: 760 } });
  page.on('pageerror', (e) => console.log('page error:', e.message));
  await page.addInitScript(installMeters);
  await page.goto('http://localhost:5173/games/eddy/?hour=22'); await page.waitForTimeout(800);
  await page.evaluate(async () => {
    const { PRESETS } = await import('./src/piece/presets.js');
    eddy.app.load({ ...PRESETS[5].piece, drift: 80, pebbles: [{ sound: 'glass', gap: 3 }, { sound: 'drop', gap: 4, a: 300 }] });
  });
  const start = Date.now(); let found;
  for (let k = 0; Date.now() - start < minutes * 60000; k++) {
    await page.waitForTimeout(15000);
    await page.evaluate((n) => eddy.app.edit({ ...eddy.app.piece, x: 60 + (n * 13) % 40, y: 30 + (n * 29) % 60, tempo: 118 + (n % 3) * 4 }), k);
    found = await page.evaluate(() => window.found);
    console.log(((Date.now() - start) / 60000).toFixed(1), 'min', JSON.stringify(found));
  }
  await browser.close();
  process.exitCode = !found?.checks || found.breaks || found.silences || found.late ? 1 : 0;
})();
