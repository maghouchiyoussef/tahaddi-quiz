const { chromium } = require('playwright'); const fs = require('fs');
const FD=require('path').resolve(__dirname,'../../../www/fonts')+'/';
const f64=n=>'data:font/woff2;base64,'+fs.readFileSync(FD+n).toString('base64');
const icon='data:image/png;base64,'+fs.readFileSync(require('path').resolve(__dirname,'../../../android')+'/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png').toString('base64');
const css=`@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-arabic-700-normal.woff2')});unicode-range:U+0600-06FF,U+FE70-FEFF}
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-latin-700-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
body{margin:0;overflow:hidden;font-family:P,sans-serif;font-weight:700;color:#fff;background:radial-gradient(circle at 50% 30%,#2a5aa0 0,#0b1e3a 60%,#06122a)}
.y{color:#f6c453}.bad{display:inline-block;background:#f6c453;color:#0b1e3a;border-radius:24px;padding:4px 30px}`;
const V=`<html dir="ltr"><style>${css}body{width:1080px;height:1920px;display:flex;flex-direction:column;align-items:center;text-align:center}</style><body>
<div style="margin-top:230px;font-size:120px"><span class="bad">5 Questions</span></div>
<div style="font-size:140px;line-height:1.15;margin-top:50px">about the<br><span class="y">Prophets</span></div>
<div style="font-size:230px;margin-top:40px;letter-spacing:20px">🐋🌊</div>
<div style="font-size:110px;margin-top:40px;line-height:1.25">Can you<br>answer? 🤔</div>
<img src="${icon}" style="width:200px;height:200px;border-radius:46px;margin-top:80px;box-shadow:0 16px 40px #0009"></body></html>`;
const H=`<html dir="ltr"><style>${css}body{width:1280px;height:720px;display:flex;align-items:center;justify-content:space-between;padding:0 70px;box-sizing:border-box}</style><body>
<div><div style="font-size:64px"><span class="bad">5 Questions</span></div>
<div style="font-size:104px;line-height:1.15;margin-top:24px">about the <span class="y">Prophets</span></div>
<div style="font-size:76px;margin-top:24px">Can you answer? 🤔</div></div>
<div style="display:flex;flex-direction:column;align-items:center;gap:20px"><div style="font-size:190px">🐋</div><img src="${icon}" style="width:150px;height:150px;border-radius:34px"></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [h,w,hh,n] of [[V,1080,1920,'thumb-short-EN-1080x1920.jpg'],[H,1280,720,'thumb-youtube-EN-1280x720.jpg']]){
 await p.setViewportSize({width:w,height:hh});await p.setContent(h);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);
 await p.screenshot({path:n,type:'jpeg',quality:92});}
await b.close();})();
