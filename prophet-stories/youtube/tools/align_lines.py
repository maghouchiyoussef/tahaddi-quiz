# Align text lines to a voice file using silences (no word timings needed).
# usage: align_lines.py lines.txt sil.txt duration out.json
# Expected line length: English chars/13 s, Arabic base letters/5 s (calibrated on Ashraf, eleven_v4).
import sys, json, re
lines=[l for l in open(sys.argv[1]).read().splitlines() if l.strip()]
sil=[tuple(map(float,l.split())) for l in open(sys.argv[2])]
D=float(sys.argv[3])
def est(l):
    ar=re.sub(r'[ً-ٰٟۖ-ۭ]','',l)
    a=len(re.findall(r'[؀-ۿ]',ar)); e=len(re.sub(r'[؀-ۿً-ٟ]','',l))
    return a/5.0+e/13.0+0.6
w=[est(l) for l in lines]; tot=sum(w)
exp=[]; c=0
for x in w[:-1]: c+=x; exp.append(c/tot*D)
B=len(exp); S=len(sil); INF=1e9
# DP over silences: boundary b sits in silence s. Cost = distance to expected position
# + mismatch between the line's real and expected length - bonus for long silences.
k=D/tot
def mid(s): return (sil[s][0]+sil[s][1])/2
def bonus(s): return 3.0*min(sil[s][1]-sil[s][0],1.2)
dp=[[INF]*S for _ in range(B)]; bk=[[-1]*S for _ in range(B)]
for s in range(S): dp[0][s]=0.3*abs(mid(s)-exp[0])+abs(sil[s][0]-w[0]*k)-bonus(s)
for b in range(1,B):
    for s in range(S):
        for q in range(s):
            if dp[b-1][q]>=INF: continue
            dur=sil[s][0]-sil[q][1]
            c=dp[b-1][q]+0.3*abs(mid(s)-exp[b])+abs(dur-w[b]*k)-bonus(s)
            if c<dp[b][s]: dp[b][s]=c; bk[b][s]=q
# last line must also fit
s=min(range(S),key=lambda s:dp[B-1][s]+abs((D-sil[s][1])-w[-1]*k)); path=[s]
for b in range(B-1,0,-1): s=bk[b][s]; path.append(s)
path.reverse()
starts=[0.0]+[sil[s][1]-0.08 for s in path]
ends=[sil[s][0] for s in path]+[D]
json.dump([{'i':i,'start':round(starts[i],2),'end':round(ends[i],2),'text':lines[i][:50]} for i in range(len(lines))],open(sys.argv[4],'w'),ensure_ascii=False,indent=0)
for i in range(len(lines)): print(f"{i:3d} {starts[i]:7.2f} {ends[i]:7.2f} exp={0 if i==0 else exp[i-1]:7.2f} {lines[i][:45]}")
