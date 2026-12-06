const { chromium } = require('playwright'); const fs = require('fs');
const FD=require('path').resolve(__dirname,'../../../www/fonts')+'/';
const f64=n=>'data:font/woff2;base64,'+fs.readFileSync(FD+n).toString('base64');
const icon='data:image/png;base64,'+fs.readFileSync(require('path').resolve(__dirname,'../../../android')+'/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png').toString('base64');
const Q0=[
 {e:'🐋',q:'ماذا ابتلع يونس عليه السلام؟',o:['ثعبان','حوت','موجة','كهف'],c:1,s:'سورة الصافات: 142'},
 {e:'🌧️',q:'أين استقرت سفينة نوح؟',o:['جبل أحد','جبل سيناء','جبل الجودي','جبل عرفات'],c:2,s:'سورة هود: 44'},
 {e:'🐦',q:'أي طائر أتى سليمان بخبر سبأ؟',o:['الهدهد','الغراب','النسر','الحمامة'],c:0,s:'سورة النمل: 20–22'},
 {e:'⭐',q:'كم كوكبًا رأى يوسف في منامه؟',o:['سبعة','تسعة','اثني عشر','أحد عشر'],c:3,s:'سورة يوسف: 4'},
 {e:'💧',q:'ماذا خرج حين ضرب أيوب الأرض برجله؟',o:['ذهب','عين ماء','شجرة','نار'],c:1,s:'سورة ص: 42'},
];
const Q=[
 {e:'🐋',q:'What swallowed Prophet Yunus (Jonah)?',o:['A snake','A big fish','A wave','A cave'],c:1,s:'Quran, As-Saffat 37:142'},
 {e:'🌧️',q:'Where did Noah’s ark come to rest?',o:['Mount Uhud','Mount Sinai','Mount Judi','Mount Arafat'],c:2,s:'Quran, Hud 11:44'},
 {e:'🐦',q:'Which bird brought Sulayman news of Sheba?',o:['The hoopoe','The crow','The eagle','The dove'],c:0,s:'Quran, An-Naml 27:20–22'},
 {e:'⭐',q:'How many stars did Yusuf see in his dream?',o:['Seven','Nine','Twelve','Eleven'],c:3,s:'Quran, Yusuf 12:4'},
 {e:'💧',q:'What came out when Ayyub struck the ground with his foot?',o:['Gold','A spring of water','A tree','Fire'],c:1,s:'Quran, Sad 38:42'},
];
const FPS=30, HOOK=2.2, QD=6.2, END=4.5, T=HOOK+Q.length*QD+END;  // question: 0-0.6 in, 0.6-3.6 timer, 3.6 reveal
const html=`<html dir="ltr"><head><style>
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-arabic-700-normal.woff2')});unicode-range:U+0600-06FF,U+FE70-FEFF}
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-latin-700-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
body{margin:0;width:1080px;height:1920px;overflow:hidden;font-family:P,sans-serif;font-weight:700;color:#fff;
 background:radial-gradient(circle at 50% 18%,#1d3f73 0,#0b1e3a 55%,#06122a)}
.sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:0 70px;box-sizing:border-box}
.stars{position:absolute;inset:0;background-image:radial-gradient(2px 2px at 120px 200px,#fff8,transparent),radial-gradient(2px 2px at 900px 320px,#fff6,transparent),radial-gradient(3px 3px at 300px 1500px,#fff5,transparent),radial-gradient(2px 2px at 800px 1700px,#fff7,transparent),radial-gradient(2px 2px at 540px 120px,#fff9,transparent),radial-gradient(2px 2px at 60px 900px,#fff6,transparent),radial-gradient(2px 2px at 1000px 1100px,#fff6,transparent)}
.brand{position:absolute;top:70px;left:0;right:0;text-align:center;font-size:38px;color:#f6c453;opacity:.9}
.num{margin-top:250px;font-size:44px;color:#f6c453}
.emo{font-size:170px;margin-top:30px;line-height:1.1}
.q{font-size:68px;line-height:1.35;text-align:center;margin-top:30px;min-height:200px}
.opts{width:100%;margin-top:40px}
.op{background:#ffffff14;border:4px solid #ffffff30;border-radius:34px;padding:30px 40px;margin-bottom:26px;font-size:58px;display:flex;align-items:center;gap:26px;transition:none}
.op b{display:inline-flex;width:78px;height:78px;border-radius:50%;background:#f6c453;color:#0b1e3a;align-items:center;justify-content:center;font-size:44px;flex:none}
.op.ok{background:#1f8a5b;border-color:#5ee0a0}.op.no{opacity:.3}
.timer{width:100%;height:22px;border-radius:11px;background:#ffffff22;margin-top:20px;overflow:hidden}
.timer i{display:block;height:100%;background:linear-gradient(90deg,#f6c453,#d99a1b);border-radius:11px}
.src{margin-top:24px;font-size:42px;color:#cfe3ff}
.hook{margin-top:520px;font-size:96px;line-height:1.3;text-align:center}
.hook span{color:#f6c453}
.end img{width:300px;height:300px;border-radius:70px;margin-top:380px;box-shadow:0 20px 60px #0008}
</style></head><body><div class="stars"></div><div class="brand">☪ Prophet Stories · Islamic Quiz</div><div id="v"></div></body></html>`;
const L=['A','B','C','D'];
function frame(t){
  if(t<HOOK){const k=Math.min(1,t/0.4);
    return `<div class="sc" style="opacity:${k};transform:scale(${0.9+0.1*k})"><div class="hook">5 questions about<br><span>the Prophets</span><br>How many can you get? 🤔</div></div>`;}
  const qi=Math.floor((t-HOOK)/QD);
  if(qi<Q.length){const lt=t-HOOK-qi*QD, q=Q[qi], k=Math.min(1,lt/0.35), rev=lt>=3.8;
    const tw=Math.max(0,Math.min(1,(lt-0.6)/3.2));
    return `<div class="sc" style="opacity:${k}"><div class="num">Question ${qi+1} / ${Q.length}</div><div class="emo">${q.e}</div><div class="q">${q.q}</div>
     <div class="opts">${q.o.map((o,i)=>`<div class="op ${rev?(i===q.c?'ok':'no'):''}" style="transform:translateX(${(1-Math.min(1,Math.max(0,(lt-0.15*i)/0.4)))*120}px);opacity:${Math.min(1,Math.max(0,(lt-0.15*i)/0.4))}"><b>${L[i]}</b>${o}${rev&&i===q.c?' ✅':''}</div>`).join('')}</div>
     ${rev?`<div class="src">📖 ${q.s}</div>`:`<div class="timer"><i style="width:${(1-tw)*100}%"></i></div>`}</div>`;}
  const lt=t-HOOK-Q.length*QD, k=Math.min(1,lt/0.4);
  return `<div class="sc end" style="opacity:${k}"><img src="${icon}"><div class="q" style="margin-top:50px">What’s your score?<br>Tell us in the comments 👇</div>
   <div style="font-size:58px;color:#f6c453;margin-top:30px">Prophet Stories app</div><div style="font-size:46px;margin-top:16px;color:#cfe3ff">Free on Google Play · link in description</div></div>`;
}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(html); await p.evaluate(()=>document.fonts.ready);
 fs.mkdirSync('fe',{recursive:true}); const N=Math.round(T*FPS); let last='';
 for(let i=0;i<N;i++){const h=frame(i/FPS);
   if(h!==last){await p.evaluate(h=>{document.getElementById('v').innerHTML=h},h); last=h;
     await p.screenshot({path:`fe/${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:88});}
   else fs.copyFileSync(`fe/${String(i-1).padStart(5,'0')}.jpg`,`fe/${String(i).padStart(5,'0')}.jpg`);}
 // audio cue times
 const cues=[]; for(let qi=0;qi<Q.length;qi++){const s=HOOK+qi*QD; for(let k=0;k<3;k++) cues.push(['tick',s+0.8+k*1.05]); cues.push(['ding',s+3.8]);}
 cues.push(['win',HOOK+Q.length*QD]);
 fs.writeFileSync('cues-en.json',JSON.stringify({T,cues})); console.log('frames',N,'T',T); await b.close();})();
