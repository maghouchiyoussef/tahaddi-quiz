// Prophet long video (generic, reads cards.json: name, title_sub) (English + Arabic verses), 1920x1080 30fps.
// Step 1 (this file): render transparent card overlays (PNG) for the story, and full frames for quiz + end card.
// Step 2: build.py composes cards over the background clips (Canva library, see sources.txt) and mixes audio.
// Fonts: IBM Plex Sans Arabic (OFL, from the app), Amiri Quran (OFL, Debian fonts-hosny-amiri) for Quran text.
// Usage: node render-en.js            -> cards/*.png + q/*.jpg + timeline.json
//        node render-en.js preview    -> prev-*.png of a few cards only
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname, FD = path.resolve(D, '../../../www/fonts') + '/';
const f64 = (p) => 'data:font/' + (p.endsWith('ttf') ? 'ttf' : 'woff2') + ';base64,' + fs.readFileSync(p).toString('base64');
const icon = 'data:image/png;base64,' + fs.readFileSync(path.resolve(D, '../../branding/logo-800.png')).toString('base64');
const C = JSON.parse(fs.readFileSync(path.join(D, 'cards.json'), 'utf8'));
// Parts: audio/lines1.json .. linesN.json (N = C.parts || 2), joined with a GAP; the last part holds the quiz intro and end lines.
const NPART = C.parts || 2;
const LP = Array.from({ length: NPART }, (_, k) => JSON.parse(fs.readFileSync(path.join(D, `audio/lines${k + 1}.json`), 'utf8')));
// ---- timeline (seconds) ----
const AUD = JSON.parse(fs.readFileSync(path.join(D, 'audio/durations.json'), 'utf8'));
const V0 = 0.8, GAP = 0.7; const POFF = [V0]; for (let k = 1; k < NPART; k++) POFF.push(POFF[k - 1] + AUD['p' + k] + GAP);
const lines = LP.flatMap((L, k) => L.map(l => ({ ...l, gs: POFF[k] + l.start, ge: POFF[k] + l.end })));
const PL = POFF[NPART - 1], LAST = LP[NPART - 1], NBEFORE = lines.length - LAST.length;
const qiL = LAST[C.quiz_intro_line - NBEFORE], nxL = LAST[C.quiz_intro_line - NBEFORE + 1];
const CUT = (qiL.end + nxL.start) / 2;                      // last part is cut here: before = story + quiz intro, after = end card lines
const P2 = PL;                                              // name kept for build.py (start of the last part)
const QI = lines[C.quiz_intro_line].gs - 0.15, QS = P2 + CUT + 0.4, QD = 7.5, REV = 4.6, NQ = C.quiz.length;
const QE = QS + NQ * QD, TAIL = QE + 0.3, ES = QE, T = TAIL + (AUD['p' + NPART] - CUT) + 2.5;
const cards = [];
C.chapters.forEach((ch, ci) => ch.cards.forEach((cd, k) => cards.push({ ...cd, chapter: ch.t, ci, first: k === 0 })));
cards.forEach((c, i) => { c.start = i === 0 ? 0 : lines[c.l[0]].gs - 0.15; });
cards.forEach((c, i) => { c.end = i + 1 < cards.length ? cards[i + 1].start : QI; });

const isAr = (s) => /[؀-ۿ]/.test(s);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const css = `
@font-face{font-family:P;font-weight:700;src:url(${f64(FD + 'ibm-plex-sans-arabic-latin-700-normal.woff2')})}
@font-face{font-family:P;font-weight:400;src:url(${f64(FD + 'ibm-plex-sans-arabic-latin-400-normal.woff2')})}
@font-face{font-family:Q;src:url(${f64('/usr/share/fonts/opentype/fonts-hosny-amiri/AmiriQuran.ttf')})}
html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:transparent}
body{font-family:P,'Noto Color Emoji',sans-serif;color:#fff}
.shade{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(6,16,36,.72) 0,rgba(6,16,36,.55) 55%,rgba(6,16,36,.35) 100%)}
.brand{position:absolute;top:34px;left:48px;display:flex;align-items:center;gap:14px;font-weight:700;font-size:30px;color:#f6c453}
.brand img{width:58px;height:58px;border-radius:50%}
.chap{position:absolute;top:40px;right:48px;font-size:28px;font-weight:700;color:#0b1e3a;background:#f6c453;border-radius:30px;padding:6px 24px}
.box{position:absolute;left:140px;right:140px;top:120px;bottom:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:22px}
.intro{font-size:40px;color:#cfe3ff;font-weight:400}
.ar{font-family:Q;direction:rtl;color:#f6c453;font-size:70px;line-height:1.75;text-shadow:0 3px 12px #000a}
.en{font-size:50px;font-weight:700;line-height:1.45;text-shadow:0 3px 12px #000c}
.big{font-size:84px;color:#f6c453;line-height:1.25}
.src{position:absolute;bottom:56px;left:0;right:0;text-align:center}
.src span{font-size:34px;background:rgba(11,30,58,.75);border:2px solid #f6c45380;border-radius:40px;padding:8px 30px;color:#fff}
.les{font-size:50px;text-align:left;line-height:1.5}
.les b{color:#f6c453}`;

