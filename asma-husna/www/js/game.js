(function(){
'use strict';
const $ = (s) => document.querySelector(s);
const N = window.Native;
const KEY = 'ah_save_v1';

// ---------- save ----------
let S = { stars:{}, hints:3, lang:null, streak:0, best:0, lastDaily:null, seen:[] };
try{ const r = localStorage.getItem(KEY); if(r) S = Object.assign(S, JSON.parse(r)); }catch(e){}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

// ---------- languages ----------
const LANGS = ['en','ar','fr','id','tr'];
const LANG_NAMES = { en:'English', ar:'العربية', fr:'Français', id:'Bahasa Indonesia', tr:'Türkçe' };
const MCOL = { en:2, fr:3, id:4, tr:5, ar:6 }; // column of the meaning in NAMES
if(!S.lang || !LANGS.includes(S.lang)){
  const nav = (navigator.language||'en').toLowerCase().slice(0,2);
  S.lang = LANGS.includes(nav) ? nav : (nav === 'ms' ? 'id' : 'en');
}
// [en, ar, fr, id, tr]
const T = {
  title:['99 Names of Allah','أسماء الله الحسنى','Les 99 Noms d\'Allah','Asmaul Husna','Esmaül Hüsna'],
  sub:['Learn the Beautiful Names, then test yourself','تعلّم الأسماء الحسنى ثم اختبر نفسك','Apprends les beaux noms, puis teste-toi','Pelajari nama-nama terindah, lalu uji dirimu','Güzel isimleri öğren, sonra kendini sına'],
  play:['Play','العب','Jouer','Main','Oyna'], levels:['Levels','المراحل','Niveaux','Level','Bölümler'],
  learn:['📖 Learn','📖 تعلّم','📖 Apprendre','📖 Belajar','📖 Öğren'], allNames:['All Names','كل الأسماء','Tous les noms','Semua Nama','Tüm İsimler'],
  level:['Level','المرحلة','Niveau','Level','Bölüm'], names:['names','أسماء','noms','nama','isim'],
  learnFirst:['Learn these names','تعلّم هذه الأسماء','Apprends ces noms','Pelajari nama-nama ini','Bu isimleri öğren'],
  next:['Next','التالي','Suivant','Lanjut','İleri'], start:['Start the quiz','ابدأ الاختبار','Commencer le quiz','Mulai kuis','Teste başla'],
  qMean:['What does this name mean?','ما معنى هذا الاسم؟','Que signifie ce nom ?','Apa arti nama ini?','Bu ismin anlamı nedir?'],
  qName:['Which name means…','أيّ اسم معناه…','Quel nom signifie…','Nama manakah yang berarti…','Hangi isim şu anlama gelir…'],
  match:['Match each name with its meaning','صِل كل اسم بمعناه','Relie chaque nom à son sens','Pasangkan nama dengan artinya','Her ismi anlamıyla eşleştir'],
  hint:['50/50','50/50','50/50','50/50','50/50'], hintAd:['+2 hints (ad)','+2 تلميح (إعلان)','+2 indices (pub)','+2 petunjuk (iklan)','+2 ipucu (reklam)'],
  win:['Well done!','أحسنت!','Bravo !','Hebat!','Aferin!'], lose:['Try again','حاول مجددًا','Réessaie','Coba lagi','Tekrar dene'],
  loseTxt:['You ran out of hearts. Review the names and try again.','نفدت قلوبك. راجع الأسماء وحاول مجددًا.','Tu n\'as plus de cœurs. Révise les noms et réessaie.','Hatimu habis. Ulangi nama-namanya lalu coba lagi.','Kalplerin bitti. İsimleri tekrar et ve yeniden dene.'],
  cont:['Continue with 1 heart (ad)','تابع بقلب واحد (إعلان)','Continuer avec 1 cœur (pub)','Lanjut dengan 1 hati (iklan)','1 kalple devam et (reklam)'],
  again:['Retry','أعد المحاولة','Rejouer','Ulangi','Tekrar'], review:['Review names','راجع الأسماء','Réviser les noms','Ulangi nama','İsimleri tekrar et'],
  nextLv:['Next level','المرحلة التالية','Niveau suivant','Level berikutnya','Sonraki bölüm'],
  score:['Mistakes','الأخطاء','Erreurs','Kesalahan','Hatalar'],
  settings:['Settings','الإعدادات','Paramètres','Pengaturan','Ayarlar'], privacy:['Privacy options','خيارات الخصوصية','Options de confidentialité','Opsi privasi','Gizlilik seçenekleri'], close:['Close','إغلاق','Fermer','Tutup','Kapat'],
  noAd:['No ad available now','لا يوجد إعلان الآن','Aucune pub disponible','Iklan belum tersedia','Şu an reklam yok'],
  locked:['Finish the previous level first','أكمل المرحلة السابقة أولًا','Termine d\'abord le niveau précédent','Selesaikan dulu level sebelumnya','Önce önceki bölümü bitir'],
  quit:['Leave this round?','هل تريد الخروج؟','Quitter cette partie ?','Keluar dari ronde ini?','Bu turdan çıkılsın mı?'], yes:['Leave','خروج','Quitter','Keluar','Çık'], no:['Stay','البقاء','Rester','Tetap','Kal'],
  lang:['Language','اللغة','Langue','Bahasa','Dil'],
  allDone:['You completed all 99 names! May Allah reward you.','أتممت الأسماء الـ99! جزاك الله خيرًا.','Tu as terminé les 99 noms ! Qu\'Allah te récompense.','Kamu telah menyelesaikan 99 nama! Semoga Allah membalasmu.','99 ismi tamamladın! Allah razı olsun.'],
  daily:['📅 Today','📅 اليوم','📅 Aujourd\'hui','📅 Hari ini','📅 Bugün'],
  dailyT:['Name of the Day','اسم اليوم','Nom du jour','Nama Hari Ini','Günün İsmi'],
  dailyGo:['Daily quiz (5 questions)','اختبار اليوم (5 أسئلة)','Quiz du jour (5 questions)','Kuis harian (5 soal)','Günlük test (5 soru)'],
  dailyDone:['Done today ✓ Come back tomorrow!','أُنجز اليوم ✓ عد غدًا!','Fait aujourd\'hui ✓ Reviens demain !','Selesai hari ini ✓ Kembali besok!','Bugün tamamlandı ✓ Yarın gel!'],
  dailyLose:['Not this time! You can try again.','ليس هذه المرة! يمكنك المحاولة مجددًا.','Pas cette fois ! Tu peux réessayer.','Belum berhasil! Kamu bisa coba lagi.','Bu sefer olmadı! Tekrar deneyebilirsin.'],
  streak:['Day streak','أيام متتالية','Jours d\'affilée','Hari berturut-turut','Gün serisi'], best:['Best','الأفضل','Record','Terbaik','En iyi'],
  reward:['Reward','المكافأة','Récompense','Hadiah','Ödül'], hintsWord:['hints','تلميحات','indices','petunjuk','ipucu'],
  home:['Home','الرئيسية','Accueil','Beranda','Ana sayfa'], share:['Share','مشاركة','Partager','Bagikan','Paylaş'],
  shareDaily:['Today\'s Name of Allah: {ar} ({tl}) — {mn} 🌙 I scored {s}/5 in the daily quiz!','اسم اليوم من أسماء الله الحسنى: {ar} — {mn} 🌙 حصلت على {s}/5 في اختبار اليوم!','Le nom d\'Allah du jour : {ar} ({tl}) — {mn} 🌙 J\'ai eu {s}/5 au quiz du jour !','Asmaul Husna hari ini: {ar} ({tl}) — {mn} 🌙 Skorku {s}/5 di kuis harian!','Günün Esmaül Hüsnası: {ar} ({tl}) — {mn} 🌙 Günlük testte {s}/5 yaptım!'],
  shareName:['{ar} ({tl}) — {mn} 🌙','{ar} — {mn} 🌙','{ar} ({tl}) — {mn} 🌙','{ar} ({tl}) — {mn} 🌙','{ar} ({tl}) — {mn} 🌙'],
  shareLv:['I learned names {a}–{b} of the 99 Names of Allah with {st}⭐ 🌙','تعلّمت الأسماء {a}–{b} من أسماء الله الحسنى بـ {st}⭐ 🌙','J\'ai appris les noms {a} à {b} des 99 Noms d\'Allah avec {st}⭐ 🌙','Aku sudah belajar nama {a}–{b} dari Asmaul Husna dengan {st}⭐ 🌙','Esmaül Hüsna\'nın {a}–{b}. isimlerini {st}⭐ ile öğrendim 🌙'],
  copied:['Copied! Paste it to your friends','تم النسخ! الصقه لأصدقائك','Copié ! Colle-le à tes amis','Tersalin! Tempel ke temanmu','Kopyalandı! Arkadaşlarına yapıştır'],
  ramadan:['🌙 Ramadan Kareem! The daily quiz gives double hints','🌙 رمضان كريم! اختبار اليوم يعطي تلميحات مضاعفة','🌙 Ramadan Moubarak ! Le quiz du jour donne deux fois plus d\'indices','🌙 Ramadan Kareem! Kuis harian memberi petunjuk ganda','🌙 Hayırlı Ramazanlar! Günlük test iki kat ipucu verir'],
  seen:['seen','شوهد','vus','dilihat','görüldü'],
};
const L = () => Math.max(0, LANGS.indexOf(S.lang));
const t = (k) => (T[k] || [k])[L()] || (T[k] || [k])[0];
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const mean = (i) => NAMES[i][MCOL[S.lang]];
const showTl = () => S.lang !== 'ar';
function applyLang(){
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');
}

// ---------- utils ----------
const shuffle = (a) => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800); }
function buzz(kind){ try{ if(!N || !N.isNative) return; if(kind==='ok') N.Haptics.impact({style:N.ImpactStyle.Light}); else N.Haptics.notification({type:N.NotificationType.Error}); }catch(e){} }
let cur = 'home';
function show(id){
  document.querySelectorAll('.scr').forEach(s => s.classList.remove('show'));
  $('#'+id).classList.add('show'); cur = id;
  try{ if(id === 'game' || id === 'matchS') Ads.hideBanner(); else Ads.showBanner(); }catch(e){}
}
function modal(html){ const m = $('#modal'); m.innerHTML = '<div class="mb">'+html+'</div>'; m.classList.add('show'); }
function closeModal(){ const m = $('#modal'); m.classList.remove('show'); m.innerHTML = ''; }
function dayKey(d){ d = d || new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function yesterdayKey(){ const d = new Date(); d.setDate(d.getDate()-1); return dayKey(d); }
function seeded(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
function isRamadan(){ try{ return parseInt(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).format(new Date()),10) === 9; }catch(e){ return false; } }
const dailyDoneToday = () => S.lastDaily === dayKey();
const liveStreak = () => (S.lastDaily === dayKey() || S.lastDaily === yesterdayKey()) ? S.streak : 0;
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.devfoxmy.asmaulhusna';
async function shareText(text){
  const full = text + '\n' + PLAY_URL;
  try{ if(N && N.isNative && N.Share){ await N.Share.share({ text: full, dialogTitle: t('share') }); return; } }catch(e){ if(e && /cancel/i.test(String(e.message||e))) return; }
  try{ if(navigator.share){ await navigator.share({ text: full }); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(full); toast(t('copied')); }catch(e){}
}
function markSeen(i){ if(!S.seen.includes(i)){ S.seen.push(i); save(); } }

// close-meaning groups -> never used together as options
const closeOf = {};
CLOSE.forEach(g => g.forEach(a => g.forEach(b => { if(a !== b){ (closeOf[a-1] = closeOf[a-1] || new Set()).add(b-1); } })));
function distractors(i, pool, n){
  const bad = closeOf[i] || new Set();
  let c = shuffle(pool.filter(k => k !== i && !bad.has(k)));
  if(c.length < n) c = c.concat(shuffle([...Array(99).keys()].filter(k => k !== i && !bad.has(k) && !c.includes(k))));
  return c.slice(0, n);
}

// ---------- levels ----------
const LV = []; for(let a = 0; a < 99; a += 10) LV.push([...Array(Math.min(10, 99 - a)).keys()].map(k => a + k));
const unlocked = (i) => i === 0 || (S.stars[i-1] || 0) >= 1;
const totalStars = () => Object.values(S.stars).reduce((a,b) => a+b, 0);
const starsHTML = (n) => '★'.repeat(n) + '<i>' + '★'.repeat(3-n) + '</i>';

// ---------- name card ----------
function cardHTML(i){
  return `<div class="no">${i+1} / 99</div><div class="ar">${NAMES[i][0]}</div>`
    + (showTl() ? `<div class="tl">${NAMES[i][1]}</div><div class="mn">${mean(i)}</div>` : `<div class="mn" style="font-size:23px">${NAMES[i][6]}</div>`)
    + (showTl() ? '' : '');
}

// ---------- home ----------
function renderHome(){
  applyLang();
  $('#hTitle').textContent = t('title');
  $('#hSub').textContent = t('sub');
  $('#hPlay').textContent = t('play');
  $('#hLearn').textContent = t('learn');
  $('#hDaily').innerHTML = t('daily') + (dailyDoneToday() ? ' ✓' : '');
  $('#hStreak').textContent = '🔥 ' + liveStreak();
  $('#hStars').textContent = '⭐ ' + totalStars() + '/' + (LV.length*3);
  $('#hLang').textContent = '🌐 ' + LANG_NAMES[S.lang];
  const rb = $('#hRamadan'); rb.textContent = t('ramadan'); rb.style.display = isRamadan() ? '' : 'none';
}
$('#hPlay').onclick = () => { renderLevels(); show('levels'); };
$('#hLearn').onclick = () => { renderGrid(); show('learn'); };
$('#hLang').onclick = () => openLangs();
$('#hSet').onclick = openSettings;
function openLangs(back){
  modal(`<h2>🌐 ${t('lang')}</h2><div class="langs">${LANGS.map(l => `<button class="btn alt sm${l === S.lang ? ' on' : ''}" data-l="${l}">${LANG_NAMES[l]}</button>`).join('')}</div>`);
  document.querySelectorAll('.langs .btn').forEach(b => b.onclick = () => { S.lang = b.dataset.l; save(); renderHome(); closeModal(); if(back) back(); });
}
function openSettings(){
  modal(`<h2>${t('settings')}</h2>
    <button class="btn alt" id="mLang">🌐 ${LANG_NAMES[S.lang]}</button>
    ${Ads.privacyRequired ? `<button class="btn alt sm" id="mPriv">🔒 ${t('privacy')}</button>` : ''}
    <button class="btn" id="mClose">${t('close')}</button>`);
  $('#mLang').onclick = () => openLangs(openSettings);
  const p = $('#mPriv'); if(p) p.onclick = () => Ads.showPrivacyOptions();
  $('#mClose').onclick = closeModal;
}

// ---------- levels screen ----------
function renderLevels(){
  $('#lTitle').textContent = t('levels');
  $('#lStars').textContent = '⭐ ' + totalStars() + '/' + (LV.length*3);
  const box = $('#lvList'); box.innerHTML = '';
  let nextFound = false;
  LV.forEach((names, i) => {
    const ok = unlocked(i), st = S.stars[i] || 0;
    const b = document.createElement('button');
    b.className = 'lv' + (ok ? '' : ' lock');
    if(ok && !st && !nextFound){ b.classList.add('next'); nextFound = true; }
    b.innerHTML = `<div class="n">${ok ? i+1 : '🔒'}</div><div class="ar">${NAMES[names[0]][0]}</div><div class="r">${names[0]+1}–${names[names.length-1]+1}</div><div class="st">${starsHTML(st)}</div>`;
    b.onclick = () => { if(!ok){ toast(t('locked')); return; } openLevel(i); };
    box.appendChild(b);
  });
  const nx = box.querySelector('.next'); if(nx) setTimeout(() => nx.scrollIntoView({block:'center'}), 50);
}
$('#lBack').onclick = () => { renderHome(); show('home'); };

// ---------- learn grid + card viewer ----------
function renderGrid(){
  $('#gTitle').textContent = t('allNames');
  $('#gCount').textContent = '👁 ' + S.seen.length + '/99';
  const g = $('#grid'); g.innerHTML = '';
  NAMES.forEach((n, i) => {
    const b = document.createElement('button');
    b.className = 'gc' + (S.seen.includes(i) ? ' seen' : '');
    b.innerHTML = `<small>${i+1}</small><span class="ar">${n[0]}</span><small>${showTl() ? n[1] : ''}</small>`;
    b.onclick = () => openCard(i);
    g.appendChild(b);
  });
}
$('#gBackL').onclick = () => { renderHome(); show('home'); };
let ci = 0;
function openCard(i){ ci = i; renderCard(); show('card'); }
function renderCard(){
  markSeen(ci);
  $('#cCard').innerHTML = cardHTML(ci) + `<button class="btn alt sm" id="cShare">📤 ${t('share')}</button>`;
  $('#cPos').textContent = (ci+1) + ' / 99';
  $('#cShare').onclick = () => shareText(fill(t('shareName'), { ar: NAMES[ci][0], tl: NAMES[ci][1], mn: mean(ci) }));
}
$('#cPrev').onclick = () => { ci = (ci + 98) % 99; renderCard(); };
$('#cNext').onclick = () => { ci = (ci + 1) % 99; renderCard(); };
$('#cBack').onclick = () => { renderGrid(); show('learn'); };

// ---------- level: intro cards ----------
let li = 0, page = 0, mode = 'level';
function openLevel(i){ li = i; page = 0; mode = 'level'; renderIntro(); show('intro'); }
function renderIntro(){
  const names = LV[li], i = names[page];
  markSeen(i);
  $('#iCard').innerHTML = `<div class="sub">${t('learnFirst')}</div>` + cardHTML(i);
  $('#iCnt').textContent = (page+1) + '/' + names.length;
  $('#iDots').innerHTML = names.map((_, k) => '<b class="' + (k <= page ? 'on' : '') + '"></b>').join('');
  $('#iNext').textContent = page === names.length-1 ? t('start') : t('next');
}
$('#iNext').onclick = () => {
  if(mode === 'daily'){ startDailyQuiz(); return; }
  if(page < LV[li].length-1){ page++; renderIntro(); } else startQuiz();
};
$('#iBack').onclick = () => { if(mode === 'daily'){ renderHome(); show('home'); } else { renderLevels(); show('levels'); } };

// ---------- quiz ----------
let qs = [], qi = 0, hearts = 3, wrong = 0, correct = 0, locked = false, usedHint = false;
function makeQ(i, type, pool){
  const opts = shuffle([i].concat(distractors(i, pool, 3)));
  return { i, type, opts, c: opts.indexOf(i) };
}
function startQuiz(){
  const names = LV[li];
  qs = shuffle(names).map((i, k) => makeQ(i, k % 2 ? 'name' : 'mean', names));
  qi = 0; hearts = 3; wrong = 0; correct = 0;
  renderQ(); show('game');
}
const heartsStr = () => '❤️'.repeat(hearts) + '🖤'.repeat(Math.max(0, 3-hearts));
function renderQ(){
  locked = false; usedHint = false;
  const q = qs[qi];
  $('#qBar').style.width = (qi / qs.length * (mode === 'daily' ? 100 : 60)) + '%';
  $('#qHearts').textContent = heartsStr();
  if(q.type === 'mean') $('#qQ').innerHTML = `<div class="lab">${t('qMean')}</div><div class="ar">${NAMES[q.i][0]}</div>` + (showTl() ? `<div class="lab">${NAMES[q.i][1]}</div>` : '');
  else $('#qQ').innerHTML = `<div class="lab">${t('qName')}</div><div class="big">${mean(q.i)}</div>`;
  const box = $('#qOpts'); box.innerHTML = '';
  q.opts.forEach((o, k) => {
    const b = document.createElement('button');
    b.className = 'opt' + (q.type === 'name' ? ' arO' : '');
    b.textContent = q.type === 'name' ? NAMES[o][0] : mean(o);
    b.onclick = () => answer(k, b);
    box.appendChild(b);
  });
  updateHintBtn();
}
function updateHintBtn(){ $('#qHint').textContent = S.hints > 0 ? ('💡 ' + t('hint') + ' (' + S.hints + ')') : ('🎬 ' + t('hintAd')); }
$('#qHint').onclick = async () => {
  if(locked) return;
  if(S.hints <= 0){
    if(Ads.isNative && !Ads.rewardedAvailable()){ toast(t('noAd')); return; }
    const ok = Ads.isNative ? await Ads.showRewarded() : true;
    if(ok){ S.hints += 2; save(); updateHintBtn(); }
    return;
  }
  if(usedHint) return;
  usedHint = true; S.hints--; save(); updateHintBtn();
  const q = qs[qi], btns = $('#qOpts').children;
  shuffle([0,1,2,3].filter(k => k !== q.c)).slice(0, 2).forEach(k => btns[k].classList.add('off'));
};
function answer(k, btn){
  if(locked) return; locked = true;
  const q = qs[qi], btns = $('#qOpts').children;
  if(k === q.c){ btn.classList.add('ok'); correct++; buzz('ok'); }
  else { btn.classList.add('bad'); btns[q.c].classList.add('ok'); wrong++; hearts--; buzz('bad'); $('#qHearts').textContent = heartsStr(); }
  setTimeout(() => {
    if(hearts <= 0) return failed();
    qi++;
    if(qi >= qs.length) return mode === 'daily' ? finishedDaily() : startMatch();
    renderQ();
  }, 1100);
}
function askQuit(){
  modal(`<h2>${t('quit')}</h2><div class="row"><button class="btn alt" id="mNo">${t('no')}</button><button class="btn ink" id="mYes">${t('yes')}</button></div>`);
  $('#mNo').onclick = closeModal;
  $('#mYes').onclick = () => { closeModal(); if(mode === 'daily'){ renderHome(); show('home'); } else { renderLevels(); show('levels'); } };
}
$('#qBack').onclick = askQuit;
$('#mBackX').onclick = askQuit;

function failed(){
  const canAd = Ads.isNative && Ads.rewardedAvailable();
  if(mode === 'daily'){ renderHome(); show('home'); } else { page = 0; renderIntro(); show('intro'); }
  modal(`<h2>💔 ${t('lose')}</h2><p>${mode === 'daily' ? t('dailyLose') : t('loseTxt')}</p>
    ${canAd ? `<button class="btn alt" id="mCont">🎬 ${t('cont')}</button>` : ''}
    <button class="btn" id="mRetry">${t('again')}</button>
    <button class="btn ink sm" id="mRev">${mode === 'daily' ? t('home') : t('review')}</button>`);
  const c = $('#mCont');
  if(c) c.onclick = async () => {
    const ok = await Ads.showRewarded();
    if(!ok){ toast(t('noAd')); return; }
    closeModal(); hearts = 1; qi++;
    if(qi >= qs.length){ if(mode === 'daily') finishedDaily(); else startMatch(); }
    else { show('game'); renderQ(); }
  };
  $('#mRetry').onclick = () => { closeModal(); if(mode === 'daily') startDailyQuiz(); else startQuiz(); };
  $('#mRev').onclick = closeModal;
  afterRound();
}

// ---------- match (pairs) ----------
let boards = [], bi = 0, sel = null, left = 0;
function startMatch(){
  const names = shuffle(LV[li]);
  boards = []; for(let a = 0; a < names.length; a += 5) boards.push(names.slice(a, a+5));
  bi = 0; renderBoard(); show('matchS');
}
function renderBoard(){
  sel = null;
  const b = boards[bi]; left = b.length;
  $('#mLab').textContent = t('match');
  $('#mHearts').textContent = heartsStr();
  $('#mBar').style.width = (60 + bi / boards.length * 40) + '%';
  const L1 = $('#mLeft'), R = $('#mRight'); L1.innerHTML = ''; R.innerHTML = '';
  shuffle(b).forEach(i => { const e = document.createElement('button'); e.className = 'mt ar'; e.textContent = NAMES[i][0]; e.dataset.i = i; e.dataset.s = 'n'; e.onclick = () => pick(e); L1.appendChild(e); });
  shuffle(b).forEach(i => { const e = document.createElement('button'); e.className = 'mt'; e.textContent = mean(i); e.dataset.i = i; e.dataset.s = 'm'; e.onclick = () => pick(e); R.appendChild(e); });
}
function pick(e){
  if(!sel){ sel = e; e.classList.add('sel'); return; }
  if(sel === e){ e.classList.remove('sel'); sel = null; return; }
  if(sel.dataset.s === e.dataset.s){ sel.classList.remove('sel'); sel = e; e.classList.add('sel'); return; }
  const a = sel; sel = null; a.classList.remove('sel');
  if(a.dataset.i === e.dataset.i){
    a.classList.add('done'); e.classList.add('done'); buzz('ok'); left--;
    if(left === 0) setTimeout(() => { bi++; if(bi >= boards.length) finishedLevel(); else renderBoard(); }, 450);
  } else {
    wrong++; buzz('bad');
    [a, e].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 400); });
  }
}

