// Quiz Short 3: 5 questions about Prophet Yusuf, 1080x1920 30fps, voice (Ashraf) reads hook + questions + outro.
// Overlay frames (PNG with alpha) over Canva-library clips (see ../../episodes/03-yusuf/sources.txt). No faces.
// Usage: node render-en.js [preview]   then python3 build.py
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname, FD = path.resolve(D, '../../../www/fonts') + '/';
const f64 = n => 'data:font/woff2;base64,' + fs.readFileSync(FD + n).toString('base64');
const icon = 'data:image/png;base64,' + fs.readFileSync(path.resolve(D, '../../branding/logo-800.png')).toString('base64');
const LN = JSON.parse(fs.readFileSync(path.join(D, 'audio/lines.json'), 'utf8')); // [{start,end,text}] hook, q1..q5, outro
const Y = '../../episodes/03-yusuf/clips/n/', NUHC = '../../episodes/02-nuh/clips/n/';
const Q = [
  { e: '🐺', q: 'What did Yaqub say when his sons came back without Yusuf?', o: ['"I will punish you"', '"Patience is most fitting"', '"Go and find him"', '"I forgive you"'], c: 1, s: 'Quran, Yusuf 12:18', clip: Y + 'PW1.mp4' },
  { e: '🪙', q: 'How much was Yusuf sold for?', o: ['A bag of gold', 'A camel', 'A few coins', 'Nothing'], c: 2, s: 'Quran, Yusuf 12:20', clip: Y + 'P05.mp4' },
  { e: '🛡️', q: 'What did Yusuf say when he was tempted?', o: ['"I seek refuge in God"', '"Leave me alone"', '"I will tell the king"', '"Not today"'], c: 0, s: 'Quran, Yusuf 12:23', clip: Y + 'P06.mp4' },
  { e: '🌾', q: "How many good years did the king's dream mean?", o: ['3', '5', '7', '10'], c: 2, s: 'Quran, Yusuf 12:47', clip: Y + 'P09.mp4' },
  { e: '🏛️', q: 'What did Yusuf ask the king to put him in charge of?', o: ['The army', 'The stores of the land', 'The palace', 'The prison'], c: 1, s: 'Quran, Yusuf 12:55', clip: Y + 'P10.mp4' },
];
// ---- timeline ----
const FPS = 30, PRE = 0.3, GAPV = 0.35, TIMER = 3.0, HOLD = 1.6;
const H = LN[0].end - LN[0].start + 0.9;              // hook card
const segs = []; let t = H;
Q.forEach((q, i) => { const L = LN[i + 1].end - LN[i + 1].start; const v = t + PRE, ts = v + L + GAPV, rv = ts + TIMER;
  segs.push({ ...q, s0: t, v, ts, rv, s1: rv + HOLD }); t = rv + HOLD; });
