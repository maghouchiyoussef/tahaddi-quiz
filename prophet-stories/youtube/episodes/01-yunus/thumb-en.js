const { chromium } = require('playwright'); const fs = require('fs');
const FD=require('path').resolve(__dirname,'../../../www/fonts')+'/';
const f64=n=>'data:font/woff2;base64,'+fs.readFileSync(FD+n).toString('base64');
const icon='data:image/png;base64,'+fs.readFileSync(require('path').resolve(__dirname,'../../../android')+'/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png').toString('base64');
const html=`<html dir="ltr"><head><style>
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-arabic-700-normal.woff2')});unicode-range:U+0600-06FF,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-latin-700-normal.woff2')});unicode-range:U+0000-00FF}
body{margin:0;width:1280px;height:720px;overflow:hidden;font-family:P,'Noto Color Emoji';font-weight:700;color:#fff;
 background:radial-gradient(ellipse at 28% 55%,#2a5a9a 0,#0b1e3a 55%,#06122a)}
.w{position:absolute;left:40px;top:120px;font-size:400px;line-height:1;font-family:'Noto Color Emoji';filter:drop-shadow(0 20px 40px #0009)}
.t{position:absolute;right:60px;top:110px;width:640px;text-align:center}
.a{font-size:120px;line-height:1.1;color:#f6c453;text-shadow:0 6px 0 #0006}
.b{font-size:62px;line-height:1.3;margin-top:20px;text-shadow:0 4px 0 #0006}
.c{display:inline-block;margin-top:30px;background:#f6c453;color:#0b1e3a;border-radius:24px;padding:10px 34px;font-size:48px}
.i{position:absolute;right:40px;bottom:30px;width:90px;height:90px;border-radius:22px}
</style></head><body><div class="w">🐋</div>
<div class="t"><div class="a" style="font-size:100px">YUNUS</div><div class="b">inside the huge fish</div><div class="c">Story + 3 Questions 🧠</div></div>
<img class="i" src="${icon}"></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 await p.setContent(html); await p.evaluate(()=>document.fonts.ready);
 await p.screenshot({path:'thumb-yunus-EN-1280x720.jpg',type:'jpeg',quality:92}); await b.close();})();