function finishedLevel(){
  const stars = wrong === 0 ? 3 : wrong <= 2 ? 2 : 1;
  if(stars > (S.stars[li] || 0)){ S.stars[li] = stars; save(); }
  renderLevels(); show('levels');
  const last = li >= LV.length - 1, names = LV[li];
  modal(`<h2>🎉 ${t('win')}</h2><div class="stars">${starsHTML(stars)}</div>
    <p>${t('score')}: ${wrong}</p>
    ${last ? `<p>${t('allDone')}</p>` : ''}
    ${!last ? `<button class="btn alt" id="mNext">${t('nextLv')}</button>` : ''}
    <div class="row"><button class="btn ink sm" id="mRe">${t('again')}</button><button class="btn ink sm" id="mShare">📤 ${t('share')}</button></div>`);
  if(!last) $('#mNext').onclick = () => { closeModal(); openLevel(li + 1); };
  $('#mRe').onclick = () => { closeModal(); startQuiz(); };
  $('#mShare').onclick = () => shareText(fill(t('shareLv'), { a: names[0]+1, b: names[names.length-1]+1, st: stars }));
  afterRound();
}

// ---------- daily ----------
function dailyRnd(){ const d = new Date(); return seeded(d.getFullYear()*10000 + (d.getMonth()+1)*100 + d.getDate()); }
function dailyName(){ return Math.floor(dailyRnd()() * 99); }
$('#hDaily').onclick = () => {
  const i = dailyName();
  mode = 'daily'; markSeen(i);
  $('#iCard').innerHTML = `<div class="sub">${t('dailyT')}</div>` + cardHTML(i);
  $('#iCnt').textContent = '🔥 ' + liveStreak(); $('#iDots').innerHTML = '';
  $('#iNext').textContent = dailyDoneToday() ? t('home') : t('dailyGo');
  show('intro');
};
function startDailyQuiz(){
  if(dailyDoneToday()){ toast(t('dailyDone')); renderHome(); show('home'); return; }
  mode = 'daily';
  const rnd = dailyRnd(); rnd();
  const today = dailyName();
  // names from the levels the player has opened (at least the first level) + the name of the day
  let maxLv = 0; while(maxLv < LV.length-1 && unlocked(maxLv+1)) maxLv++;
  const pool = []; for(let k = 0; k <= maxLv; k++) pool.push(...LV[k]);
  if(!pool.includes(today)) pool.push(today);
  const pick = [today];
  while(pick.length < 5){ const q = pool[Math.floor(rnd() * pool.length)]; if(!pick.includes(q)) pick.push(q); }
  qs = pick.map((i, k) => makeQ(i, k % 2 ? 'name' : 'mean', pool));
  qi = 0; hearts = 3; wrong = 0; correct = 0;
  renderQ(); show('game');
}
function finishedDaily(){
  const first = !dailyDoneToday();
  let gain = 0;
  if(first){
    S.streak = (S.lastDaily === yesterdayKey()) ? (S.streak || 0) + 1 : 1;
    S.best = Math.max(S.best || 0, S.streak);
    S.lastDaily = dayKey();
    gain = isRamadan() ? 2 : 1; S.hints += gain; save();
  }
  renderHome(); show('home');
  const i = dailyName();
  modal(`<h2>🎉 ${t('win')}</h2><p>${correct}/${qs.length}</p>
    <div class="streak">🔥 ${S.streak}<small>${t('streak')} · ${t('best')}: ${S.best}</small></div>
    ${gain ? `<p>🎁 ${t('reward')}: +${gain} 💡 ${t('hintsWord')}</p>` : ''}
    <button class="btn alt" id="mShare">📤 ${t('share')}</button>
    <button class="btn ink sm" id="mHome">${t('home')}</button>`);
  $('#mShare').onclick = () => shareText(fill(t('shareDaily'), { ar: NAMES[i][0], tl: NAMES[i][1], mn: mean(i), s: correct }));
  $('#mHome').onclick = closeModal;
  afterRound(true);
}

// Interstitial only at natural breaks, never in the first level.
async function afterRound(daily){ if(daily || li >= 1){ try{ await Ads.maybeInterstitial(); }catch(e){} } }

// ---------- back button ----------
try{
  if(N && N.isNative){
    N.App.addListener('backButton', () => {
      if($('#modal').classList.contains('show')){ closeModal(); return; }
      const back = { game:'#qBack', matchS:'#mBackX', intro:'#iBack', card:'#cBack', learn:'#gBackL', levels:'#lBack' }[cur];
      if(back) $(back).click(); else N.App.exitApp();
    });
    N.App.addListener('resume', () => { if(cur === 'home') renderHome(); });
  }
}catch(e){}

// ---------- boot ----------
renderHome(); show('home');
Ads.init().finally(() => { if(cur !== 'game' && cur !== 'matchS') Ads.showBanner(); try{ N && N.isNative && N.SplashScreen.hide(); }catch(e){} });
})();
