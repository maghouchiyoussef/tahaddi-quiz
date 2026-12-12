// Thumbnail v2 1280x720 for the Musa long video. Background: Higgsfield AI image (gpt_image_2_6, job 9e1acdcd-1d84-4039-9d59-3871e5352274, owner approved 2 credits). No people, no faces. Text added here.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname, FD = path.resolve(D, '../../../www/fonts') + '/';
const b64 = (p, t) => `data:${t};base64,` + fs.readFileSync(p).toString('base64');
const html = `<style>
@font-face{font-family:P;font-weight:700;src:url(${b64(FD + 'ibm-plex-sans-arabic-latin-700-normal.woff2', 'font/woff2')})}
body{margin:0;width:1280px;height:720px;overflow:hidden;font-family:P,'Noto Color Emoji';background:url(${b64(path.join(D, 'thumb-hf/a.png'), 'image/png')}) center/cover}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,10,26,.75),rgba(4,10,26,0) 42%,rgba(4,10,26,0) 75%,rgba(4,10,26,.55))}
.t{position:absolute;left:0;right:0;top:26px;text-align:center}
h1{margin:0;font-size:150px;line-height:1;color:#f6c453;letter-spacing:6px;text-shadow:0 6px 24px #000,0 0 4px #000}
h2{margin:6px 0 0;font-size:60px;color:#fff;text-shadow:0 4px 16px #000,0 0 3px #000}
.p{position:absolute;left:34px;bottom:30px;background:#f6c453;color:#0b1e3a;font-size:42px;font-weight:700;padding:12px 30px;border-radius:22px;box-shadow:0 6px 20px #0008}
.logo{position:absolute;right:28px;bottom:24px;width:96px;height:96px;border-radius:50%;box-shadow:0 4px 16px #000a}
</style><div class="sh"></div>
<div class="t"><h1>MUSA</h1><h2>The Sea Split in Two</h2></div>
<div class="p">Story + 5 Questions 🧠</div>
<img class="logo" src="${b64(path.resolve(D, '../../branding/logo-800.png'), 'image/png')}">`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.resolve(D, '../../thumbnails/thumb-musa-EN-v2-1280x720.jpg'), type: 'jpeg', quality: 92 }); await b.close(); })();
