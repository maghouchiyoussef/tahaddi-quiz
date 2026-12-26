// Story Short (1080x1920): reuses already-made voice lines from a long episode (no new credits).
// Usage: node story-short.js <folder with config.json>   then   python3 story-short-build.py <folder>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const DIR = path.resolve(process.argv[2]); const CF = JSON.parse(fs.readFileSync(path.join(DIR, 'config.json'), 'utf8'));
const FD = path.resolve(__dirname, '../../www/fonts') + '/';
const f64 = p => 'data:font/' + (p.endsWith('ttf') ? 'ttf' : 'woff2') + ';base64,' + fs.readFileSync(p).toString('base64');
const icon = 'data:image/png;base64,' + fs.readFileSync(path.resolve(__dirname, '../branding/logo-800.png')).toString('base64');
const LN = JSON.parse(fs.readFileSync(path.resolve(DIR, CF.lines), 'utf8'));
const H = 2.5, a0 = LN[CF.cards[0].l[0]].start - 0.1, a1 = LN[CF.cards[CF.cards.length - 1].l[1]].end + 0.3;
const VD = a1 - a0, ES = H + VD + 0.3, T = ES + 4.0;
const cards = CF.cards.map((c, i) => ({ ...c, s: H + (LN[c.l[0]].start - a0) - 0.15 }));
cards.forEach((c, i) => c.e = i + 1 < cards.length ? cards[i + 1].s : ES);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const isAr = s => /[؀-ۿ]/.test(s);
const html = `<html><head><style>
@font-face{font-family:P;font-weight:700;src:url(${f64(FD + 'ibm-plex-sans-arabic-latin-700-normal.woff2')})}
@font-face{font-family:P;font-weight:400;src:url(${f64(FD + 'ibm-plex-sans-arabic-latin-400-normal.woff2')})}
@font-face{font-family:Q;src:url(${f64('/usr/share/fonts/opentype/fonts-hosny-amiri/AmiriQuran.ttf')})}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:transparent}
body{font-family:P,'Noto Color Emoji',sans-serif;color:#fff}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,16,36,.25),rgba(6,16,36,.55) 40%,rgba(6,16,36,.7))}
.hook .big{font-size:128px;line-height:1.08;color:#ffd54a;text-shadow:0 6px 24px #000,0 0 6px #000}
.hook .sub{font-size:64px;text-shadow:0 4px 16px #000,0 0 4px #000}
.hook .emo{font-size:200px}
.brand{position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:16px;font-size:40px;font-weight:700;color:#f6c453}
.brand img{width:76px;height:76px;border-radius:50%}
.sc{position:absolute;left:70px;right:70px;top:300px;bottom:360px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:30px}
.emo{font-size:170px;font-family:'Noto Color Emoji';line-height:1.1}
.big{font-size:96px;font-weight:700;color:#f6c453;line-height:1.15;text-shadow:0 4px 16px #000}
.sub{font-size:56px;font-weight:700;line-height:1.3;text-shadow:0 3px 12px #000}
.intro{font-size:48px;color:#cfe3ff}
.ar{font-family:Q;direction:rtl;color:#f6c453;font-size:92px;line-height:1.7;text-shadow:0 3px 12px #000a}
.en{font-size:58px;font-weight:700;line-height:1.35;text-shadow:0 3px 12px #000c}
.src{position:absolute;bottom:250px;left:0;right:0;text-align:center}
.src span{font-size:40px;font-weight:700;background:rgba(11,30,58,.8);border:2px solid #f6c45380;border-radius:40px;padding:10px 32px}
</style></head><body><div class="shade"></div><div class="brand"><img src="${icon}">Quran Tales &amp; Quiz</div><div id="v"></div></body></html>`;
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
function frame(t) {
  if (t < H) { const k = 1 - ease((t - H + 0.3) / 0.3);
    return `<div class="sc hook" style="opacity:${k}"><div class="emo">${CF.hook.emo}</div><div class="big">${CF.hook.big}</div><div class="sub">${CF.hook.sub}</div></div>`; }
  const c = cards.find(c => t < c.e);
  if (c) { const k = Math.min(ease((t - c.s) / 0.35), 1 - ease((t - c.e + 0.3) / 0.3)); const L = [];
    for (let i = c.l[0]; i <= c.l[1]; i++) L.push(LN[i].text);
    const body = L.map(s => isAr(s) ? `<div class="ar">﴿${esc(s)}﴾</div>` : (/:\s*$/.test(s) && s.length < 70 ? `<div class="intro">${esc(s)}</div>` : `<div class="en">${esc(s)}</div>`)).join('');
    return `<div class="sc" id="box" style="opacity:${k}">${body}</div><div class="src" style="opacity:${k}"><span>📖 ${esc(c.src)}</span></div>`; }
  const k = Math.min(ease((t - ES) / 0.4), 1 - ease((t - T + 0.5) / 0.5));
  return `<div class="sc" style="opacity:${k}"><div class="emo">${CF.end.emo}</div><div class="big">${CF.end.big}</div><div class="sub" style="color:#f6c453">${CF.end.sub}</div></div>`;
}
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  const F = path.join(DIR, 'f'); fs.rmSync(F, { recursive: true, force: true }); fs.mkdirSync(F);
  const N = Math.round(T * 30); let last = '';
  for (let i = 0; i < N; i++) { const h = frame(i / 30), fn = path.join(F, String(i).padStart(5, '0') + '.png');
    if (h !== last) { await p.evaluate(h => { document.getElementById('v').innerHTML = h; const b = document.getElementById('box'); if (b) { let z = 1; while (b.scrollHeight > b.clientHeight + 2 && z > 0.5) { z -= 0.04; b.style.zoom = z; } } }, h); last = h; await p.screenshot({ path: fn, omitBackground: true }); }
    else fs.copyFileSync(path.join(F, String(i - 1).padStart(5, '0') + '.png'), fn); }
  const bg = [{ clip: cards[0].clip, off: cards[0].off, start: 0, end: H }, ...cards.map(c => ({ clip: c.clip, off: c.off, start: c.s < H ? H : c.s, end: c.e })), { clip: CF.end.clip, off: CF.end.off, start: ES, end: T }];
  fs.writeFileSync(path.join(DIR, 'timeline.json'), JSON.stringify({ T, H, a0, a1, ES, bg }, null, 1));
  console.log(path.basename(DIR), 'frames', N, 'T', T.toFixed(1)); await b.close();
})();
