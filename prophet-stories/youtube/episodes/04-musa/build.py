# Build a prophet long video from: cards/*.png (overlays), clips/n/*.mp4 (backgrounds, Canva library),
# q/*.jpg (quiz + end frames), audio/part1.wav + part2.wav (Ashraf voice), timeline.json (from render-en.js).
# Output: out/musa-en.mp4
import json, subprocess, os, glob, wave, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
TL = json.load(open('timeline.json')); FPS = 30
os.makedirs('out/pieces', exist_ok=True)
def sh(cmd): subprocess.run(cmd, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))
clips = {os.path.basename(f)[:2]: f for f in glob.glob('../02-nuh/clips/n/*.mp4')}
clips.update({os.path.basename(f)[:3]: f for f in glob.glob('clips/n/*.mp4')})
pos = {}; prev = None; pieces = []
for c in TL['cards']:
    f0, f1 = round(c['start'] * FPS), round(c['end'] * FPS); n = f1 - f0; d = n / FPS
    src = clips[c['clip']]; L = dur(src)
    off = c['off'] if c.get('off') is not None else pos.get(c['clip'], 0.0)
    off = off % max(L - 1, 1); pos[c['clip']] = off + d
    bgfade = f",fade=in:st=0:d=0.35" if c['clip'] != prev else ''
    prev = c['clip']
    out = f"out/pieces/{c['i']:03d}.mp4"; pieces.append(out)
    sh(f'ffmpeg -v error -y -stream_loop -1 -ss {off:.2f} -i "{src}" -loop 1 -i cards/{c["i"]:03d}.png '
       f'-filter_complex "[0]fps=30,setpts=PTS-STARTPTS{bgfade}[b];[1]format=rgba,fade=in:st=0:d=0.4:alpha=1,fade=out:st={max(d-0.3,0):.2f}:d=0.3:alpha=1[o];[b][o]overlay=shortest=1,format=yuv420p" '
       f'-frames:v {n} -an -c:v libx264 -crf 20 -preset veryfast -r 30 {out}')
    print('piece', c['i'], round(d, 2))
# quiz + end card
sh('ffmpeg -v error -y -framerate 30 -i q/%05d.jpg -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -r 30 out/pieces/quiz.mp4')
pieces.append('out/pieces/quiz.mp4')
open('out/list.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in pieces))
os.replace('out/list.txt', 'out/pieces/list.txt')
sh('ffmpeg -v error -y -f concat -safe 0 -i out/pieces/list.txt -c copy out/video-only.mp4')
# voice track
SR = 44100; T = TL['T']; v = np.zeros(int((T + 1) * SR))
def rd(f):
    w = wave.open(f); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768.0; return a
N = TL.get('NPART', 2); P = [rd(f'audio/part{k + 1}.wav') for k in range(N)]; cut = int(TL['CUT'] * SR)
def put(a, at): i = int(at * SR); v[i:i + len(a)] += a[:len(v) - i]
offs = TL.get('POFF', [TL['V0'], TL['P2']])
for k in range(N - 1): put(P[k], offs[k])
put(P[-1][:cut], offs[N - 1]); put(P[-1][cut:], TL['TAIL'])
w = wave.open('out/voice.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
json.dump({'T': T, 'V0': 0, 'QI': TL['QI'], 'cues': TL['cues']}, open('out/cues.json', 'w'))
sh('python3 ../../tools/mix.py out/cues.json out/voice.wav out/mix.wav')
sh('ffmpeg -v error -y -i out/video-only.mp4 -i out/mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/musa-en.mp4')
print('done', dur('out/musa-en.mp4'))
