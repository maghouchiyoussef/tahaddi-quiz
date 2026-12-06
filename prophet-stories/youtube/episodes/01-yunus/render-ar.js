// Yunus long video (Arabic) 1920x1080, 30fps. Original visuals (HTML/CSS + emoji), fonts IBM Plex Sans Arabic (OFL, from app).
const { chromium } = require('playwright'); const fs = require('fs');
const FD=require('path').resolve(__dirname,'../../../www/fonts')+'/';
const f64=n=>'data:font/woff2;base64,'+fs.readFileSync(FD+n).toString('base64');
const icon='data:image/png;base64,'+fs.readFileSync(require('path').resolve(__dirname,'../../../android')+'/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png').toString('base64');
const V0=1.0; // voice starts at 1.0s
// [start in voice, emoji, text, source]
const S=[
 [0,'📖','قصة نبي الله<br>يونس عليه السلام',''],
 [3.92,'👥','أرسل الله يونس عليه السلام إلى قومٍ كثيرين، يزيدون على مئة ألف، يدعوهم إلى عبادة الله وحده.','سورة الصافات: 147'],
 [13.52,'🚶','فلم يستجيبوا له، فذهب مغاضبًا، وظنّ أن الله لن يضيّق عليه.','سورة الأنبياء: 87'],
 [19.92,'⛵','فركب سفينةً مشحونةً بالناس والمتاع.','سورة الصافات: 140'],
 [23.52,'🌊','فاقترع أهل السفينة، فوقعت القرعة عليه، فأُلقي في البحر.','سورة الصافات: 141'],
 [29.2,'🐋','فالتقمه الحوت، وهو يلوم نفسه.','سورة الصافات: 142'],
 [32.48,'🌑','وفي ظلمات البحر، وظلمة الليل، وبطن الحوت، نادى ربّه:','سورة الأنبياء: 87'],
 [38.56,'🤲','«لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ»','سورة الأنبياء: 87'],
 [44.64,'✨','فاستجاب الله له، ونجّاه من الغمّ. وكذلك ينجّي المؤمنين.','سورة الأنبياء: 88'],
 [50.64,'📿','ولولا أنه كان من المسبّحين، لَلَبِث في بطن الحوت إلى يوم يُبعثون.','سورة الصافات: 143–144'],
 [56.72,'🌿','فألقاه الحوت على الشاطئ وهو سقيم، وأنبت الله عليه شجرةً من يقطين.','سورة الصافات: 145–146'],
 [63.12,'🤝','ورجع إلى قومه، فآمنوا جميعًا، فمتّعهم الله إلى حين.','سورة الصافات: 147–148'],
 [69.2,'💡','العبرة: مهما اشتدّ الكرب،<br>فالدعاء والتسبيح طريق النجاة.',''],
];
const STORY_END=V0+75.12+1.4;           // 77.52
const QI=STORY_END, QI_D=2.6;           // "test yourself" card
const Q=[
 {e:'🐋',q:'ماذا التقم يونس عليه السلام؟',o:['ثعبان','حوت','موجة','صخرة'],c:1,s:'سورة الصافات: 142'},
 {e:'🤲',q:'بماذا نادى يونس ربّه في بطن الحوت؟',o:['حسبي الله ونعم الوكيل','لا إله إلا أنت سبحانك إني كنت من الظالمين','ربّ اغفر لي ولوالديّ','ربّنا آتنا في الدنيا حسنة'],c:1,s:'سورة الأنبياء: 87'},
 {e:'🌿',q:'أيّ شجرة أنبتها الله عليه؟',o:['نخلة','زيتون','يقطين','تين'],c:2,s:'سورة الصافات: 146'},
];
const QS=QI+QI_D, QD=7.5, REV=4.6;      // timer 0.8..4.4, reveal 4.6
const ES=QS+Q.length*QD, ED=8;          // end card
const FPS=30, T=ES+ED;
const L=['أ','ب','ج','د'];
const html=`<html dir="rtl"><head><style>
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-arabic-700-normal.woff2')});unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}
@font-face{font-family:P;font-weight:700;src:url(${f64('ibm-plex-sans-arabic-latin-700-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
body{margin:0;width:1920px;height:1080px;overflow:hidden;font-family:P,'Noto Color Emoji',sans-serif;font-weight:700;color:#fff;
 background:radial-gradient(ellipse at 50% 30%,#1d3f73 0,#0b1e3a 55%,#06122a)}
#v{position:absolute;inset:0}
.stars{position:absolute;inset:0;background-image:radial-gradient(2px 2px at 160px 140px,#fff8,transparent),radial-gradient(2px 2px at 1700px 220px,#fff6,transparent),radial-gradient(3px 3px at 420px 900px,#fff5,transparent),radial-gradient(2px 2px at 1500px 860px,#fff7,transparent),radial-gradient(2px 2px at 960px 70px,#fff9,transparent),radial-gradient(2px 2px at 80px 600px,#fff6,transparent),radial-gradient(2px 2px at 1850px 560px,#fff6,transparent),radial-gradient(2px 2px at 700px 300px,#fff5,transparent)}
.brand{position:absolute;top:36px;right:56px;font-size:32px;color:#f6c453;opacity:.9;display:flex;align-items:center;gap:14px}
.brand img{width:56px;height:56px;border-radius:14px}
.sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 170px;box-sizing:border-box;text-align:center}
.emo{font-size:200px;line-height:1.1;font-family:'Noto Color Emoji'}
.tx{font-size:66px;line-height:1.6;margin-top:30px;max-width:1500px}
.dua{font-size:74px;color:#f6c453;line-height:1.8}
.src{position:absolute;bottom:60px;left:0;right:0;text-align:center;font-size:38px;color:#cfe3ff}
.src span{background:#ffffff14;border:2px solid #ffffff30;border-radius:40px;padding:10px 34px}
.title{font-size:104px;line-height:1.35;color:#f6c453}
.bar{position:absolute;bottom:0;right:0;height:8px;background:#f6c453}
.num{font-size:40px;color:#f6c453}
.q{font-size:64px;line-height:1.35;margin-top:10px}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:26px;width:1560px;margin-top:40px}
.op{background:#ffffff14;border:4px solid #ffffff30;border-radius:30px;padding:24px 30px;font-size:44px;display:flex;align-items:center;gap:22px;text-align:right;min-height:110px;box-sizing:border-box}
.op b{display:inline-flex;width:70px;height:70px;border-radius:50%;background:#f6c453;color:#0b1e3a;align-items:center;justify-content:center;font-size:40px;flex:none}
.op.ok{background:#1f8a5b;border-color:#5ee0a0}.op.no{opacity:.3}
.timer{width:1560px;height:20px;border-radius:10px;background:#ffffff22;margin-top:34px;overflow:hidden}
.timer i{display:block;height:100%;background:#f6c453;margin-right:0}
.end img{width:220px;height:220px;border-radius:50px;box-shadow:0 20px 60px #0008}
</style></head><body><div class="stars"></div><div id="v"></div>
<div class="brand"><img src="${icon}">قصص الأنبياء</div></body></html>`;
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
function frame(t){
  if(t<QI){ // story
    const tv=t-V0; let i=0; for(let k=0;k<S.length;k++) if(tv>=S[k][0]-0.15) i=k;
    if(t<V0) i=0;
    const st=(i===0?0:V0+S[i][0]-0.15), nx=i+1<S.length?V0+S[i+1][0]-0.15:QI;
    const lt=t-st, fin=ease(lt/0.45), fout=1-ease((t-(nx-0.35))/0.35);
    const k=Math.min(fin,fout), s=S[i];
    const fl=Math.sin(t*1.6)*10, sc=1+0.04*ease((t-st)/(nx-st));
    const prog=Math.min(1,t/QI);
    const body = i===0
      ? `<div class="emo" style="transform:translateY(${fl}px)">${s[1]}</div><div class="title">${s[2]}</div>`
      : i===7
      ? `<div class="emo" style="transform:translateY(${fl}px)">${s[1]}</div><div class="tx dua">${s[2]}</div>`
      : `<div class="emo" style="transform:translateY(${fl}px) scale(${sc})">${s[1]}</div><div class="tx">${s[2]}</div>`;
    return `<div class="sc" style="opacity:${k};transform:translateY(${(1-fin)*30}px)">${body}</div>
      ${s[3]?`<div class="src" style="opacity:${k}"><span>📖 ${s[3]}</span></div>`:''}<div class="bar" style="width:${prog*100}%"></div>`;
  }
  if(t<QS){const lt=t-QI,k=Math.min(ease(lt/0.4),1-ease((lt-QI_D+0.35)/0.35));
    return `<div class="sc" style="opacity:${k}"><div class="emo">🧠</div><div class="title">اختبر نفسك!</div><div class="tx" style="color:#cfe3ff">3 أسئلة عن قصة يونس عليه السلام</div></div>`;}
  const qi=Math.floor((t-QS)/QD);
  if(qi<Q.length){const lt=t-QS-qi*QD, q=Q[qi], k=Math.min(ease(lt/0.35),1-ease((lt-QD+0.3)/0.3)), rev=lt>=REV;
    const tw=Math.max(0,Math.min(1,(lt-0.8)/3.6));
    return `<div class="sc" style="opacity:${k}"><div class="num">السؤال ${qi+1} / ${Q.length}</div><div class="emo" style="font-size:130px">${q.e}</div><div class="q">${q.q}</div>
     <div class="opts">${q.o.map((o,j)=>{const a=ease((lt-0.12*j)/0.4);return `<div class="op ${rev?(j===q.c?'ok':'no'):''}" style="opacity:${a};transform:translateY(${(1-a)*40}px)"><b>${L[j]}</b>${o}${rev&&j===q.c?' ✅':''}</div>`}).join('')}</div>
     ${rev?`<div class="timer" style="background:none;height:auto;font-size:38px;color:#cfe3ff;margin-top:30px">📖 ${q.s}</div>`:`<div class="timer"><i style="width:${(1-tw)*100}%"></i></div>`}</div>`;}
  const lt=t-ES, k=Math.min(ease(lt/0.5),1-ease((lt-ED+0.6)/0.6));
  return `<div class="sc end" style="opacity:${k}"><img src="${icon}"><div class="title" style="font-size:76px;margin-top:40px">تطبيق «قصص الأنبياء» 📱</div>
   <div class="tx" style="font-size:50px;margin-top:10px">قصص وأسئلة من القرآن · مجاني على Google Play</div>
   <div class="tx" style="font-size:44px;color:#cfe3ff;margin-top:6px">الرابط في الوصف 👇 · كم إجابة صحيحة؟ اكتبها في التعليقات</div></div>`;
}
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
 await p.setContent(html); await p.evaluate(()=>document.fonts.ready);
 const only=process.argv[2]; // preview mode: comma list of seconds
 if(only){for(const s of only.split(',')){await p.evaluate(h=>{document.getElementById('v').innerHTML=h},frame(+s)); await p.screenshot({path:`prev-${s}.jpg`,type:'jpeg',quality:85});} await b.close(); return;}
 fs.rmSync('f',{recursive:true,force:true}); fs.mkdirSync('f'); const N=Math.round(T*FPS); let last='';
 for(let i=0;i<N;i++){const h=frame(i/FPS); const fn=`f/${String(i).padStart(5,'0')}.jpg`;
   if(h!==last){await p.evaluate(h=>{document.getElementById('v').innerHTML=h},h); last=h; await p.screenshot({path:fn,type:'jpeg',quality:88});}
   else fs.copyFileSync(`f/${String(i-1).padStart(5,'0')}.jpg`,fn);}
 const cues=[['whoosh',QI]]; for(let qi=0;qi<Q.length;qi++){const s=QS+qi*QD; for(let k=0;k<4;k++) cues.push(['tick',s+0.9+k*1.0]); cues.push(['ding',s+REV]);}
 cues.push(['win',ES]);
 fs.writeFileSync('cues.json',JSON.stringify({T,V0,QI,cues})); console.log('frames',N,'T',T); await b.close();})();
