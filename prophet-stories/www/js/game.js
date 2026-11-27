(function(){
'use strict';
const $ = (s) => document.querySelector(s);
const N = window.Native;
const KEY = 'ps_save_v1';

// ---------- save ----------
let S = { stars:{}, hints:3, lang:null, streak:0, best:0, lastDaily:null };
try{ const r = localStorage.getItem(KEY); if(r) S = Object.assign(S, JSON.parse(r)); }catch(e){}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
// ---------- languages ----------
const LANGS = ['en','ar','fr','id','tr'];
const LANG_NAMES = { en:'English', ar:'العربية', fr:'Français', id:'Bahasa Indonesia', tr:'Türkçe' };
if(!S.lang || !LANGS.includes(S.lang)){
  const nav = (navigator.language||'en').toLowerCase().slice(0,2);
  S.lang = LANGS.includes(nav) ? nav : (nav === 'ms' ? 'id' : 'en');
}
// Put translations (lang-*.js) into the content arrays: [en, ar, fr, id, tr]. Missing text falls back to English.
(function mergeTR(){
  const TRS = window.TR || {};
  CH.forEach(c => {
    LANGS.forEach((lg, i) => {
      if(i < 2) return;
      const tr = (TRS[lg] || {})[c.id] || null;
      c.name[i] = (tr && tr.n) || c.name[0];
      c.story.forEach((p, k) => { p[i] = (tr && tr.s && tr.s[k]) || p[0]; });
      c.qs.forEach((q, k) => {
        const tq = tr && tr.q && tr.q[k];
        q.q[i] = (tq && tq[0]) || q.q[0];
        q.o.forEach((o, j) => { o[i] = (tq && tq[j+1]) || o[0]; });
      });
    });
  });
})();

// ---------- text ----------
const T = {
  title:['Prophet Stories Quiz','قصص الأنبياء: اختبار'],
  sub:['Read the story, then test yourself','اقرأ القصة ثم اختبر نفسك'],
  play:['Play','العب'], chapters:['Stories','القصص'],
  next:['Next','التالي'], start:['Start Quiz','ابدأ الاختبار'],
  hint:['50/50','50/50'], hintAd:['+2 hints (ad)','+2 تلميح (إعلان)'],
  win:['Well done!','أحسنت!'], lose:['Try again','حاول مجددًا'],
  loseTxt:['You ran out of hearts. Read the story again and retry.','نفدت قلوبك. أعد قراءة القصة وحاول مرة أخرى.'],
  cont:['Continue with 1 heart (ad)','تابع بقلب واحد (إعلان)'],
  again:['Retry','أعد المحاولة'], readAgain:['Read story','اقرأ القصة'], nextCh:['Next story','القصة التالية'], map:['Stories','القصص'],
  score:['Correct answers','الإجابات الصحيحة'],
  settings:['Settings','الإعدادات'], privacy:['Privacy options','خيارات الخصوصية'], close:['Close','إغلاق'],
  noAd:['No ad available now','لا يوجد إعلان الآن'], noHint:['No hints left','لا توجد تلميحات'],
  locked:['Finish the previous story first','أكمل القصة السابقة أولًا'],
  quit:['Leave this quiz?','هل تريد الخروج من الاختبار؟'], yes:['Leave','خروج'], no:['Stay','البقاء'],
  q:['Question','السؤال'], of:['of','من'], lang:['Language','اللغة'],
  pbuh:[' – peace be upon him',' عليه السلام'], pbuhM:[' ﷺ',' ﷺ'],
  allDone:['You finished all the stories!','أنهيت كل القصص!'], hintsLeft:['hints','تلميحات'],
  daily:['Daily Challenge','تحدي اليوم'], dailyDone:['Done today ✓','أُنجز اليوم ✓'],
  dailySub:['5 questions from all the stories','5 أسئلة من كل القصص'],
  dailyAgain:['Come back tomorrow for a new challenge!','عد غدًا لتحدٍّ جديد!'],
  streak:['Day streak','أيام متتالية'], best:['Best','الأفضل'],
  reward:['Reward','المكافأة'], hintsWord:['hints','تلميحات'],
  dailyLose:['Not this time! You can try again.','ليس هذه المرة! يمكنك المحاولة مجددًا.'],
  home:['Home','الرئيسية'], share:['Share','مشاركة'],
  shareTxt:['I scored {s}/{n} in today\'s Prophet Stories challenge 🌙 Can you beat me?','حصلت على {s}/{n} في تحدي اليوم من قصص الأنبياء 🌙 هل تستطيع التفوق علي؟'],
  shareStory:['I finished the story of {p} with {st}⭐ in Prophet Stories Quiz 🌙','أنهيت قصة {p} بـ {st}⭐ في تطبيق قصص الأنبياء 🌙'],
  copied:['Copied! Paste it to your friends','تم النسخ! الصقه لأصدقائك'],
  ramadan:['🌙 Ramadan Kareem! Daily challenge gives double hints','🌙 رمضان كريم! تحدي اليوم يعطي تلميحات مضاعفة'],
  streakLost:['Your streak restarted. Keep going!','بدأت سلسلتك من جديد. واصل!'],
};
// Extra UI languages: [fr, id, tr] appended after [en, ar].
const T3 = {
  title:['Quiz des histoires des prophètes','Kuis Kisah Para Nabi','Peygamber Kıssaları Bilgi Yarışması'],
  sub:['Lis l\'histoire, puis teste-toi','Baca kisahnya, lalu uji dirimu','Kıssayı oku, sonra kendini sına'],
  play:['Jouer','Main','Oyna'], chapters:['Histoires','Kisah','Kıssalar'],
  next:['Suivant','Lanjut','İleri'], start:['Commencer le quiz','Mulai kuis','Teste başla'],
  hint:['50/50','50/50','50/50'], hintAd:['+2 indices (pub)','+2 petunjuk (iklan)','+2 ipucu (reklam)'],
  win:['Bravo !','Hebat!','Aferin!'], lose:['Réessaie','Coba lagi','Tekrar dene'],
  loseTxt:['Tu n\'as plus de cœurs. Relis l\'histoire et réessaie.','Hatimu habis. Baca lagi kisahnya lalu coba lagi.','Kalplerin bitti. Kıssayı tekrar oku ve yeniden dene.'],
  cont:['Continuer avec 1 cœur (pub)','Lanjut dengan 1 hati (iklan)','1 kalple devam et (reklam)'],
  again:['Rejouer','Ulangi','Tekrar'], readAgain:['Lire l\'histoire','Baca kisah','Kıssayı oku'], nextCh:['Histoire suivante','Kisah berikutnya','Sonraki kıssa'], map:['Histoires','Kisah','Kıssalar'],
  score:['Bonnes réponses','Jawaban benar','Doğru cevaplar'],
  settings:['Paramètres','Pengaturan','Ayarlar'], privacy:['Options de confidentialité','Opsi privasi','Gizlilik seçenekleri'], close:['Fermer','Tutup','Kapat'],
  noAd:['Aucune pub disponible','Iklan belum tersedia','Şu an reklam yok'], noHint:['Plus d\'indices','Petunjuk habis','İpucu kalmadı'],
  locked:['Termine d\'abord l\'histoire précédente','Selesaikan dulu kisah sebelumnya','Önce önceki kıssayı bitir'],
  quit:['Quitter ce quiz ?','Keluar dari kuis ini?','Testten çıkılsın mı?'], yes:['Quitter','Keluar','Çık'], no:['Rester','Tetap','Kal'],
  q:['Question','Soal','Soru'], of:['sur','dari','/'], lang:['Langue','Bahasa','Dil'],
  pbuh:[' (paix sur lui)',' a.s.',' (a.s.)'], pbuhM:[' ﷺ',' ﷺ',' (s.a.v.)'],
  allDone:['Tu as terminé toutes les histoires !','Kamu telah menyelesaikan semua kisah!','Bütün kıssaları bitirdin!'], hintsLeft:['indices','petunjuk','ipucu'],
  daily:['Défi du jour','Tantangan Harian','Günün Meydan Okuması'], dailyDone:['Fait aujourd\'hui ✓','Selesai hari ini ✓','Bugün tamamlandı ✓'],
  dailySub:['5 questions sur toutes les histoires','5 soal dari semua kisah','Tüm kıssalardan 5 soru'],
  dailyAgain:['Reviens demain pour un nouveau défi !','Kembali besok untuk tantangan baru!','Yeni bir meydan okuma için yarın gel!'],
  streak:['Jours d\'affilée','Hari berturut-turut','Gün serisi'], best:['Record','Terbaik','En iyi'],
  reward:['Récompense','Hadiah','Ödül'], hintsWord:['indices','petunjuk','ipucu'],
  dailyLose:['Pas cette fois ! Tu peux réessayer.','Belum berhasil! Kamu bisa coba lagi.','Bu sefer olmadı! Tekrar deneyebilirsin.'],
  home:['Accueil','Beranda','Ana sayfa'], share:['Partager','Bagikan','Paylaş'],
  shareTxt:['J\'ai eu {s}/{n} au défi du jour des histoires des prophètes 🌙 Tu peux faire mieux ?','Aku dapat {s}/{n} di tantangan harian Kisah Para Nabi 🌙 Bisa kalahkan aku?','Peygamber Kıssaları günlük testinde {s}/{n} yaptım 🌙 Beni geçebilir misin?'],
  shareStory:['J\'ai terminé l\'histoire de {p} avec {st}⭐ dans le quiz des histoires des prophètes 🌙','Aku menyelesaikan kisah {p} dengan {st}⭐ di Kuis Kisah Para Nabi 🌙','Peygamber Kıssaları\'nda {p} kıssasını {st}⭐ ile bitirdim 🌙'],
  copied:['Copié ! Colle-le à tes amis','Tersalin! Tempel ke temanmu','Kopyalandı! Arkadaşlarına yapıştır'],
  ramadan:['🌙 Ramadan Moubarak ! Le défi du jour donne deux fois plus d\'indices','🌙 Ramadan Kareem! Tantangan harian memberi petunjuk ganda','🌙 Hayırlı Ramazanlar! Günlük test iki kat ipucu verir'],
  streakLost:['Ta série a recommencé. Continue !','Rangkaianmu dimulai lagi. Terus semangat!','Serin yeniden başladı. Devam et!'],
};
Object.keys(T).forEach(k => { const x = T3[k] || [T[k][0], T[k][0], T[k][0]]; T[k] = [T[k][0], T[k][1], x[0], x[1], x[2]]; });
const L = () => Math.max(0, LANGS.indexOf(S.lang));
const t = (k) => (T[k] || [k])[L()] || (T[k] || [k])[0];
function applyLang(){
  document.documentElement.lang = S.lang === 'id' ? 'id' : S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');
}

// ---------- utils ----------
const shuffle = (a) => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800); }
function buzz(kind){ try{ if(!N || !N.isNative) return; if(kind==='ok') N.Haptics.impact({style:N.ImpactStyle.Light}); else if(kind==='bad') N.Haptics.notification({type:N.NotificationType.Error}); }catch(e){} }
function show(id){
  document.querySelectorAll('.scr').forEach(s => s.classList.remove('show'));
  $('#'+id).classList.add('show');
  cur = id;
  try{ if(id === 'game') Ads.hideBanner(); else Ads.showBanner(); }catch(e){}
}
let cur = 'home';
function dayKey(d){ d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
function yesterdayKey(){ const d = new Date(); d.setDate(d.getDate()-1); return dayKey(d); }
function seeded(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
function isRamadan(){
  try{ const m = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {month:'numeric'}).format(new Date()); return parseInt(m, 10) === 9; }catch(e){ return false; }
}
function dailyDoneToday(){ return S.lastDaily === dayKey(); }
// streak is shown as 0 if the player missed a day
function liveStreak(){ return (S.lastDaily === dayKey() || S.lastDaily === yesterdayKey()) ? S.streak : 0; }
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.devfoxmy.prophetstories';
async function shareText(text){
  const full = text + '\n' + PLAY_URL;
  try{ if(N && N.isNative && N.Share){ await N.Share.share({ text: full, dialogTitle: t('share') }); return; } }catch(e){ if(e && /cancel/i.test(String(e.message||e))) return; }
  try{ if(navigator.share){ await navigator.share({ text: full }); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(full); toast(t('copied')); }catch(e){}
}
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
function totalStars(){ return Object.values(S.stars).reduce((a,b)=>a+b,0); }
function chName(c){ return c.name[L()] + (c.id === 'muhammad' ? t('pbuhM') : t('pbuh')); }
function unlocked(i){ return i === 0 || (S.stars[CH[i-1].id] || 0) >= 1; }
function starsHTML(n){ return '★'.repeat(n) + '<i>' + '★'.repeat(3-n) + '</i>'; }
function setColors(c){ document.documentElement.style.setProperty('--c1', c.c1); document.documentElement.style.setProperty('--c2', c.c2); }

// ---------- home ----------
function renderHome(){
  applyLang();
  $('#hTitle').textContent = t('title');
  $('#hSub').textContent = t('sub');
  $('#hPlay').textContent = t('play');
  $('#hStars').textContent = '⭐ ' + totalStars() + ' / ' + (CH.length*3);
  $('#hLang').textContent = '🌐 ' + LANG_NAMES[S.lang];
  const done = dailyDoneToday();
  $('#hDaily').innerHTML = '📅 ' + t('daily') + (done ? ' <small>✓</small>' : '');
  $('#hDaily').classList.toggle('done', done);
  const st = liveStreak();
  $('#hStreak').textContent = '🔥 ' + st;
  $('#hStreak').title = t('streak');
  const rb = $('#hRamadan'); rb.textContent = t('ramadan'); rb.style.display = isRamadan() ? '' : 'none';
}
$('#hPlay').onclick = () => { renderMap(); show('map'); };
function openLangs(back){
  modal(`<h2>🌐 ${t('lang')}</h2><div class="langs">${LANGS.map(l => `<button class="btn alt sm${l === S.lang ? ' on' : ''}" data-l="${l}">${LANG_NAMES[l]}</button>`).join('')}</div>`);
  document.querySelectorAll('.langs .btn').forEach(b => b.onclick = () => { S.lang = b.dataset.l; save(); renderHome(); closeModal(); if(back) back(); });
}
$('#hLang').onclick = () => openLangs();
$('#hSet').onclick = openSettings;
$('#hDaily').onclick = () => {
  if(dailyDoneToday()){
    modal(`<h2>📅 ${t('daily')}</h2><p>${t('dailyDone')}</p><div class="streak">🔥 ${liveStreak()}<small>${t('streak')}</small></div><p>${t('dailyAgain')}</p><button class="btn" id="mClose">${t('close')}</button>`);
    $('#mClose').onclick = closeModal; return;
  }
  startDaily();
};

function openSettings(){
  modal(`<h2>${t('settings')}</h2>
    <button class="btn alt" id="mLang">🌐 ${LANG_NAMES[S.lang]}</button>
    ${Ads.privacyRequired ? `<button class="btn alt sm" id="mPriv">🔒 ${t('privacy')}</button>` : ''}
    <button class="btn" id="mClose">${t('close')}</button>`);
  $('#mLang').onclick = () => openLangs(openSettings);
  const p = $('#mPriv'); if(p) p.onclick = () => Ads.showPrivacyOptions();
  $('#mClose').onclick = closeModal;
}
function modal(html){ const m = $('#modal'); m.innerHTML = '<div class="mb">'+html+'</div>'; m.classList.add('show'); }
function closeModal(){ const m = $('#modal'); m.classList.remove('show'); m.innerHTML = ''; }

// ---------- map ----------
function renderMap(){
  $('#mTitle').textContent = t('chapters');
  $('#mStars').textContent = '⭐ ' + totalStars() + '/' + (CH.length*3);
  const p = $('#path'); p.innerHTML = '';
  let nextFound = false;
  CH.forEach((c, i) => {
    const ok = unlocked(i), st = S.stars[c.id] || 0;
    const b = document.createElement('button');
    b.className = 'node' + (ok ? '' : ' lock');
    if(ok && !st && !nextFound){ b.classList.add('next'); nextFound = true; }
    b.style.setProperty('--c1', c.c1); b.style.setProperty('--c2', c.c2);
    b.innerHTML = `<div class="ic">${ok ? c.icon : '🔒'}</div><div><div class="nm">${i+1}. ${c.name[L()]}</div><div class="st">${starsHTML(st)}</div></div>`;
    b.onclick = () => { if(!ok){ toast(t('locked')); return; } openChapter(i); };
    p.appendChild(b);
  });
  const nx = p.querySelector('.next'); if(nx) setTimeout(() => nx.scrollIntoView({block:'center'}), 50);
}
$('#mBack').onclick = () => { renderHome(); show('home'); };

// ---------- story ----------
let ci = 0, page = 0;
function openChapter(i){ ci = i; page = 0; setColors(CH[i]); renderStory(); show('story'); }
function renderStory(){
  const c = CH[ci];
  $('#sIcon').textContent = c.icon;
  $('#sName').textContent = chName(c);
  $('#sTxt').textContent = c.story[page][L()];
  $('#sCnt').textContent = (page+1) + '/' + c.story.length;
  $('#sDots').innerHTML = c.story.map((_, k) => '<b class="' + (k <= page ? 'on' : '') + '"></b>').join('');
  $('#sNext').textContent = page === c.story.length-1 ? t('start') : t('next');
}
$('#sNext').onclick = () => {
  if(page < CH[ci].story.length-1){ page++; renderStory(); } else startQuiz();
};
$('#sBack').onclick = () => { renderMap(); show('map'); };

// ---------- quiz ----------
let qs = [], qi = 0, hearts = 3, wrong = 0, correct = 0, locked = false, usedHint = false, mode = 'story';
const mixQ = (q) => { const idx = shuffle([0,1,2,3]); return { q:q.q, o: idx.map(k => q.o[k]), c: idx.indexOf(q.c) }; };
function startQuiz(){
  mode = 'story';
  qs = shuffle(CH[ci].qs).map(mixQ);
  qi = 0; hearts = 3; wrong = 0; correct = 0;
  setColors(CH[ci]);
  renderQ(); show('game');
}
// Same 5 questions for everyone on the same day, taken from all stories.
function startDaily(){
  mode = 'daily';
  const d = new Date(), rnd = seeded(d.getFullYear()*10000 + (d.getMonth()+1)*100 + d.getDate());
  const all = []; CH.forEach(c => c.qs.forEach(q => all.push(q)));
  const pick = [];
  while(pick.length < 5){ const q = all[Math.floor(rnd()*all.length)]; if(!pick.includes(q)) pick.push(q); }
  qs = pick.map(mixQ);
  qi = 0; hearts = 3; wrong = 0; correct = 0;
  setColors({ c1:'#b7791f', c2:'#7b4a06' });
  renderQ(); show('game');
}
function exitQuiz(){ if(mode === 'daily'){ renderHome(); show('home'); } else { renderMap(); show('map'); } }
function heartsStr(){ return '❤️'.repeat(hearts) + '🖤'.repeat(Math.max(0, 3-hearts)); }
function renderQ(){
  locked = false; usedHint = false;
  const q = qs[qi];
  $('#gBar').style.width = (qi / qs.length * 100) + '%';
  $('#gHearts').textContent = heartsStr();
  $('#gQ').textContent = q.q[L()];
  const box = $('#gOpts'); box.innerHTML = '';
  q.o.forEach((o, k) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.textContent = o[L()];
    b.onclick = () => answer(k, b);
    box.appendChild(b);
  });
  updateHintBtn();
}
function updateHintBtn(){
  const b = $('#gHint');
  b.textContent = S.hints > 0 ? ('💡 ' + t('hint') + ' (' + S.hints + ')') : ('🎬 ' + t('hintAd'));
}
$('#gHint').onclick = async () => {
  if(locked) return;
  if(S.hints <= 0){
    if(Ads.isNative && !Ads.rewardedAvailable()){ toast(t('noAd')); return; }
    const ok = Ads.isNative ? await Ads.showRewarded() : true;
    if(ok){ S.hints += 2; save(); updateHintBtn(); }
    return;
  }
  if(usedHint) return;
  usedHint = true; S.hints--; save(); updateHintBtn();
  const q = qs[qi];
  const wrongs = shuffle([0,1,2,3].filter(k => k !== q.c)).slice(0, 2);
  const btns = $('#gOpts').children;
  wrongs.forEach(k => btns[k].classList.add('off'));
};
function answer(k, btn){
  if(locked) return; locked = true;
  const q = qs[qi]; const btns = $('#gOpts').children;
  if(k === q.c){ btn.classList.add('ok'); correct++; buzz('ok'); }
  else { btn.classList.add('bad'); btns[q.c].classList.add('ok'); wrong++; hearts--; buzz('bad'); $('#gHearts').textContent = heartsStr(); }
  setTimeout(() => {
    if(hearts <= 0){ return failed(); }
    qi++;
    if(qi >= qs.length) return finished();
    renderQ();
  }, 1100);
}
$('#gBack').onclick = () => {
  modal(`<h2>${t('quit')}</h2><div class="row"><button class="btn grn" id="mNo">${t('no')}</button><button class="btn alt" id="mYes">${t('yes')}</button></div>`);
  $('#mNo').onclick = closeModal;
  $('#mYes').onclick = () => { closeModal(); exitQuiz(); };
};

async function failed(){
  const canAd = Ads.isNative && Ads.rewardedAvailable();
  if(mode === 'daily') return failedDaily(canAd);
  show('story'); // leaves quiz screen (banner returns)
  renderStory();
  modal(`<h2>💔 ${t('lose')}</h2><p>${t('loseTxt')}</p>
    ${canAd ? `<button class="btn grn" id="mCont">🎬 ${t('cont')}</button>` : ''}
    <button class="btn" id="mRetry">${t('again')}</button>
    <button class="btn alt sm" id="mRead">${t('readAgain')}</button>`);
  const c = $('#mCont');
  if(c) c.onclick = async () => {
    const ok = await Ads.showRewarded();
    if(ok){ closeModal(); hearts = 1; qi++; if(qi >= qs.length){ finished(); } else { show('game'); renderQ(); } }
    else toast(t('noAd'));
  };
  $('#mRetry').onclick = () => { closeModal(); startQuiz(); };
  $('#mRead').onclick = () => { closeModal(); page = 0; renderStory(); };
  afterRound();
}

function failedDaily(canAd){
  renderHome(); show('home');
  modal(`<h2>💔 ${t('lose')}</h2><p>${t('dailyLose')}</p>
    ${canAd ? `<button class="btn grn" id="mCont">🎬 ${t('cont')}</button>` : ''}
    <button class="btn" id="mRetry">${t('again')}</button>
    <button class="btn alt sm" id="mHome">${t('home')}</button>`);
  const c = $('#mCont');
  if(c) c.onclick = async () => {
    const ok = await Ads.showRewarded();
    if(ok){ closeModal(); hearts = 1; qi++; if(qi >= qs.length){ finished(); } else { show('game'); renderQ(); } }
    else toast(t('noAd'));
  };
  $('#mRetry').onclick = () => { closeModal(); startDaily(); };
  $('#mHome').onclick = closeModal;
  afterRound(true);
}
function finishedDaily(){
  const first = !dailyDoneToday();
  let gain = 0;
  if(first){
    S.streak = (S.lastDaily === yesterdayKey()) ? (S.streak || 0) + 1 : 1;
    S.best = Math.max(S.best || 0, S.streak);
    S.lastDaily = dayKey();
    gain = isRamadan() ? 2 : 1;
    S.hints += gain; save();
  }
  renderHome(); show('home');
  modal(`<h2>🎉 ${t('win')}</h2>
    <p>${t('score')}: ${correct}/${qs.length}</p>
    <div class="streak">🔥 ${S.streak}<small>${t('streak')} · ${t('best')}: ${S.best}</small></div>
    ${gain ? `<p>🎁 ${t('reward')}: +${gain} 💡 ${t('hintsWord')}</p>` : ''}
    <button class="btn grn" id="mShare">📤 ${t('share')}</button>
    <button class="btn alt sm" id="mHome">${t('home')}</button>`);
  $('#mShare').onclick = () => shareText(fill(t('shareTxt'), { s: correct, n: qs.length }));
  $('#mHome').onclick = closeModal;
  afterRound(true);
}

function finished(){
  if(mode === 'daily') return finishedDaily();
  const stars = wrong === 0 ? 3 : wrong === 1 ? 2 : 1;
  const id = CH[ci].id;
  if(stars > (S.stars[id] || 0)){ S.stars[id] = stars; save(); }
  show('story'); renderStory();
  const last = ci >= CH.length - 1;
  modal(`<h2>🎉 ${t('win')}</h2>
    <div class="stars">${starsHTML(stars)}</div>
    <p>${t('score')}: ${correct}/${qs.length}</p>
    ${last ? `<p>${t('allDone')}</p>` : ''}
    ${!last ? `<button class="btn grn" id="mNext">${t('nextCh')}</button>` : ''}
    <div class="row"><button class="btn alt sm" id="mMap">${t('map')}</button>
    <button class="btn alt sm" id="mRe">${t('again')}</button>
    <button class="btn alt sm" id="mShare">📤 ${t('share')}</button></div>`);
  $('#mShare').onclick = () => shareText(fill(t('shareStory'), { p: CH[ci].name[L()], st: stars }));
  if(!last) $('#mNext').onclick = () => { closeModal(); openChapter(ci + 1); };
  $('#mMap').onclick = () => { closeModal(); renderMap(); show('map'); };
  $('#mRe').onclick = () => { closeModal(); startQuiz(); };
  afterRound();
}
// Interstitial only at natural breaks (after a quiz round), from story 3 on.
async function afterRound(daily){ if(daily || ci >= 2){ try{ await Ads.maybeInterstitial(); }catch(e){} } }

// ---------- back button ----------
try{
  if(N && N.isNative){
    N.App.addListener('backButton', () => {
      if($('#modal').classList.contains('show')){ closeModal(); return; }
      if(cur === 'game') $('#gBack').click();
      else if(cur === 'story') $('#sBack').click();
      else if(cur === 'map') $('#mBack').click();
      else N.App.exitApp();
    });
    N.App.addListener('resume', () => { if(cur === 'home') renderHome(); });
  }
}catch(e){}

// ---------- boot ----------
renderHome(); show('home');
Ads.init().finally(() => { if(cur !== 'game') Ads.showBanner(); try{ N && N.isNative && N.SplashScreen.hide(); }catch(e){} });
})();
