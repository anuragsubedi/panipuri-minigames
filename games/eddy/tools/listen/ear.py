"""Step 2 of "listening" by script: measures the WAV files from render.cjs and says what is wrong with them.

    pip install numpy scipy matplotlib   (and ffmpeg on the path)
    python3 games/eddy/tools/listen/ear.py <folder>

It checks what can be measured: loudness, clicks, tuning, timing, echo, room, roughness, small speakers.
Whether the music is any good still needs a person.
"""
import glob, json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from scipy import signal
from scipy.io import wavfile
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

folder = sys.argv[1]
problems = []
db = lambda v: 10 * np.log10(np.maximum(v, 1e-14))


def loudness(path, extra=""):
    text = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", extra + "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    tail = text[text.rindex("Summary:"):]
    get = lambda key: float(re.search(key + r":\s+(-?[\d.]+|-inf)", tail).group(1))
    return get("I"), get("Peak"), get("LRA")


def clicks(x, rate, notes=()):
    """Sudden jumps that no note explains: third difference far above its surroundings."""
    d = np.abs(np.diff(x, 3)); n = int(rate * 0.004); m = len(d) // n
    peak = d[: m * n].reshape(m, n).max(1); around = signal.medfilt(peak, 31) + 1e-5
    at = np.where((peak > around * 14) & (peak > 0.004))[0] * n / rate
    return [round(float(t), 3) for t in at if not any(-0.012 < t - a < 0.04 for a in notes)]


