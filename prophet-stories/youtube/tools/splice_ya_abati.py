# Replace a wrong "يَا أَبَتِ" in a voice part with the approved take (assets/voice/ya-abati-ashraf.wav).
# Owner-approved 2026-12-22 (from Yusuf verse 12:4 take A). 0 credits.
# Usage: python3 tools/splice_ya_abati.py part.wav lines.json A B [gain_db]
#   A = middle of the silence BEFORE "يَا", B = middle of the silence AFTER "أَبَتِ" (seconds, use silencedetect).
#   Keeps part-orig.wav / lines-orig.json the first time; shifts the line timings after B.
import sys, os, shutil, json, wave, numpy as np
part, lines, A, B = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
gdb = float(sys.argv[5]) if len(sys.argv) > 5 else 4.5
SR = 44100
here = os.path.dirname(os.path.abspath(__file__))
def rd(f):
    w = wave.open(f); return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
for f in (part, lines):
    o = f.replace('.wav', '-orig.wav').replace('.json', '-orig.json')
    if not os.path.exists(o): shutil.copy(f, o)
P = rd(part.replace('.wav', '-orig.wav'))
s = rd(os.path.join(here, '../assets/voice/ya-abati-ashraf.wav'))
f = int(0.015 * SR); s[:f] *= np.linspace(0, 1, f); s[-f:] *= np.linspace(1, 0, f)
m = np.abs(s) > 9000; s[m] = np.sign(s[m]) * (9000 + (np.abs(s[m]) - 9000) / 3)
s *= 10 ** (gdb / 20); s *= min(1, 29000 / np.abs(s).max())
out = np.concatenate([P[:int(A * SR)], s, P[int(B * SR):]])
w = wave.open(part, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(out, -32768, 32767).astype(np.int16).tobytes()); w.close()
d = len(s) / SR - (B - A)
L = json.load(open(lines.replace('.json', '-orig.json')))
for l in L:
    if l['start'] >= B: l['start'] = round(l['start'] + d, 3); l['end'] = round(l['end'] + d, 3)
    elif l['end'] >= A: l['end'] = round(l['end'] + d, 3)
json.dump(L, open(lines, 'w'), ensure_ascii=False, indent=0)
print('spliced, shift', round(d, 3), 's; new length', round(len(out) / SR, 2))
