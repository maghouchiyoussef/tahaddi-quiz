// Thumbnail 1280x720 for the Yusuf long video. Background: frame of a Canva library clip (night sky, moon). No faces.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname, FD = path.resolve(D, '../../../www/fonts') + '/';
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const html = `<style>
@font-face{font-family:P;font-weight:700;src:url(${b64(FD + 'ibm-plex-sans-arabic-latin-700-normal.woff2', 'font/woff2')})}
body{margin:0;width:1280px;height:720px;overflow:hidden;font-family:P,'Noto Color Emoji';background:url(${b64(path.join(D, 'thumb-bg.jpg'), 'image/jpeg')}) center/cover}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,16,36,.25),rgba(6,16,36,.85) 55%)}
.ark{position:absolute;left:30px;top:0;width:520px;height:720px;font-family:'Noto Color Emoji';filter:drop-shadow(0 10px 20px #000c)}
.t{position:absolute;right:50px;top:110px;width:640px;text-align:center}
h1{margin:0;font-size:150px;line-height:1;color:#f6c453;text-shadow:0 6px 20px #000}
h2{margin:12px 0 0;font-size:62px;color:#fff;text-shadow:0 4px 14px #000}
.p{display:inline-block;margin-top:30px;background:#f6c453;color:#0b1e3a;font-size:44px;font-weight:700;padding:14px 34px;border-radius:24px}
.logo{position:absolute;right:28px;bottom:24px;width:96px;height:96px;border-radius:50%}
</style><div class="sh"></div><div class="ark"><span style="position:absolute;left:220px;top:110px;font-size:58px">⭐</span><span style="position:absolute;left:323px;top:140px;font-size:58px">⭐</span><span style="position:absolute;left:393px;top:221px;font-size:58px">⭐</span><span style="position:absolute;left:408px;top:327px;font-size:58px">⭐</span><span style="position:absolute;left:364px;top:424px;font-size:58px">⭐</span><span style="position:absolute;left:274px;top:482px;font-size:58px">⭐</span><span style="position:absolute;left:166px;top:482px;font-size:58px">⭐</span><span style="position:absolute;left:76px;top:424px;font-size:58px">⭐</span><span style="position:absolute;left:32px;top:327px;font-size:58px">⭐</span><span style="position:absolute;left:47px;top:221px;font-size:58px">⭐</span><span style="position:absolute;left:117px;top:140px;font-size:58px">⭐</span><span style="position:absolute;left:150px;top:280px;font-size:96px">☀️</span><span style="position:absolute;left:255px;top:280px;font-size:96px">🌙</span></div>
<div class="t"><h1>YUSUF</h1><h2>The Best of Stories</h2><div class="p">Story + 5 Questions 🧠</div></div>
<img class="logo" src="${b64(path.resolve(D, '../../branding/logo-800.png'), 'image/png')}">`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.resolve(D, '../../thumbnails/thumb-yusuf-EN-1280x720.jpg'), type: 'jpeg', quality: 92 }); await b.close(); })();
