# Build quiz Short 9: blurred vertical crops of Canva-library clips + overlay frames f/*.png + voice lines + mix.
import json, subprocess, os, glob, wave, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); os.chdir(D)
TL = json.load(open('timeline.json')); LN = json.load(open('audio/lines.json')); FPS = 30; SR = 44100
def sh(c): subprocess.run(c, shell=True, check=True)
CL = {os.path.basename(f)[:2]: f for f in glob.glob('../../episodes/02-nuh/clips/n/*.mp4')}
os.makedirs('out', exist_ok=True); parts = []
for k, s in enumerate(TL['bg']):
    n = round(s['end'] * FPS) - round(s['start'] * FPS); o = f'out/bg{k}.mp4'; parts.append(o)
    sh(f'ffmpeg -nostdin -v error -y -stream_loop -1 -ss 2 -i "{s["clip"]}" -vf "crop=608:1080,scale=1080:1920,gblur=sigma=1.5,eq=brightness=0.03:saturation=1.15,fade=in:st=0:d=0.3" -frames:v {n} -an -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -r 30 {o}')
open('out/bg.txt', 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
sh('ffmpeg -nostdin -v error -y -f concat -safe 0 -i out/bg.txt -c copy out/bg.mp4')
sh('ffmpeg -nostdin -v error -y -i out/bg.mp4 -framerate 30 -i f/%05d.png -filter_complex "[0][1]overlay=shortest=1,format=yuv420p" -c:v libx264 -crf 20 -preset veryfast -r 30 out/video.mp4')
w = wave.open('audio/voice.wav'); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768.0
v = np.zeros(int((TL['T'] + 1) * SR))
for x in TL['voice']:
    l = LN[x['i']]; seg = a[int(max(l['start'] - 0.05, 0) * SR):int((l['end'] + 0.15) * SR)]; i = int(x['at'] * SR); v[i:i + len(seg)] += seg[:len(v) - i]
wo = wave.open('out/voice.wav', 'wb'); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(SR); wo.writeframes((np.clip(v, -1, 1) * 32767).astype(np.int16).tobytes()); wo.close()
json.dump({'T': TL['T'], 'V0': 0, 'QI': TL['T'], 'cues': TL['cues']}, open('out/cues.json', 'w'))
sh('python3 ../../tools/mix.py out/cues.json out/voice.wav out/mix.wav')
sh('ffmpeg -nostdin -v error -y -i out/video.mp4 -i out/mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/short-ibrahim-quiz9-en.mp4')
print('done')
