# Original synthesized audio (numpy): soft pad under narration + quiz ticks/ding/win. Mixes voice.wav at V0.
import json, wave, numpy as np, sys
SR=44100
c=json.load(open(sys.argv[1])); T=c['T']; V0=c['V0']; QI=c['QI']
n=int(T*SR)+SR; out=np.zeros(n)
t=np.arange(n)/SR
# pad: A minor-ish drone, slow swell, quieter during narration
pad=np.zeros(n)
for f,a in [(110,1),(164.81,.6),(220,.5),(261.63,.35),(329.63,.25)]:
    pad+=a*np.sin(2*np.pi*f*t+np.sin(2*np.pi*0.07*t)*2)
pad*=0.5+0.5*np.sin(2*np.pi*0.05*t)**2
env=np.clip(t/3,0,1)*np.clip((T-t)/2.5,0,1)
lvl=np.where(t<QI,0.018,0.03)
out+=pad*env*lvl
# voice
w=wave.open(sys.argv[2]); assert w.getframerate()==SR and w.getnchannels()==1
v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16)/32768.0
s=int(V0*SR); out[s:s+len(v)]+=v[:n-s]
def tone(fr,d,a,dec):
    tt=np.arange(int(d*SR))/SR; return a*np.sin(2*np.pi*fr*tt)*np.exp(-tt*dec)
def add(x,at):
    i=int(at*SR); out[i:i+len(x)]+=x[:n-i]
for k,at in c['cues']:
    if k=='tick': add(tone(1400,.06,.25,60),at)
    elif k=='ding': add(tone(880,.8,.35,5)+tone(1320,.8,.2,6),at)
    elif k=='win':
        for j,f in enumerate([523.25,659.25,783.99,1046.5]): add(tone(f,.6,.25,4),at+j*.12)
    elif k=='whoosh':
        d=.8; tt=np.arange(int(d*SR))/SR; noise=np.random.default_rng(1).standard_normal(len(tt))
        e=np.sin(np.pi*tt/d)**2; add(np.convolve(noise,np.ones(30)/30,'same')*e*.25,at-.3)
out=np.clip(out,-0.98,0.98)
wo=wave.open(sys.argv[3],'wb'); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(SR)
wo.writeframes((out*32767).astype(np.int16).tobytes()); wo.close(); print('ok',T)