const ES = t, EL = LN[6].end - LN[6].start, T = ES + PRE + EL + 2.2;
const voice = [{ i: 0, at: 0.25 }, ...segs.map((s, i) => ({ i: i + 1, at: s.v })), { i: 6, at: ES + PRE }];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<html><head><style>
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-latin-700-normal.woff2')})}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:transparent}
body{font-family:P,'Noto Color Emoji',sans-serif;font-weight:700;color:#fff}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,16,36,.55),rgba(6,16,36,.78) 40%,rgba(6,16,36,.85))}
.brand{position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:16px;font-size:40px;color:#f6c453}
.brand img{width:76px;height:76px;border-radius:50%}
.sc{position:absolute;left:60px;right:60px;top:300px;bottom:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.emo{font-size:150px;font-family:'Noto Color Emoji';line-height:1.1}
.num{font-size:46px;color:#f6c453}
.q{font-size:70px;line-height:1.25;margin-top:16px;text-shadow:0 4px 14px #000}
.op{width:100%;box-sizing:border-box;margin-top:24px;background:rgba(255,255,255,.1);border:4px solid rgba(255,255,255,.3);border-radius:34px;padding:22px 30px;font-size:52px;display:flex;align-items:center;gap:24px;text-align:left}
.op b{display:inline-flex;width:78px;height:78px;border-radius:50%;background:#f6c453;color:#0b1e3a;align-items:center;justify-content:center;font-size:44px;flex:none}
.op.ok{background:#1f8a5b;border-color:#5ee0a0}.op.no{opacity:.3}
.timer{width:100%;height:24px;border-radius:12px;background:rgba(255,255,255,.18);margin-top:40px;overflow:hidden}.timer i{display:block;height:100%;background:#f6c453}
.src{font-size:44px;color:#cfe3ff;margin-top:36px}
.big{font-size:104px;color:#f6c453;line-height:1.15;text-shadow:0 4px 16px #000}
.dots{position:absolute;bottom:250px;left:0;right:0;display:flex;justify-content:center;gap:18px}
.dots i{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.25)}.dots i.on{background:#f6c453}
</style></head><body><div class="shade"></div><div class="brand"><img src="${icon}">Quran Tales &amp; Quiz</div><div id="v"></div></body></html>`;
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const LT = ['A', 'B', 'C', 'D'];
function frame(t) {
  if (t < H) { const k = Math.min(ease(t / 0.4), 1 - ease((t - H + 0.3) / 0.3));
    return `<div class="sc" style="opacity:${k}"><div class="emo">⭐</div><div class="big">5 questions<br>about Prophet Yusuf</div><div class="q" style="font-size:54px;color:#cfe3ff">peace be upon him<br><br>Can you get all 5 right?</div></div>`; }
  const i = segs.findIndex(s => t < s.s1);
  if (i >= 0) { const s = segs[i], lt = t - s.s0, k = Math.min(ease(lt / 0.35), 1 - ease((t - s.s1 + 0.3) / 0.3)), rev = t >= s.rv, tw = Math.max(0, Math.min(1, (t - s.ts) / TIMER));
    return `<div class="sc" style="opacity:${k}"><div class="num">Question ${i + 1} / 5</div><div class="emo">${s.e}</div><div class="q">${esc(s.q)}</div>
      ${s.o.map((o, j) => { const a = ease((t - s.v - 0.4 - 0.12 * j) / 0.4); return `<div class="op ${rev ? (j === s.c ? 'ok' : 'no') : ''}" style="opacity:${a};transform:translateY(${(1 - a) * 40}px)"><b>${LT[j]}</b>${esc(o)}${rev && j === s.c ? ' ✅' : ''}</div>`; }).join('')}
      ${rev ? `<div class="src">📖 ${s.s}</div>` : `<div class="timer"><i style="width:${(1 - tw) * 100}%"></i></div>`}</div>
      <div class="dots">${Q.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>`; }
  const lt = t - ES, k = Math.min(ease(lt / 0.5), 1 - ease((t - T + 0.6) / 0.6));
  return `<div class="sc" style="opacity:${k}"><div class="emo">🧠</div><div class="big" style="font-size:86px">How many did you<br>get right?</div><div class="q" style="font-size:56px">Comment your score 👇</div>
    <div class="q" style="font-size:52px;color:#f6c453;margin-top:60px">Full story of Yusuf (8 min)<br>on our channel ▶️</div></div>`;
}
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  if (process.argv[2] === 'preview') { for (const s of [1, segs[1].v + 1.5, segs[2].rv + 0.5, ES + 1]) { await p.evaluate(h => { document.getElementById('v').innerHTML = h; }, frame(s)); await p.screenshot({ path: `prev-${s.toFixed(1)}.png`, omitBackground: true }); } await b.close(); return; }
  fs.rmSync(path.join(D, 'f'), { recursive: true, force: true }); fs.mkdirSync(path.join(D, 'f'));
  const N = Math.round(T * FPS); let last = '';
  for (let i = 0; i < N; i++) { const h = frame(i / FPS), fn = path.join(D, 'f', String(i).padStart(5, '0') + '.png');
    if (h !== last) { await p.evaluate(h => { document.getElementById('v').innerHTML = h; }, h); last = h; await p.screenshot({ path: fn, omitBackground: true }); }
    else fs.copyFileSync(path.join(D, 'f', String(i - 1).padStart(5, '0') + '.png'), fn); }
  const cues = [['whoosh', H]]; segs.forEach(s => { for (let k = 0; k < 3; k++) cues.push(['tick', s.ts + 0.3 + k * 1.0]); cues.push(['ding', s.rv]); }); cues.push(['win', ES]);
  const bg = [{ clip: NUHC + '03-clouds-to-moon-night.mp4', start: 0, end: H }, ...segs.map(s => ({ clip: s.clip, start: s.s0, end: s.s1 })), { clip: Y + 'P12.mp4', start: ES, end: T }];
  fs.writeFileSync(path.join(D, 'timeline.json'), JSON.stringify({ T, H, ES, voice, cues, bg }, null, 1));
  console.log('frames', N, 'T', T.toFixed(2)); await b.close();
})();