def spectrum(x, rate, size=32768):
    f, _, z = signal.stft(x, rate, nperseg=size, noverlap=size * 3 // 4)
    return f, np.abs(z)


def in_scale(x, rate, notes, low):
    """Share of tonal energy that belongs to the notes played or their overtones, and how far (cents) the peaks are from true pitch."""
    f, z = spectrum(x, rate); p = (z ** 2).mean(1); keep = (f > low) & (f < 2000)
    peaks, _ = signal.find_peaks(p[keep], prominence=p[keep].max() * 0.002)
    a, b, c = (np.log(p[keep][peaks + k] + 1e-20) for k in (-1, 0, 1)); shift = 0.5 * (a - c) / (a - 2 * b + c)
    hz = f[keep][peaks] + shift * f[1]; power = p[keep][peaks]; midi = 69 + 12 * np.log2(hz / 440); near = np.round(midi)
    partials = np.array([m + 12 * np.log2(k) for m in notes for k in (0.5, *range(1, 17))]); off = np.abs(midi[:, None] - partials[None]).min(1); inside = off < 0.35
    return float(power[inside].sum() / power.sum()), float(np.average(off[inside] * 100, weights=power[inside]))


def roughness(x, rate):
    """Sethares' dissonance of the strongest partials, over time. 1 is a semitone of two equal tones."""
    f, z = spectrum(x, rate, 8192); out = []
    for col in z.T[::6]:
        peaks, _ = signal.find_peaks(col, height=col.max() * 0.03); peaks = peaks[np.argsort(col[peaks])[-16:]]
        g, a = f[peaks], col[peaks]
        if len(g) < 2: continue
        i, j = np.triu_indices(len(g), 1); s = 0.24 / (0.0207 * np.minimum(g[i], g[j]) + 18.96); d = s * np.abs(g[i] - g[j])
        out.append((a[i] * a[j] * (np.exp(-3.51 * d) - np.exp(-5.75 * d))).sum() * 5.5 / (a ** 2).sum())
    return float(np.mean(out)), float(np.percentile(out, 95))


def onsets(x, rate, times):
    """How late (ms) each expected note really starts."""
    hop = 32; env = np.sqrt(np.convolve(x ** 2, np.ones(128) / 128, "same"))[::hop]; late = []
    for t in times:
        a, b = int((t - 0.03) * rate / hop), int((t + 0.12) * rate / hop)
        w = env[max(0, a):b]
        if len(w) < 8: continue
        before = w[: max(1, int(0.025 * rate / hop))].mean(); top = w.max()
        if top < before * 1.5: continue
        late.append((max(0, a) + np.argmax(w > before + 0.2 * (top - before))) * hop / rate - t)
    return np.array(late) * 1000


def read(path):
    rate, x = wavfile.read(path); return rate, x.astype(np.float64)


def study(path):
    name = os.path.basename(path)[:-4]; info = json.load(open(path[:-4] + ".json")); rate, st = read(path); x = st.mean(1)
    row, bad = {"name": name}, []
    row["LUFS"], row["peak"], row["LRA"] = loudness(path)
    if row["peak"] > -0.5: bad.append(f"too close to clipping ({row['peak']} dB)")
    small = loudness(path, "highpass=f=250:p=2,highpass=f=250:p=2,")[0]; row["phone"] = round(small - row["LUFS"], 1)
    energy = (st ** 2).sum() / 2; row["mono"] = round(float(db((x ** 2).sum()) - db(energy)), 1)
    notes = [n["at"] for n in info.get("notes", [])]
    body = x[int(rate * 1.1):int(rate * info["seconds"])] if len(x) > rate * 4 else x
    f, p = signal.welch(x, rate, nperseg=8192); total = p.sum()
    for label, lo, hi in (("sub", 0, 90), ("low", 90, 300), ("mid", 300, 2000), ("high", 2000, 22000)): row[label + "%"] = round(100 * p[(f >= lo) & (f < hi)].sum() / total)
    up = f > 150; row["bright"] = round(float((f * p)[up].sum() / p[up].sum()))
    if not name.startswith("air"):
        c = clicks(x, rate, notes); row["clicks"] = len(c)
        if c: bad.append(f"clicks at {c[:6]}")
    drums = ("kick", "tick", "knock")
    if name.startswith(("piece", "pad", "solo", "live")) and info.get("scale") and not name.endswith(drums):
        inside, cents = in_scale(body, rate, sorted({m for n in info["notes"] if n["sound"] not in drums for m in n["midi"]}), 260 if any(n["sound"] in drums for n in info["notes"]) else 110); row["in key"] = round(inside * 100); row["cents"] = round(cents, 1)
        # A struck bell's overtones aren't whole multiples; that is what makes it a bell.
        if inside < (0.85 if name == "solo-glass" else 0.93): bad.append(f"only {inside:.0%} of the tone belongs to the notes played")
        if cents > 12: bad.append(f"{cents:.0f} cents out of tune")
        mean, top = roughness(body, rate); row["rough"], row["rough95"] = round(mean, 2), round(top, 2)
    if name.startswith("solo") and name != "solo-swell":
        late = onsets(x, rate, notes); row["late ms"] = f"{late.mean():.0f}±{late.std():.1f}"
        if len(late) and np.median(np.abs(late - np.median(late))) > 4: bad.append("uneven timing")
    if name in ("solo-kick", "solo-sub") and row["phone"] < -14: bad.append("can't be heard on a phone speaker")
    if name.startswith("piece"):
        if not -24 <= row["LUFS"] <= -13: bad.append(f"loudness {row['LUFS']} LUFS")
        if row["phone"] < -11: bad.append("most of it is lost on a phone speaker")
        if row["mono"] < -4: bad.append("hollow in mono")
        # Does it change? Compare each two seconds with the next.
        g, z = spectrum(x, rate, 4096); n = int(2 * rate / 1024); bars = np.array([np.log(1e-6 + z[:300, i:i + n].mean(1)) for i in range(0, z.shape[1] - 2 * n, n)])
        row["change"] = round(float(np.abs(np.diff(bars, axis=0)).mean()), 2)
    if name == "echo": echo(x, rate, info, row, bad)
    if name == "room": room(x, rate, row, bad)
    if info.get("gaps"): bad.append(f"{info['gaps']} gaps in {info['seconds']} s")
    g, t, z = signal.spectrogram(x, rate, nperseg=4096, noverlap=3072)
    return name, row, bad, (t, g, db(z), x[:: rate // 400], len(x) / rate)


def echo(x, rate, info, row, bad):
    want = 3 * 60 / info["tempo"] / 4; env = np.sqrt(signal.sosfiltfilt(signal.butter(2, 18, fs=rate, output="sos"), x ** 2).clip(0)); start = int(0.05 * rate); step = want * rate
    tops, tones, at = [], [], []
    for k in range(9):
        a = int(start + k * step - 0.04 * rate); b = int(a + 0.25 * rate); w = env[max(0, a):b]; at.append((max(0, a) + w.argmax()) / rate); tops.append(w.max())
        s = np.abs(np.fft.rfft(x[max(0, a):b] * np.hanning(b - max(0, a)))) ** 2; q = np.fft.rfftfreq(b - max(0, a), 1 / rate); tones.append((q * s).sum() / s.sum())
    gap = np.diff(at[1:6]).mean(); fall = np.diff(20 * np.log10(np.array(tops[1:7]))).mean()
    row["echo"] = f"{gap * 1000:.0f} ms (want {want * 1000:.0f}), {fall:.1f} dB each, first {20 * np.log10(tops[1] / tops[0]):.1f} dB, tone {tones[1]:.0f}→{tones[6]:.0f} Hz"
    if abs(gap - want) > 0.012: bad.append("echo is off the beat")
    if fall > -0.8: bad.append("echo hardly dies")
    if tones[6] > tones[1] * 1.03: bad.append("echo gets brighter")


def room(x, rate, row, bad):
    y = x[int(0.35 * rate):int(5.5 * rate)] ** 2; left = db(np.cumsum(y[::-1])[::-1]); left -= left[0]; t = np.arange(len(y)) / rate
    a, b = np.argmax(left < -3), np.argmax(left < -23); rt = 60 / 20 * (t[b] - t[a]); early = (x[: int(0.13 * rate)] ** 2).sum(); wet = (x[int(0.2 * rate):] ** 2).sum()
    row["room"] = f"RT60 {rt:.1f} s, wet {db(wet) - db(early):.1f} dB"
    if not 1.2 < rt < 6: bad.append(f"room lasts {rt:.1f} s")


files = sorted(glob.glob(os.path.join(folder, "*.wav")))
with ThreadPoolExecutor(max(1, (os.cpu_count() or 2) - 1)) as pool: found = list(pool.map(study, files))
for kind in ("piece", "pad", "solo", "echo", "room", "air", "live"):
    rows = [r for n, r, *_ in found if n.startswith(kind)]
    if not rows: continue
    keys = [k for k in rows[0]]; [keys.append(k) for r in rows for k in r if k not in keys]; wide = {k: max(len(k), *(len(str(r.get(k, ""))) for r in rows)) for k in keys}
    print("\n" + "  ".join(k.ljust(wide[k]) for k in keys))
    for r in rows: print("  ".join(str(r.get(k, "")).ljust(wide[k]) for k in keys))
problems = [f"{n}: {b}" for n, _, bad, _ in found for b in bad]
by = {n: r for n, r, *_ in found}
if "pad-50-0" in by and by["pad-50-100"]["bright"] < 1.8 * by["pad-50-0"]["bright"]: problems.append("pad: calm to bright hardly changes the tone")
print("\n" + ("\n".join("✗ " + p for p in problems) if problems else "✓ nothing measurably wrong"))

show = [q for q in found if q[0].startswith(("piece", "echo", "live"))]
fig, axes = plt.subplots(len(show), 1, figsize=(13, 2.5 * len(show)), squeeze=False)
for ax, (name, _, _, (t, f, z, x, long)) in zip(axes[:, 0], show):
    top = z.max(); ax.pcolormesh(t, f, z, vmin=top - 75, vmax=top, cmap="magma", shading="nearest", rasterized=True); ax.set_yscale("log"); ax.set_ylim(35, 14000); ax.set_title(name, loc="left", fontsize=10)
    twin = ax.twinx(); twin.plot(np.linspace(0, long, len(x)), x, color="#7fe", lw=0.4, alpha=0.5); twin.set_ylim(-1, 5); twin.set_yticks([])
plt.tight_layout(); plt.savefig(os.path.join(folder, "spectra.png"), dpi=70); print("picture:", os.path.join(folder, "spectra.png"))
sys.exit(bool(problems))
