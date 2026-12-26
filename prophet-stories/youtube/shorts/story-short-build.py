# Build a story Short: blurred vertical crops of the clips + overlay frames + reused voice segment + soft pad.
import json, subprocess, os, sys, wave, numpy as np
D = os.path.abspath(sys.argv[1]); os.chdir(D); CF = json.load(open('config.json')); TL = json.load(open('timeline.json')); SR = 44100
def sh(c): subprocess.run(c, shell=True, check=True)
os.makedirs('out', exist_ok=True); parts = []
for k, s in enumerate(TL['bg']):
    n = round(s['end'] * 30) - round(s['start'] * 30)
    if n <= 0: continue
    o = f'out/bg{k}.mp4'; parts.append(o)
    sh(f'ffmpeg -nostdin -v error -y -stream_loop -1 -ss {s.get("off") or 0} -i "{s["clip"]}" -vf "crop=608:1080,scale=1080:1920,gblur=sigma=1.5,eq=brightness=0.03:saturation=1.15,fade=in:st=0:d=0.3" -frames:v {n} -an -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -r 30 {o}')
open('out/bg.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
sh('ffmpeg -nostdin -v error -y -f concat -safe 0 -i out/bg.txt -c copy out/bg.mp4')
sh('ffmpeg -nostdin -v error -y -i out/bg.mp4 -framerate 30 -i f/%05d.png -filter_complex "[0][1]overlay=shortest=1,format=yuv420p" -c:v libx264 -crf 20 -preset veryfast -r 30 out/video.mp4')
w = wave.open(CF['voice']); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768.0
seg = a[int(TL['a0'] * SR):int(TL['a1'] * SR)]; T = TL['T']; v = np.zeros(int((T + 1) * SR)); i = int(TL['H'] * SR); v[i:i + len(seg)] += seg
wo = wave.open('out/voice.wav', 'wb'); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(SR); wo.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes()); wo.close()
json.dump({'T': T, 'V0': 0, 'QI': T, 'cues': [['whoosh', TL['H']], ['ding', TL['ES']]]}, open('out/cues.json', 'w'))
sh('python3 ../../tools/mix.py out/cues.json out/voice.wav out/mix.wav')
sh(f'ffmpeg -nostdin -v error -y -i out/video.mp4 -i out/mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/{CF["out"]}.mp4')
print('done', CF['out'])
