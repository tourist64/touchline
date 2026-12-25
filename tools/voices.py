# Records the commentary: python3 tools/voices.py MODEL_DIR OUT_DIR SHARD SHARDS
# Kokoro 0.19 (Apache 2.0) through sherpa-onnx 1.12. Needs names.json and teams.json in OUT_DIR.
import sys, json, os, subprocess, zlib, numpy as np, wave, sherpa_onnx
D, OUT, sh, n = sys.argv[1] + '/', sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); HERE = os.path.dirname(__file__)
M = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D + 'model.onnx', voices=D + 'voices.bin', tokens=D + 'tokens.txt', data_dir=D + 'espeak-ng-data'), num_threads=1)))
LEAD, ANALYST = 9, 10
# how worked up he is: pace, pitch, push
MOOD = {0: (1.06, 1.0, 1.0), 1: (1.12, 1.045, 1.6), 2: (1.1, 1.11, 2.6), 3: (.98, 1.17, 4.0)}
HOT = {3: 'goal goallate hattrick pengiven red'.split(), 2: 'goallead goalequal goalback goalmore own brace bigsave near post counter shot longshot header penmiss penin fullwin shootout'.split(), 1: 'kickoff attack cross save wing block slide tackle skill crowdup late corner fkdanger pentake yellow'.split()}
jobs = []
for k, L in json.load(open(HERE + '/lines.json')).items():
    m = next((x for x in HOT if k in HOT[x]), 0)
    for i, s in enumerate(L): jobs.append((f'{k}/{i}', s, ANALYST if k.startswith('a_') else LEAD, 0 if k.startswith('a_') else m))
for s in json.load(open(OUT + '/names.json')):
    for m, end in ((0, '.'), (1, '.'), (3, '!')): jobs.append((f'n{m}/{s}', s + end, LEAD, m))
for s in json.load(open(OUT + '/teams.json')):
    for m, end in ((0, '.'), (2, '!')): jobs.append((f't{m}/{s}', s + end, LEAD, m))
for id, text, sid, m in jobs[sh::n]:
    f = OUT + '/v_' + f'{zlib.crc32(id.encode()):08x}'; open(f + '.json', 'w').write(json.dumps({'id': id, 'text': text}))
    if os.path.exists(f + '.wav'): continue
    pace, pitch, push = MOOD[m]; g = M.generate(text, sid=sid, speed=pace / pitch); x = np.array(g.samples, dtype=np.float32); q = np.abs(x) > .012; a, b = np.argmax(q), len(q) - np.argmax(q[::-1]); x = x[max(0, a - 240):b + 1400]; x[-900:] *= np.linspace(1, 0, 900) ** 2
    p = np.arange(0, len(x) - 1, pitch); x = np.interp(p, np.arange(len(x)), x)  # voice goes up as he gets excited
    x = x / np.abs(x).max(); x = np.tanh(x * push) / np.tanh(push); r = np.sqrt(np.mean(x[np.abs(x) > .03] ** 2)); x = x * min(.17 * (1 + m * .16) / r, .97)
    w = wave.open(f + '.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes((np.clip(x, -1, 1) * 32000).astype('int16').tobytes()); w.close()
