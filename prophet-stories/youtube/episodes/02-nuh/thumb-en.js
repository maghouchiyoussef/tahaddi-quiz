// Thumbnail 1280x720 for the Nuh long video. Background: frame of a Canva library clip (storm sea). No faces.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname, FD = path.resolve(D, '../../../www/fonts') + '/';
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const html = `<style>
@font-face{font-family:P;font-weight:700;src:url(${b64(FD + 'ibm-plex-sans-arabic-latin-700-normal.woff2', 'font/woff2')})}
body{margin:0;width:1280px;height:720px;overflow:hidden;font-family:P,'Noto Color Emoji';background:url(${b64(path.join(D, 'thumb-bg.jpg'), 'image/jpeg')}) center/cover}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,16,36,.25),rgba(6,16,36,.85) 55%)}
.ark{position:absolute;left:20px;top:170px;filter:drop-shadow(0 20px 30px #000c)}
.t{position:absolute;right:50px;top:110px;width:640px;text-align:center}
h1{margin:0;font-size:150px;line-height:1;color:#f6c453;text-shadow:0 6px 20px #000}
h2{margin:12px 0 0;font-size:62px;color:#fff;text-shadow:0 4px 14px #000}
.p{display:inline-block;margin-top:30px;background:#f6c453;color:#0b1e3a;font-size:44px;font-weight:700;padding:14px 34px;border-radius:24px}
.logo{position:absolute;right:28px;bottom:24px;width:96px;height:96px;border-radius:50%}
</style><div class="sh"></div><svg class="ark" viewBox="0 0 520 360" width="560" height="388"><defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a43"/><stop offset="1" stop-color="#6b4423"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99257"/><stop offset="1" stop-color="#8a5a2e"/></linearGradient></defs>
<rect x="150" y="70" width="220" height="110" rx="6" fill="url(#h)" stroke="#4a2e15" stroke-width="6"/>
<path d="M135 78 L260 20 L385 78 Z" fill="#7a4b24" stroke="#4a2e15" stroke-width="6"/>
<rect x="190" y="105" width="34" height="34" fill="#2a1a0c"/><rect x="243" y="105" width="34" height="34" fill="#2a1a0c"/><rect x="296" y="105" width="34" height="34" fill="#2a1a0c"/>
<path d="M20 175 L500 175 L455 300 Q260 335 65 300 Z" fill="url(#w)" stroke="#4a2e15" stroke-width="7"/>
<g stroke="#4a2e15" stroke-width="4" opacity=".7"><path d="M34 210 H486"/><path d="M48 245 H472"/><path d="M60 280 H460"/></g>
<g fill="#3a230f"><circle cx="70" cy="192" r="5"/><circle cx="450" cy="192" r="5"/><circle cx="90" cy="262" r="5"/><circle cx="430" cy="262" r="5"/></g></svg>
<div class="t"><h1>NUH</h1><h2>and the Great Flood</h2><div class="p">Story + 5 Questions 🧠</div></div>
<img class="logo" src="${b64(path.resolve(D, '../../branding/logo-800.png'), 'image/png')}">`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.resolve(D, '../../thumbnails/thumb-nuh-EN-1280x720.jpg'), type: 'jpeg', quality: 92 }); await b.close(); })();