function cardHTML(c) {
  const L = [];
  for (let i = c.l[0]; i <= c.l[1]; i++) L.push(lines[i].text);
  let body;
  if (c.title) body = `<div class="big">The Story of Prophet ${C.name}</div><div class="intro" style="font-size:46px">peace be upon him</div><div class="en" style="font-size:42px;color:#cfe3ff;font-weight:400">${C.title_sub}</div>`;
  else if (c.lessons) body = `<div class="big" style="font-size:70px">3 lessons from the story of ${C.name}</div><div class="les">${L.slice(1).map(s => { const m = s.match(/^(\w+)\.\s*(.*)$/); return `<div><b>${m[1]}.</b> ${esc(m[2])}</div>`; }).join('')}</div>`;
  else body = L.map(s => isAr(s) ? `<div class="ar">﴿${esc(s)}﴾</div>` : /:\s*$/.test(s) && s.length < 60 ? `<div class="intro">${esc(s)}</div>` : `<div class="en">${esc(s)}</div>`).join('');
  return `<html><head><style>${css}</style></head><body><div class="shade"></div>
   <div class="brand"><img src="${icon}">Quran Tales &amp; Quiz</div>${c.chapter ? `<div class="chap">${esc(c.chapter)}</div>` : ''}
   <div class="box" id="box">${body}</div>${c.src ? `<div class="src"><span>📖 ${esc(c.src)}</span></div>` : ''}
   <script>const b=document.getElementById('box');let k=1;while(b.scrollHeight>b.clientHeight+2&&k>0.5){k-=0.04;b.style.zoom=k;}</script></body></html>`;
}

