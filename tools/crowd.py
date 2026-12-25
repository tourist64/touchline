# Builds the stadium: python3 tools/crowd.py MODEL_DIR OUT_DIR
# Hundreds of overlapping voices rather than filtered noise: spoken snippets from eleven synthetic speakers
# for the murmur, and a few hundred simulated singers (glottal pulses through vowel formants) for roars,
# groans and chants, all heard through the echo of a big bowl. Everything here is original.
import sys, os, wave, numpy as np
from numpy.fft import rfft, irfft
D, OUT = sys.argv[1] + '/', sys.argv[2]; SR = 24000; R = np.random.default_rng(11); os.makedirs(OUT, exist_ok=True)
VOW = {'a': (780, 1250, 2650), 'o': (480, 850, 2500), 'u': (340, 760, 2300), 'e': (540, 1800, 2550), 'i': (310, 2200, 2950), 'A': (880, 1450, 2800)}

def snippets():
    f = OUT + '/snip.npy'
    if os.path.exists(f): return list(np.load(f, allow_pickle=True))
    import sherpa_onnx
    M = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D + 'model.onnx', voices=D + 'voices.bin', tokens=D + 'tokens.txt', data_dir=D + 'espeak-ng-data'), num_threads=1)))
    T = ['Come on lads, get into them!', 'What was that? Play it wide, he is free!', 'Oh he has got to do better there, honestly.', 'Did you see that touch? Unbelievable.', 'Get up the pitch, push up, push up!', 'I said to him before the game, watch the winger.', 'Referee! Are you blind? How is that not a foul?', 'Go on, go on, go on, run at him!', 'Two pies and a cup of tea please, cheers mate.', 'Easy, easy, keep the ball, keep the ball.']
    out = [np.array(M.generate(t, sid=(i * 3 + j) % 11, speed=1.0).samples, dtype=np.float32) for i, t in enumerate(T) for j in range(4)]; np.save(f, np.array(out, dtype=object), allow_pickle=True); return out

def ir(sec, dark, n=2):  # the bowl: a dense tail that loses its top end, with a slap from the far stand
    L = int(sec * SR); out = []
    for _ in range(n):
        x = R.standard_normal(L) * np.exp(-np.arange(L) / SR * 6.9 / sec); F = rfft(x); f = np.fft.rfftfreq(L, 1 / SR); x = irfft(F / (1 + (f / dark) ** 2) ** .8, L); x[:int(.004 * SR)] = 0; k = int((.18 + R.random() * .05) * SR); x[k:k + 400] += R.standard_normal(400) * .2; out.append(x / np.sqrt((x ** 2).sum()))
    return out
def conv(x, h, loop):
    n = len(x) if loop else len(x) + len(h); N = n if loop else 1 << int(np.ceil(np.log2(n))); hh = np.zeros(N)
    for i in range(0, len(h), N): hh[:len(h[i:i + N])] += h[i:i + N]
    return irfft(rfft(x, N) * rfft(hh), N)[:n if loop else len(x)]
def place(buf, x, at, g, pan, loop):
    n = buf.shape[1]; at = int(at); l, r = g * np.cos(pan * np.pi / 2), g * np.sin(pan * np.pi / 2)
    if loop: i = (at + np.arange(len(x))) % n; np.add.at(buf[0], i, x * l); np.add.at(buf[1], i, x * r)
    else:
        at = max(0, at)
        e = min(n, at + len(x));
        if e > at: buf[0, at:e] += x[:e - at] * l; buf[1, at:e] += x[:e - at] * r
def rate(x, r): return np.interp(np.arange(0, len(x) - 1, r), np.arange(len(x)), x)

def table(v, f0, size=1024):  # one cycle of a voice on this vowel at this pitch
    F = VOW[v] if isinstance(v, str) else v; k = np.arange(1, max(2, int(9000 / f0))); f = k * f0; sc = 1 + R.normal() * .07; amp = np.zeros(len(k)); 
    for c, g, b in zip(F, (1, .62, .3), (95, 120, 190)): amp += g / (1 + ((f - c * sc) / (b * 1.5)) ** 2)
    amp *= f ** -.35; ph = R.random(len(k)) * 6.283; t = np.arange(size) / size * 6.283; return (amp[:, None] * np.sin(k[:, None] * t + ph[:, None])).sum(0)
