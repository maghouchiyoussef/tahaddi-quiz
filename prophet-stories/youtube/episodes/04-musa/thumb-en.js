// Thumbnail 1280x720 for the Musa long video. Background: frame of a Canva library clip (storm sea). Sea-split drawing is original SVG. No faces.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname, FD = path.resolve(D, '../../../www/fonts') + '/';
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const html = `<style>
@font-face{font-family:P;font-weight:700;src:url(${b64(FD + 'ibm-plex-sans-arabic-latin-700-normal.woff2', 'font/woff2')})}
body{margin:0;width:1280px;height:720px;overflow:hidden;font-family:P,'Noto Color Emoji';background:url(${b64(path.join(D, 'thumb-bg.jpg'), 'image/jpeg')}) center/cover}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,16,36,.25),rgba(6,16,36,.85) 55%)}
.ark{position:absolute;left:10px;top:100px;filter:drop-shadow(0 20px 30px #000c)}
.t{position:absolute;right:50px;top:110px;width:640px;text-align:center}
h1{margin:0;font-size:150px;line-height:1;color:#f6c453;text-shadow:0 6px 20px #000}
h2{margin:12px 0 0;font-size:62px;color:#fff;text-shadow:0 4px 14px #000}
.p{display:inline-block;margin-top:30px;background:#f6c453;color:#0b1e3a;font-size:44px;font-weight:700;padding:14px 34px;border-radius:24px}
.logo{position:absolute;right:28px;bottom:24px;width:96px;height:96px;border-radius:50%}
</style><div class="sh"></div><svg class="ark" viewBox="0 0 560 600" width="560" height="600"><defs>
<linearGradient id="wa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d3d6e"/><stop offset="1" stop-color="#3aa0d8"/></linearGradient>
<linearGradient id="wb" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0d3d6e"/><stop offset="1" stop-color="#3aa0d8"/></linearGradient>
<linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9c47a"/><stop offset="1" stop-color="#b8893f"/></linearGradient></defs>
<path d="M245 150 L315 150 L420 600 L140 600 Z" fill="url(#sd)"/>
<path d="M0 120 Q120 60 230 110 L250 150 L150 600 L0 600 Z" fill="url(#wa)"/>
<path d="M560 120 Q440 60 330 110 L310 150 L410 600 L560 600 Z" fill="url(#wb)"/>
<path d="M10 115 Q60 80 110 100 Q160 70 228 108" fill="none" stroke="#e8f6ff" stroke-width="10" stroke-linecap="round"/>
<path d="M550 115 Q500 80 450 100 Q400 70 332 108" fill="none" stroke="#e8f6ff" stroke-width="10" stroke-linecap="round"/>
<rect x="276" y="300" width="8" height="150" rx="4" fill="#5a3a1a" transform="rotate(-8 280 375)"/></svg>
<div class="t"><h1>MUSA</h1><h2>The Sea Split in Two</h2><div class="p">Story + 5 Questions 🧠</div></div>
<img class="logo" src="${b64(path.resolve(D, '../../branding/logo-800.png'), 'image/png')}">`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.resolve(D, '../../thumbnails/thumb-musa-EN-1280x720.jpg'), type: 'jpeg', quality: 92 }); await b.close(); })();