// ---- quiz + end card (full frames, own background) ----
const LT = ['A', 'B', 'C', 'D'];
const qcss = css + `
body{background:radial-gradient(ellipse at 50% 30%,#1d3f73 0,#0b1e3a 55%,#06122a)}
.sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 170px}
.emo{font-size:130px;font-family:'Noto Color Emoji'}.num{font-size:40px;color:#f6c453;font-weight:700}
.q{font-size:62px;font-weight:700;line-height:1.3;margin-top:8px}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:24px;width:1580px;margin-top:36px}
.op{background:#ffffff14;border:4px solid #ffffff30;border-radius:30px;padding:20px 28px;font-size:40px;font-weight:700;display:flex;align-items:center;gap:20px;text-align:left;min-height:108px;box-sizing:border-box}
.op b{display:inline-flex;width:66px;height:66px;border-radius:50%;background:#f6c453;color:#0b1e3a;align-items:center;justify-content:center;font-size:38px;flex:none}
.op.ok{background:#1f8a5b;border-color:#5ee0a0}.op.no{opacity:.3}
.timer{width:1580px;height:20px;border-radius:10px;background:#ffffff22;margin-top:32px;overflow:hidden}.timer i{display:block;height:100%;background:#f6c453}
.title{font-size:96px;color:#f6c453;font-weight:700}`;
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
function qframe(t) {
  if (t < QS) { const lt = t - QI, k = Math.min(ease(lt / 0.4), 1 - ease((t - QS + 0.35) / 0.35));
    return `<div class="sc" style="opacity:${k}"><div class="emo">🧠</div><div class="title">Test yourself!</div><div class="q" style="color:#cfe3ff;font-weight:400">5 questions about the story of ${C.name}</div></div>`; }
  const qi = Math.floor((t - QS) / QD);
  if (qi < NQ) { const lt = t - QS - qi * QD, q = C.quiz[qi], k = Math.min(ease(lt / 0.35), 1 - ease((lt - QD + 0.3) / 0.3)), rev = lt >= REV, tw = Math.max(0, Math.min(1, (lt - 0.8) / 3.6));
    return `<div class="sc" style="opacity:${k}"><div class="num">Question ${qi + 1} / ${NQ}</div><div class="emo">${q.e}</div><div class="q">${esc(q.q)}</div>
     <div class="opts">${q.o.map((o, j) => { const a = ease((lt - 0.12 * j) / 0.4); return `<div class="op ${rev ? (j === q.c ? 'ok' : 'no') : ''}" style="opacity:${a};transform:translateY(${(1 - a) * 40}px)"><b>${LT[j]}</b>${esc(o)}${rev && j === q.c ? ' ✅' : ''}</div>`; }).join('')}</div>
     ${rev ? `<div style="font-size:38px;color:#cfe3ff;margin-top:30px">📖 ${q.s}</div>` : `<div class="timer"><i style="width:${(1 - tw) * 100}%"></i></div>`}</div>`; }
  const lt = t - ES, k = Math.min(ease(lt / 0.5), 1 - ease((lt - (T - ES) + 0.8) / 0.8));
  return `<div class="sc" style="opacity:${k}"><img src="${icon}" style="width:240px;height:240px;border-radius:50%"><div class="title" style="font-size:72px;margin-top:36px">“Prophet Stories” app 📱</div>
   <div class="q" style="font-size:48px;font-weight:400">Stories and quizzes from the Quran · Free on Google Play</div>
   <div class="q" style="font-size:42px;font-weight:400;color:#cfe3ff">Link in the description 👇 · How many did you get right? Tell us in the comments</div></div>`;
}

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const preview = process.argv[2] === 'preview';
  fs.mkdirSync(path.join(D, 'cards'), { recursive: true });
  const list = preview ? (process.env.PREV ? process.env.PREV.split(",").map(Number) : [1, 3, 5, 9, 20, 30, 32]).filter(i => i < cards.length) : cards.map((_, i) => i);
  for (const i of list) {
    await p.setContent(cardHTML(cards[i])); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(50);
    await p.screenshot({ path: path.join(D, preview ? `prev-${i}.png` : `cards/${String(i).padStart(3, '0')}.png`), omitBackground: true });
  }
  if (preview) { await b.close(); return; }
  // quiz + end frames
  await p.setContent(`<html><head><style>${qcss}</style></head><body><div class="brand"><img src="${icon}">Quran Tales &amp; Quiz</div><div id="v"></div></body></html>`);
  await p.evaluate(() => document.fonts.ready);
  const QDIR = path.join(D, 'q'); fs.rmSync(QDIR, { recursive: true, force: true }); fs.mkdirSync(QDIR);
  const N = Math.round((T - QI) * 30); let last = '';
  for (let i = 0; i < N; i++) { const h = qframe(QI + i / 30), fn = path.join(QDIR, String(i).padStart(5, '0') + '.jpg');
    if (h !== last) { await p.evaluate(h => { document.getElementById('v').innerHTML = h; }, h); last = h; await p.screenshot({ path: fn, type: 'jpeg', quality: 88 }); }
    else fs.copyFileSync(path.join(QDIR, String(i - 1).padStart(5, '0') + '.jpg'), fn); }
  const cues = [['whoosh', QI]]; for (let qi = 0; qi < NQ; qi++) { const s = QS + qi * QD; for (let k = 0; k < 4; k++) cues.push(['tick', s + 0.9 + k * 1.0]); cues.push(['ding', s + REV]); }
  cues.push(['win', ES]);
  fs.writeFileSync(path.join(D, 'timeline.json'), JSON.stringify({ V0, P2, CUT, POFF, NPART, QI, QS, QE, TAIL, T, cards: cards.map((c, i) => ({ i, clip: c.clip, off: c.off, start: c.start, end: c.end, chapter: c.chapter, first: c.first })), cues }, null, 1));
  console.log('cards', cards.length, 'quiz frames', N, 'T', T.toFixed(2)); await b.close();
})();