def sing(v, freq, env, rough=.02):  # freq, env: per-sample
    n = len(freq); T = table(v, float(np.median(freq))); T /= np.abs(T).max(); j = np.interp(np.arange(n), np.arange(0, n + 240, 240), R.normal(0, rough, n // 240 + 2)[:len(np.arange(0, n + 240, 240))]); ph = np.cumsum(freq * (1 + j)) / SR; x = T[(ph * 1024).astype(int) % 1024]
    return (x + R.standard_normal(n) * .10 * np.abs(x)) * env
def norm(b, rms, peak=.93):
    b = b * rms / np.sqrt((b ** 2).mean()); m = np.abs(b).max(); return np.tanh(b / peak) * peak if m > peak else b
def save(name, b): 
    w = wave.open(f'{OUT}/{name}.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(b.T, -1, 1) * 32000).astype('<i2').tobytes()); w.close(); print(name, round(b.shape[1] / SR, 1), flush=True)
def wet(b, dry, sec=2.4, dark=1900, loop=False): h = ir(sec, dark); return np.stack([b[c] * dry + conv(b[c], h[c], loop) * (1 - dry) * 1.4 for c in (0, 1)])
def air(b, cut):  # distance takes the top off
    n = b.shape[1]; f = np.fft.rfftfreq(n, 1 / SR); return irfft(rfft(b, axis=1) / np.sqrt(1 + (f / cut) ** 4) * (f / (f + 90)), n, axis=1)

def murmur(sec, voices, lo, hi, close):  # everybody talking at once
    n = int(sec * SR); b = np.zeros((2, n)); S = snippets()
    for i in range(voices): x = rate(S[R.integers(len(S))], R.uniform(lo, hi)); place(b, x / np.abs(x).max(), R.integers(n), .25 + R.random() ** 3 * close, R.random(), True)
    return b
def cheer(n, singers, v, f, onset, hold, fall, glide=0, spread=.24, loop=False):  # a crowd on one open vowel
    b = np.zeros((2, n))
    for i in range(singers):
        a = abs(R.normal(0, onset)) if not loop else R.uniform(0, n / SR); d = hold * R.uniform(.5, 1.4); L = int(min(d + fall, n / SR) * SR); t = np.arange(L) / SR; f0 = f * np.exp(R.normal(0, spread)) * (.55 if R.random() < .5 else 1); up = 1 + glide * np.minimum(t / max(d, .1), 1) + .05 * np.sin(t * R.uniform(1, 5) + R.random() * 6); e = np.minimum(t / R.uniform(.05, .22), 1) * np.where(t > d, np.exp(-(t - d) / fall * 3.5), 1)
        place(b, sing(v[R.integers(len(v))], f0 * up, e, .035), a * SR, .3 + R.random() ** 2, R.random(), loop)
    return b
def clap(b, at, g=1, loop=False): n = int(.03 * SR); f = R.uniform(850, 2300); t = np.arange(n) / SR; x = R.standard_normal(n) * np.exp(-t * 260); x = x * .5 + np.sin(6.283 * f * t) * np.exp(-t * 330); place(b, x, max(0, at) * SR, g * R.uniform(.3, 1), R.random(), loop)
def drum(b, at, g=5): n = int(.3 * SR); t = np.arange(n) / SR; place(b, np.sin(6.283 * (62 * t + 4 * (1 - np.exp(-t * 30)))) * np.exp(-t * 13), at * SR, g, .4 + R.random() * .1, False)
def applause(n, rate_, loop): 
    b = np.zeros((2, n)); [clap(b, a, 1, loop) for a in R.uniform(0, n / SR, int(rate_ * n / SR))]; return b
def chant(notes, bpm, singers=170, reps=2, beat=(), drums=(), octave=(.5, 1, 1, .5), base=196):  # notes: (beat, length, semitone, vowel)
    B = 60 / bpm; span = max(q + l for q, l, *_ in notes); n = int((span * B * reps + 2.6) * SR); b = np.zeros((2, n)); P = [(R.normal(0, .022), R.normal(0, .045), octave[i % len(octave)], R.random(), .3 + R.random() ** 2) for i in range(singers)]
    for r in range(reps):
        for q, l, s, v in notes:
            for det, lag, oc, pan, g in P:
                L = int((l * B * .96 + .1) * SR); t = np.arange(L) / SR; f = base * oc * 2 ** (s / 12) * (1 + det) * (1 - .05 * np.exp(-t * 16)) * (1 + .009 * np.sin(6.283 * R.uniform(4.5, 6) * t + R.random() * 6)); e = np.minimum(t / .06, 1) * np.clip((L / SR - t) / .1, 0, 1); place(b, sing(v, f, e, .012), ((r * span + q) * B + .12 + lag + R.normal(0, .014)) * SR, g, pan, False)
        for q in beat: [clap(b, (r * span + q) * B + .12 + R.normal(0, .032), 2.6) for _ in range(130)]
        for q in drums: drum(b, (r * span + q) * B + .12, 13)
    return b
JOBS = {
    'bed': lambda: norm(air(wet(murmur(18, 1100, .86, 1.18, .8), .28, loop=True), 3000), .10),
    'hot': lambda: norm(air(wet(murmur(14, 700, 1.05, 1.45, 1.2) * .7 + cheer(14 * SR, 420, 'aAoe', 330, 0, 1.0, .5, .05, loop=True) * .8 + applause(14 * SR, 60, True) * .6, .34, dark=2600, loop=True), 6000), .13),
    'roar': lambda: norm(air(wet(cheer(9 * SR, 850, 'aAAae', 390, .16, 3.6, 3.2, .06) + applause(9 * SR, 500, False) * np.linspace(.2, 1, 9 * SR) * 1.4, .4, dark=3000), 8500), .24),
    'roar2': lambda: norm(air(wet(cheer(8 * SR, 700, 'AaeAi', 430, .28, 2.8, 3.0, .1) + applause(8 * SR, 420, False), .4, dark=3000), 8500), .22),
    'ooh1': lambda: norm(air(wet(cheer(int(3.4 * SR), 480, 'uou', 300, .12, .8, 1.3, -.22), .32), 3400), .17),
    'ooh2': lambda: norm(air(wet(cheer(int(3.2 * SR), 480, 'oao', 340, .10, .7, 1.2, -.28), .32), 3600), .17),
    'groan': lambda: norm(air(wet(cheer(int(3.4 * SR), 420, 'oau', 220, .16, 1.0, 1.4, -.3), .3), 2600), .15),
    'rise': lambda: norm(air(wet(cheer(int(4 * SR), 420, 'eaA', 300, .7, 1.4, 1.2, .35), .32), 4200), .15),
    'boo': lambda: norm(air(wet(cheer(5 * SR, 380, 'uu', 175, .4, 2.4, 1.6, -.08, .16), .3), 1900), .14),
    'clap': lambda: norm(air(wet(applause(7 * SR, 420, False) * np.interp(np.arange(7 * SR) / SR, (0, .5, 4, 7), (.2, 1, .8, 0)), .45), 6000), .10),
    'away': lambda: norm(air(wet(cheer(6 * SR, 170, 'aAe', 400, .12, 2.6, 2.4, .05), .2, 3.0, 1500), 2600), .12),
    'song1': lambda: norm(air(wet(chant([(0, 1, 0, 'o'), (1, 1, 4, 'o'), (2, 2, 7, 'o'), (4, 1, 5, 'o'), (5, 1, 4, 'o'), (6, 2, 2, 'o'), (8, 1, 0, 'o'), (9, 1, 2, 'o'), (10, 2, 4, 'o'), (12, 1.5, 2, 'o'), (13.5, .5, -1, 'o'), (14, 2, 0, 'o')], 112), .3), 3400), .13),
    'song2': lambda: norm(air(wet(chant([(0, .5, 7, 'e'), (.5, 1, 7, 'o'), (1.5, .5, 5, 'e'), (2, 1.6, 4, 'o'), (4, .5, 5, 'e'), (4.5, 1, 5, 'o'), (5.5, .5, 4, 'e'), (6, 1.6, 2, 'o')], 126, reps=3, drums=range(8), beat=(3.5, 7.5, 3, 7)), .3), 3600), .13),
    'song3': lambda: norm(air(wet(chant([(3, .6, 5, 'A'), (7, .6, 5, 'A')], 132, reps=4, drums=(0, 1, 2, 2.5, 4, 5, 6, 6.5), beat=(0, 1, 2, 2.5, 4, 5, 6, 6.5)), .36), 4600), .12),
    'song4': lambda: norm(air(wet(chant([(0, 3, 0, 'a'), (3, 1, 2, 'a'), (4, 4, 4, 'a'), (8, 3, 5, 'o'), (11, 1, 4, 'o'), (12, 4, 2, 'o')], 92, singers=200, reps=1, octave=(.5, 1, .5, .75)), .24), 2800), .12),
    'pulse': lambda: norm(air(wet(chant([(0, .1, 0, 'u'), (7.6, .1, 0, 'u')], 100, singers=2, reps=1, beat=[.0, .8, 1.55, 2.25, 2.9, 3.5, 4.05, 4.55, 5, 5.4, 5.75, 6.05, 6.35, 6.6, 6.85, 7.1]), .4), 5000), .09),
}
only = sys.argv[3].split(',') if len(sys.argv) > 3 else JOBS
for k in only: save(k, JOBS[k]())
