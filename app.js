/* اتعلم والعب — منطق التطبيق */
const $ = (s, r = document) => r.querySelector(s);
const app = document.getElementById('app');
const APP_VERSION = '2026.12.18.1305';
const E = (name, cls = 'emoji') => `<img class="${cls}" src="assets/emoji/${name}.svg" alt="">`;
/* قسم الصلاة والوضوء: بيتفتح بعد مراجعة المحتوى */
let SHOW_SALAH = true;
const PALETTE = ['#6C5CE7','#12C2A0','#FF6B5A','#4C9DFF','#FF7AB6','#FFC93C'];

const STORE = {
  get stars(){ return +(localStorage.getItem('stars') || 0); },
  addStar(){ localStorage.setItem('stars', this.stars + 1); paintStars(); mascotPop(); },
  get sound(){ return localStorage.getItem('sound') !== '0'; },
  set sound(v){ localStorage.setItem('sound', v ? '1' : '0'); },
  get numLang(){ return localStorage.getItem('numLang') === 'en' ? 'en' : 'ar'; },
  set numLang(v){ localStorage.setItem('numLang', v); },
  get gate(){ return sessionStorage.getItem('gate') === '1'; },
  set gate(v){ sessionStorage.setItem('gate', v ? '1' : '0'); }
};

/* ================= الصوت ================= */
let voices = [];
function loadVoices(){ try { voices = speechSynthesis.getVoices() || []; } catch(e) { voices = []; } }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function speak(text, lang){
  lang = lang || 'ar-EG';
  if (!STORE.sound || !text) return;
  if (window.KidNative && window.KidNative.speak) {
    try { window.KidNative.speak(text, lang); return; } catch(e) {}
  }
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = 0.82; u.pitch = 1.05;
    const want = lang.toLowerCase();
    const v = voices.find(x => x.lang.replace('_','-').toLowerCase() === want)
           || voices.find(x => x.lang.toLowerCase().slice(0,2) === want.slice(0,2));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch(e) {}
}


/* ================= مقاطع صوت مصرية جاهزة ================= */
let clipEl = null;
function playClip(path, fallbackText, lang){
  if (!STORE.sound) return;
  if (clipEl){ try { clipEl.pause(); } catch(e){} clipEl = null; }
  const a = new Audio(path);
  clipEl = a;
  a.onerror = () => { speak(fallbackText, lang); };
  a.play().catch(() => { speak(fallbackText, lang); });
}
function arLetterKey(kind, i){ return 'assets/audio/tts/ar/' + kind + '_' + String(i).padStart(2,'0') + '.mp3'; }
function enLetterKey(i){ return 'assets/audio/tts/en/letter_' + String(i).padStart(2,'0') + '.mp3'; }
function numKey(n){ return 'assets/audio/tts/num/' + String(n).padStart(2,'0') + '.mp3'; }
function numKeyEn(n){ return 'assets/audio/tts/num_en/' + String(n).padStart(2,'0') + '.mp3'; }
function numWord(n, lang){ return lang === 'en' ? EN_NUMBERS[n-1].word : NUMBERS[n-1].word; }
function numLabel(n, lang){ return lang === 'en' ? String(n) : NUMBERS[n-1].ind; }
function phraseKey(k){ return 'assets/audio/tts/ph/' + k + '.mp3'; }

/* ================= أدوات ================= */
function toast(msg){
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 250); }, 1400);
}
function confetti(){
  const box = document.createElement('div'); box.className = 'confetti';
  const chars = ['star','party','sparkles','rose','star'];
  for (let i = 0; i < 14; i++){
    const s = document.createElement('span');
    s.innerHTML = '<img src="assets/emoji/' + chars[i % chars.length] + '.svg" style="width:26px;height:26px" alt="">';
    s.style.left = (8 + Math.random() * 84) + '%';
    s.style.top = (55 + Math.random() * 30) + '%';
    s.style.animationDelay = (Math.random() * .18) + 's';
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 1400);
}
function mascotPop(){
  const d = document.createElement('div');
  d.className = 'ladodo-pop';
  d.innerHTML = '<img src="assets/char/ladodo-cheer.svg" alt="">';
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 1100);
}
function paintStars(){ const p = $('#starCount'); if (p) p.textContent = STORE.stars; }
function go(hash){ location.hash = hash; }
function shuffle(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }

/* ================= التوجيه ================= */
let RENDER_TOKEN = 0;
function after(ms, fn){
  const t = RENDER_TOKEN;
  setTimeout(() => { if (t === RENDER_TOKEN) fn(); }, ms);
}
function parseHash(){
  const raw = location.hash.replace(/^#\/?/, '');
  return raw.split('/').filter(Boolean);
}

function render(){
  RENDER_TOKEN++;
  const p = parseHash();
  const v = p[0] || 'home';
  window.scrollTo(0, 0);
  if (v === 'home') app.innerHTML = viewHome();
  else if (v === 'letters') app.innerHTML = viewLetters(p[1] === 'en' ? 'en' : 'ar');
  else if (v === 'letter') { renderLetter(p[1] === 'en' ? 'en' : 'ar', +p[2] || 0); return; }
  else if (v === 'numbers') app.innerHTML = viewNumbers(p[1] === 'en' ? 'en' : 'ar');
  else if (v === 'number') {
    const nl = p[1] === 'en' ? 'en' : 'ar';
    renderNumber(+((nl === 'en' ? p[2] : p[1]) || 1), nl);
    return;
  }
  else if (v === 'quran') app.innerHTML = p[1] ? viewSurah(+p[1]) : viewQuran();
  else if (v === 'games') app.innerHTML = viewGames();
  else if (v === 'game') { renderGame(p[1] || 'letters'); return; }
  else if (v === 'ladodo') app.innerHTML = viewLadodo();
  else if (v === 'salah' && SHOW_SALAH) app.innerHTML = viewSalah();
  else if (v === 'wudu' && SHOW_SALAH) { stepScreen(WUDU_STEPS, +p[1] || 0, 'wudu'); return; }
  else if (v === 'prayer' && SHOW_SALAH) { stepScreen(PRAYER_STEPS, +p[1] || 0, 'prayer'); return; }
  else if (v === 'times' && SHOW_SALAH) app.innerHTML = viewTimes();
  else if (v === 'videos') app.innerHTML = viewVideos();
  else if (v === 'about') app.innerHTML = viewAbout();
  else app.innerHTML = viewHome();
  paintStars();
  markNav(v);
}
function markNav(v){
  const map = { home:'home', letters:'letters', letter:'letters', numbers:'numbers', number:'numbers',
    quran:'quran', games:'games', game:'games' };
  document.querySelectorAll('nav.bottom a').forEach(a => {
    a.classList.toggle('on', a.dataset.k === (map[v] || 'home'));
  });
}

/* ================= الرئيسية ================= */
function viewHome(){
  const tiles = [
    ['#6C5CE7','#EDE9FF','letters/ar','abc','حروفي (عربي)','٢٨ حرف بالصوت والصورة'],
    ['#FF6B5A','#FFE9E5','letters/en','pencil','حروفي (English)','A – Z مع الكلمات'],
    ['#12C2A0','#E4FAF4','numbers','numbers','أرقامي','من ١ لـ ٢٠ عدّ وتتبع'],
    ['#4C9DFF','#E7F1FF','quran','quran','القرآن','٨ سور قصيرة بالصوت'],
    ['#FFC93C','#FFF6DA','games','game','ألعاب','اختار، وصّل، وعدّ'],
    ...(SHOW_SALAH ? [['#8E7CFF','#F0ECFF','salah','heart','أصلّي وأتوضّى','الوضوء والصلاة بالصور']] : []),
    ['#12C2A0','#E4FAF4','ladodo','sparkles','اتعلم مع لادودو','لادودو بيشرح الحروف والأرقام'],
    ['#FF7AB6','#FFECF5','videos','video','فيديوهات','قنوات فيها حكايات وأغاني']
  ];
  const cards = tiles.map(([tint, soft, href, em, title, sub]) => `
    <div class="tile${(href==='games'||href==='videos'||href==='ladodo'||href==='salah')?' wide':''}" style="--tint:${tint};--soft:${soft}" onclick="go('#/${href}')">
      ${E(em)}<div><b>${title}</b><span>${sub}</span></div>
    </div>`).join('');
  return `<div class="page">
    <div class="hero"><img class="mascot" src="assets/char/ladodo-happy.svg" alt="لادودو"><div><b>أهلاً يا بطل!</b><span>أنا لادودو، يلا نتعلم ونلعب مع بعض</span></div></div>
    <div class="tiles">${cards}</div>
    <p style="text-align:center;margin:18px 0 0">
      <a href="#/about" style="color:#6E6688;font-size:13px;font-weight:800;text-decoration:none">عن التطبيق والمصادر</a>
    </p>
  </div>`;
}

/* ================= الحروف ================= */
function viewLetters(lang){
  const list = lang === 'en' ? EN_LETTERS : AR_LETTERS;
  const cells = list.map((L, i) => `
    <div class="cell" onclick="go('#/letter/${lang}/${i}')">
      <div class="ch">${L.ch}</div>
      ${E(L.emoji, 'em')}
      <div class="wd">${L.word}</div>
    </div>`).join('');
  return `<div class="page">
    <div class="seg">
      <button class="${lang==='ar'?'on':''}" onclick="go('#/letters/ar')">عربي</button>
      <button class="${lang==='en'?'on':''}" onclick="go('#/letters/en')">English</button>
    </div>
    <div class="grid ${lang}">${cells}</div>
  </div>`;
}

function renderLetter(lang, i){
  const list = lang === 'en' ? EN_LETTERS : AR_LETTERS;
  const n = list.length;
  i = Math.max(0, Math.min(n - 1, i));
  const L = list[i];
  const bg = PALETTE[i % PALETTE.length];
  const wordHtml = lang === 'en'
    ? `<span class="hl">${L.ch}</span>${L.word.slice(1)}`
    : `<span class="hl">${L.word[0]}</span>${L.word.slice(1)}`;
  const line = lang === 'en' ? `${L.ch}. ${L.word}.` : `${L.name}. ${L.word}`;
  const lineLang = lang === 'en' ? 'en-US' : 'ar-EG';
  const q = JSON.stringify(line).replace(/"/g,'&quot;');
  const gq = JSON.stringify(L.ch).replace(/"/g,'&quot;');
  app.innerHTML = `<div class="sheet" style="background-color:${bg};background-image:linear-gradient(160deg,rgba(255,255,255,.14),rgba(0,0,0,.13))">
    <div class="bar">
      <button class="round" onclick="go('#/letters/${lang}')">✕</button>
      <div class="pill" dir="ltr" style="background:rgba(255,255,255,.25)">${i+1} / ${n}</div>
      <button class="round" onclick="playClip('${lang === 'en' ? 'assets/audio/tts/en/letter_' + String(i).padStart(2,'0') + '.mp3' : 'assets/audio/tts/ar/letter_' + String(i).padStart(2,'0') + '.mp3'}','${line}','${lineLang}')">${E('speaker')}</button>
    </div>
    ${E(L.emoji, 'bigart')}
    <div class="bigletter${lang==='en'?' en':''}">${L.ch}${lang==='en'?L.ch.toLowerCase():''}</div>
    <div class="bigword">${wordHtml}</div>
    <div class="bigsub">${lang==='en'?L.ar:'كلمة تبدأ بحرف '+L.name}</div>
    <div class="actions">
      <button class="bigbtn" onclick="playClip('${lang === 'en' ? 'assets/audio/tts/en/letter_' + String(i).padStart(2,'0') + '.mp3' : 'assets/audio/tts/ar/letter_' + String(i).padStart(2,'0') + '.mp3'}','${line}','${lineLang}')">${E('speaker')} اسمع</button>
      <button class="bigbtn" onclick="openTrace(${gq},'${lang==='en'?'en':'ar'}')">${E('pencil')} اكتب</button>
    </div>
    <div class="navrow">
      <button class="round" onclick="go('#/letter/${lang}/${(i+1)%n}')" style="width:56px;height:56px;font-size:24px">‹</button>
      <button class="round" onclick="go('#/letter/${lang}/${(i-1+n)%n}')" style="width:56px;height:56px;font-size:24px">›</button>
    </div>
  </div>`;
  after(200, () => playClip(lang === 'en' ? enLetterKey(i) : arLetterKey('letter', i), line, lineLang));
  paintStars(); markNav('letters');
}

/* ================= الأرقام ================= */
function viewNumbers(lang){
  lang = lang === 'en' ? 'en' : 'ar';
  STORE.numLang = lang;
  const cells = NUMBERS.map(N => `
    <div class="cell num" onclick="go('#/number/${lang === 'en' ? 'en/' : ''}${N.n}')">
      <div class="ch"${lang === 'en' ? ' style="direction:ltr"' : ''}>${lang === 'en' ? N.n : N.ind}</div>
      <div class="wd"${lang === 'en' ? ' style="direction:ltr"' : ''}>${lang === 'en' ? EN_NUMBERS[N.n-1].word : N.word}</div>
    </div>`).join('');
  return `<div class="page">
    <div class="seg">
      <button class="${lang==='ar'?'on':''}" onclick="go('#/numbers')">عربي</button>
      <button class="${lang==='en'?'on':''}" onclick="go('#/numbers/en')">English</button>
    </div>
    <div class="note">دوس على أي رقم تسمعه وتشوفه، وبعدين اكتبه بإصبعك.</div>
    <div class="grid num">${cells}</div>
  </div>`;
}

function renderNumber(n, lang){
  lang = lang === 'en' ? 'en' : 'ar';
  n = Math.max(1, Math.min(20, n));
  const N = NUMBERS[n - 1];
  const w = numWord(n, lang);
  const clip = lang === 'en' ? numKeyEn(n) : numKey(n);
  const bg = PALETTE[(n + 2) % PALETTE.length];
  const apples = Array.from({length: n}, () => E('apple')).join('');
  const base = lang === 'en' ? '#/number/en/' : '#/number/';
  app.innerHTML = `<div class="sheet" style="background-color:${bg};background-image:linear-gradient(160deg,rgba(255,255,255,.14),rgba(0,0,0,.13))">
    <div class="bar">
      <button class="round" onclick="go('#/numbers${lang === 'en' ? '/en' : ''}')">✕</button>
      <div class="pill" dir="ltr" style="background:rgba(255,255,255,.25)">${n} / 20</div>
      <button class="round" onclick="playClip('${clip}','${w}','${lang === 'en' ? 'en-US' : 'ar-EG'}')">${E('speaker')}</button>
    </div>
    <div class="bigletter"${lang === 'en' ? ' style="direction:ltr"' : ''}>${lang === 'en' ? n : N.ind}</div>
    <div class="bigword"${lang === 'en' ? ' style="direction:ltr;font-family:Baloo,system-ui"' : ''}>${w}</div>
    <div class="bigsub"${lang === 'en' ? ' style="font-size:22px;font-weight:800"' : ''}>${lang === 'en' ? N.word : n}</div>
    <div class="countgrid">${apples}</div>
    <div class="actions">
      <button class="bigbtn" onclick="playClip('${clip}','${w}','${lang === 'en' ? 'en-US' : 'ar-EG'}')">${E('speaker')} اسمع</button>
      <button class="bigbtn" onclick="openTrace('${n}','num')">${E('pencil')} اكتب</button>
    </div>
    <div class="navrow">
      <button class="round" onclick="go('${base}${n===20?1:n+1}')" style="width:56px;height:56px;font-size:24px">‹</button>
      <button class="round" onclick="go('${base}${n===1?20:n-1}')" style="width:56px;height:56px;font-size:24px">›</button>
    </div>
  </div>`;
  after(200, () => playClip(clip, w, lang === 'en' ? 'en-US' : 'ar-EG'));
  paintStars(); markNav('numbers');
}


/* ================= اتعلم مع لادودو ================= */
function pad2(n){ return String(n).padStart(2, '0'); }
function viewLadodo(){
  const letters = AR_LETTERS.map((L, i) =>
    `<button class="ldchip" onclick="playClip('assets/audio/tts/ladodo/letter_${pad2(i)}.mp3','ده حرف ${L.name}. ${L.word}','ar-EG')">${L.ch}</button>`).join('');
  const nums = NUMBERS.map((N, i) =>
    `<button class="ldchip num" onclick="playClip('assets/audio/tts/ladodo/num_${pad2(i+1)}.mp3','ده رقم ${N.word}','ar-EG')">${N.ind}</button>`).join('');
  return `<div class="page">
    <div class="hero" style="background:linear-gradient(135deg,#E4FAF4,#E7F1FF)">
      <img class="mascot" style="width:96px;height:96px" src="assets/char/ladodo-cheer.svg" alt="لادودو">
      <div><b>اتعلم مع لادودو</b><span>دوس على أي حرف أو رقم، ولادودو هيشرحه لك بصوته</span></div>
    </div>
    <div class="ldh">حروفي</div>
    <div class="ldgrid">${letters}</div>
    <div class="ldh">أرقامي</div>
    <div class="ldgrid">${nums}</div>
  </div>`;
}

/* ================= القرآن ================= */
function quran(){ return window.QURAN_DATA || []; }

function viewQuran(){
  const cards = quran().map(s => `
    <div class="surahcard" onclick="go('#/quran/${s.number}')">
      <div class="badge">${s.number}</div>
      <div style="flex:1"><b>${s.name}</b><span>${s.ayah_count} آيات</span></div>
      <div>${E('play')}</div>
    </div>`).join('');
  return `<div class="page">
    <div class="note">اقرأ واستمع. الآيات مكتوبة زي المصحف، والتلاوة للشيخ مشاري العفاسي.</div>
    ${cards}
  </div>`;
}

let audioEl = null, playAllTimer = null;
function stopAudio(){
  if (playAllTimer){ clearTimeout(playAllTimer); playAllTimer = null; }
  if (audioEl){ try { audioEl.pause(); } catch(e){} audioEl = null; }
  document.querySelectorAll('.playmini.on').forEach(b => b.classList.remove('on'));
}
function playAyahFile(gi, btn, onEnd){
  stopAudio();
  audioEl = new Audio('assets/audio/quran/' + gi + '.mp3');
  if (btn) btn.classList.add('on');
  audioEl.onended = () => { if (btn) btn.classList.remove('on'); if (onEnd) onEnd(); };
  audioEl.onerror = () => { if (btn) btn.classList.remove('on'); toast('الصوت مش متاح'); };
  audioEl.play().catch(() => { if (btn) btn.classList.remove('on'); toast('مش قادر أشغّل الصوت'); });
}

function viewSurah(num){
  const s = quran().find(x => x.number === num);
  if (!s) return viewQuran();
  const ayahs = s.ayahs.map(a => `
    <div class="ayah">
      <div class="txt">${a.text}</div>
      <div class="row">
        <div class="no">${a.i}</div>
        <button class="playmini" data-gi="${a.global_index}" onclick="playAyahFile(${a.global_index}, this)">${E('play')} اسمع</button>
      </div>
    </div>`).join('');
  const all = s.ayahs.map(a => a.global_index).join(',');
  return `<div class="page">
    <div class="surahhead">
      <button onclick="go('#/quran')">✕ رجوع</button>
      <button class="main" onclick="playSurah('${all}')">▶ شغّل السورة</button>
    </div>
    <div style="text-align:center;margin:4px 0 14px">
      <div style="font-size:26px;font-weight:800">سورة ${s.name}</div>
      <div style="font-size:12.5px;color:#6E6688;font-weight:700">${s.ayah_count} آيات</div>
    </div>
    ${ayahs}
  </div>`;
}

function playSurah(list){
  const gis = String(list).split(',').map(Number);
  let i = 0;
  const step = () => {
    if (i >= gis.length) { stopAudio(); return; }
    const gi = gis[i++];
    const btn = document.querySelector('.playmini[data-gi="' + gi + '"]');
    playAyahFile(gi, btn, () => { playAllTimer = setTimeout(step, 450); });
  };
  step();
}

/* ================= الألعاب ================= */
function viewGames(){
  const cards = [
    ['#6C5CE7','#EDE9FF','game/letters','abc','اختار الحرف الصح','شوف الصورة واختار أول حرف'],
    ['#12C2A0','#E4FAF4','game/match','heart','وصّل الصورة بالحرف','دوس على الصورة وبعدين على حرفها'],
    ['#FF6B5A','#FFE9E5','game/count','numbers','عدّ الأشكال','عدّ واختار الرقم الصح'],
    ['#4C9DFF','#E7F1FF','game/memory','star','لعبة الذاكرة','اقلب الكروت ولاقي الأزواج'],
    ['#8E7CFF','#F0ECFF','game/listen','speaker','اسمع واختار','اسمع الكلمة واختار صورتها'],
    ['#FF7AB6','#FFECF5','game/order','pencil','رتّب الحروف','دوس على الحروف بالترتيب'],
    ['#FFC93C','#FFF6DA','game/colors','heart','الألوان والأشكال','اختار اللون أو الشكل الصح'],
    ['#12C2A0','#E4FAF4','game/dots','sparkles','وصّل الأرقام','وصّل النقاط بالترتيب']
  ].map(([tint, soft, href, em, title, sub]) => `
    <div class="gamecard" style="--tint:${tint};--soft:${soft}" onclick="go('#/${href}')">
      ${E(em)}<div><b>${title}</b><span>${sub}</span></div>
    </div>`).join('');
  return `<div class="page">
    <div class="hero"><img class="mascot" src="assets/char/ladodo-cheer.svg" alt="لادودو"><div><b>نجومك: <span id="gameStars">${STORE.stars}</span></b><span>كل إجابة صح بتجيب نجمة</span></div></div>
    ${cards}
  </div>`;
}

function renderGame(kind){
  if (kind === 'letters') gameLetters();
  else if (kind === 'match') gameMatch();
  else if (kind === 'count') gameCount();
  else if (kind === 'memory') gameMemory();
  else if (kind === 'listen') gameListen();
  else if (kind === 'order') gameOrder();
  else if (kind === 'colors') gameColors();
  else if (kind === 'dots') gameDots();
  else app.innerHTML = viewGames();
}

/* --- لعبة اختار الحرف --- */
function gameLetters(){
  const L = pick(AR_LETTERS);
  const others = shuffle(AR_LETTERS.filter(x => x.ch !== L.ch)).slice(0, 2);
  const opts = shuffle([L, ...others]);
  app.innerHTML = `<div class="page">
    <div class="gametop">
      <button class="round" onclick="go('#/games')">✕</button>
      <div class="q">إيه أول حرف في الكلمة؟</div>
      <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
    </div>
    <div class="prompt">
      ${E(L.emoji, 'big')}
      <div class="word">${L.word}</div>
    </div>
    <div class="options">
      ${opts.map(o => `<button class="opt" data-ch="${o.ch}">${o.ch}</button>`).join('')}
    </div>
  </div>`;
  after(200, () => playClip(arLetterKey('word', AR_LETTERS.indexOf(L)), L.word, 'ar-EG'));
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (b.dataset.ch === L.ch){
      b.classList.add('good'); STORE.addStar(); confetti(); playClip(phraseKey('praise'), 'صح! ' + L.name, 'ar-EG');
      after(1000, gameLetters);
    } else {
      b.classList.add('bad'); playClip(phraseKey('try_again'), 'حاول تاني', 'ar-EG');
      setTimeout(() => b.classList.remove('bad'), 700);
    }
  });
  markNav('games');
}

/* --- لعبة وصّل الصورة بالحرف --- */
function gameMatch(){
  const four = shuffle(AR_LETTERS).slice(0, 4);
  const imgs = shuffle(four), lets = shuffle(four);
  app.innerHTML = `<div class="page">
    <div class="gametop">
      <button class="round" onclick="go('#/games')">✕</button>
      <div class="q">وصّل كل صورة بحرفها</div>
      <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
    </div>
    <div class="matchrow" id="imgs">
      ${imgs.map(L => `<div class="mcard" data-ch="${L.ch}">${E(L.emoji)}</div>`).join('')}
    </div>
    <div class="matchrow" id="lets">
      ${lets.map(L => `<div class="mcard letter" data-ch="${L.ch}">${L.ch}</div>`).join('')}
    </div>
  </div>`;
  let sel = null, left = 4;
  document.querySelectorAll('#imgs .mcard').forEach(c => c.onclick = () => {
    document.querySelectorAll('.mcard.sel').forEach(x => x.classList.remove('sel'));
    sel = c; c.classList.add('sel');
  });
  document.querySelectorAll('#lets .mcard').forEach(c => c.onclick = () => {
    if (!sel) { toast('دوس على الصورة الأول'); playClip(phraseKey('pick_first'), 'دوس على الصورة الأول', 'ar-EG'); return; }
    if (sel.dataset.ch === c.dataset.ch){
      sel.classList.add('ok'); c.classList.add('ok'); sel.classList.remove('sel');
      STORE.addStar(); left--;
      if (left === 0){ confetti(); playClip(phraseKey('all_done'), 'برافو! خلصت كلهم', 'ar-EG'); after(1200, gameMatch); }
      sel = null;
    } else {
      c.classList.add('bad'); setTimeout(() => c.classList.remove('bad'), 500);
      toast('مش ده، جرّب تاني'); playClip(phraseKey('not_this'), 'مش ده، جرّب تاني', 'ar-EG');
    }
  });
  markNav('games');
}

/* --- لعبة عدّ الأشكال --- */
function gameCount(){
  const n = 2 + Math.floor(Math.random() * 9);
  const set = new Set([n]);
  while (set.size < 3){
    const c = Math.max(1, n + (Math.random() < .5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3)));
    if (c !== n && c <= 12) set.add(c);
  }
  const opts = shuffle([...set]);
  const shape = pick(['apple','star','ball','fish','heart','bee','rose']);
  app.innerHTML = `<div class="page">
    <div class="gametop">
      <button class="round" onclick="go('#/games')">✕</button>
      <div class="q">${STORE.numLang === 'en' ? 'How many?' : 'فيه كام شكل؟'}</div>
      <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
    </div>
    <div class="prompt">
      <div class="countgrid" style="max-width:290px">
        ${Array.from({length:n}, () => '<img src="assets/emoji/' + shape + '.svg" style="width:46px;height:46px" alt="">').join('')}
      </div>
    </div>
    <div class="options">
      ${opts.map(v => `<button class="opt num" data-v="${v}"${STORE.numLang === 'en' ? ' style="direction:ltr"' : ''}>${numLabel(v, STORE.numLang)}</button>`).join('')}
    </div>
  </div>`;
  after(200, () => playClip(phraseKey('count_prompt'), 'عدّ الأشكال', 'ar-EG'));
  const cntLang = STORE.numLang;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (+b.dataset.v === n){
      b.classList.add('good'); STORE.addStar(); confetti();
      playClip(cntLang === 'en' ? numKeyEn(n) : numKey(n), numWord(n, cntLang), cntLang === 'en' ? 'en-US' : 'ar-EG');
      after(1100, gameCount);
    } else {
      b.classList.add('bad'); playClip(phraseKey('try_again'), 'عدّ تاني', 'ar-EG');
      setTimeout(() => b.classList.remove('bad'), 700);
    }
  });
  markNav('games');
}


/* --- لعبة الذاكرة --- */
function gameMemory(){
  const four = shuffle(AR_LETTERS).slice(0, 4);
  const deck = shuffle([...four, ...four]).map((L, i) => ({ L, i }));
  app.innerHTML = `<div class="page">
    <div class="gametop">
      <button class="round" onclick="go('#/games')">✕</button>
      <div class="q">اقلب كرتين ولاقي الزوج</div>
      <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
    </div>
    <div class="memgrid" id="mem">
      ${deck.map((c, i) => `<div class="mcard2 back" data-i="${i}" data-ch="${c.L.ch}">؟</div>`).join('')}
    </div>
    <div class="note" style="margin-top:14px">كل زوج صورتين متشابهين. لما تخلص كل الأزواج هتاخد نجمة.</div>
  </div>`;
  let open = [], locked = false, found = 0;
  document.querySelectorAll('#mem .mcard2').forEach(card => card.onclick = () => {
    if (locked || card.classList.contains('ok') || card.classList.contains('open')) return;
    const L = AR_LETTERS.find(x => x.ch === card.dataset.ch);
    card.classList.remove('back'); card.classList.add('open'); card.innerHTML = E(L.emoji);
    open.push(card);
    if (open.length === 2){
      locked = true;
      const [a, b] = open;
      if (a.dataset.ch === b.dataset.ch){
        a.classList.add('ok'); b.classList.add('ok'); found++;
        STORE.addStar(); speak(L.word, 'ar-EG');
        open = []; locked = false;
        if (found === 4){ confetti(); playClip(phraseKey('all_done'), 'برافو! لقيت كل الأزواج', 'ar-EG'); after(1200, gameMemory); }
      } else {
        playClip(phraseKey('try_again'), 'مش زوج', 'ar-EG');
        after(750, () => {
          [a, b].forEach(c => { c.classList.remove('open'); c.classList.add('back'); c.textContent = '؟'; });
          open = []; locked = false;
        });
      }
    }
  });
  markNav('games');
}

/* --- لعبة اسمع واختار --- */
function gameListen(){
  const L = pick(AR_LETTERS);
  const others = shuffle(AR_LETTERS.filter(x => x.ch !== L.ch)).slice(0, 2);
  const opts = shuffle([L, ...others]);
  app.innerHTML = `<div class="page">
    <div class="gametop">
      <button class="round" onclick="go('#/games')">✕</button>
      <div class="q">اسمع الكلمة واختار صورتها</div>
      <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
    </div>
    <div class="prompt">
      <button class="bigbtn" id="again" style="margin:0 auto">${E('speaker')} اسمع تاني</button>
      <div class="bigsub" style="color:#6E6688;margin-top:10px">دوس على الصورة اللي سمعت اسمها</div>
    </div>
    <div class="options" style="grid-template-columns:repeat(3,1fr)">
      ${opts.map(o => `<button class="opt" data-ch="${o.ch}" style="padding:12px 4px">${E(o.emoji, 'big')}</button>`).join('')}
    </div>
  </div>`;
  const say = () => playClip(arLetterKey('word', AR_LETTERS.indexOf(L)), L.word, 'ar-EG');
  after(250, say);
  const again = document.getElementById('again'); if (again) again.onclick = say;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (b.dataset.ch === L.ch){
      b.classList.add('good'); STORE.addStar(); confetti(); playClip(phraseKey('great'), 'صح!', 'ar-EG');
      after(1000, gameListen);
    } else {
      b.classList.add('bad'); playClip(phraseKey('not_this'), 'مش دي', 'ar-EG');
      after(700, () => b.classList.remove('bad'));
    }
  });
  markNav('games');
}

/* --- لعبة رتّب الحروف --- */
function gameOrder(){
  const start = Math.floor(Math.random() * (AR_LETTERS.length - 3));
  const seq = AR_LETTERS.slice(start, start + 4);
  const opts = shuffle(seq);
  app.innerHTML = `<div class="page">
    <div class="gametop">
      <button class="round" onclick="go('#/games')">✕</button>
      <div class="q">دوس على الحروف بالترتيب</div>
      <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
    </div>
    <div class="prompt" style="padding:16px">
      <div style="font-size:20px;font-weight:800" id="seqLine">—</div>
      <div class="bigsub" style="color:#6E6688;margin-top:6px">ابدأ من أول حرف على الشمال</div>
    </div>
    <div class="options" style="grid-template-columns:repeat(4,1fr)">
      ${opts.map(o => `<button class="opt" data-ch="${o.ch}">${o.ch}</button>`).join('')}
    </div>
  </div>`;
  let idx = 0;
  const line = document.getElementById('seqLine');
  const paint = () => { if (line) line.textContent = seq.slice(0, idx).map(x => x.ch).join(' ') + (idx < 4 ? ' ؟' : ''); };
  paint();
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (b.dataset.ch === seq[idx].ch){
      b.classList.add('good'); b.disabled = true; idx++; paint();
      playClip(arLetterKey('name', AR_LETTERS.indexOf(seq[idx - 1])), seq[idx - 1].ch, 'ar-EG');
      if (idx === 4){ STORE.addStar(); confetti(); playClip(phraseKey('all_done'), 'برافو! رتبتهم صح', 'ar-EG'); after(1100, gameOrder); }
    } else {
      b.classList.add('bad'); playClip(phraseKey('not_turn'), 'مش دوره', 'ar-EG');
      after(600, () => b.classList.remove('bad'));
    }
  });
  markNav('games');
}

/* --- لعبة الألوان والأشكال --- */
const COLORS = [
  {name:'أحمر', hex:'#FF4D4D'}, {name:'أخضر', hex:'#20C997'}, {name:'أزرق', hex:'#4C9DFF'},
  {name:'أصفر', hex:'#FFC93C'}, {name:'برتقالي', hex:'#FF8A3D'}, {name:'بنفسجي', hex:'#8E7CFF'}
];
const SHAPES = [
  {name:'دايرة', svg:(c)=>`<circle cx="50" cy="50" r="42" fill="${c}"/>`},
  {name:'مربع', svg:(c)=>`<rect x="12" y="12" width="76" height="76" rx="10" fill="${c}"/>`},
  {name:'مثلث', svg:(c)=>`<polygon points="50,8 92,90 8,90" fill="${c}"/>`},
  {name:'نجمة', svg:(c)=>`<polygon points="50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38" fill="${c}"/>`}
];
function shapeSVG(s, c, size){
  return `<svg viewBox="0 0 100 100" width="${size||84}" height="${size||84}">${s.svg(c)}</svg>`;
}
function gameColors(){
  const askColor = Math.random() < 0.5;
  const opts = shuffle(COLORS).slice(0, 3);
  let target, prompt;
  if (askColor){
    target = opts[0];
    prompt = 'هات اللون ' + target.name;
    const shape = pick(SHAPES);
    app.innerHTML = `<div class="page">
      <div class="gametop">
        <button class="round" onclick="go('#/games')">✕</button>
        <div class="q">${prompt}</div>
        <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
      </div>
      <div class="shapegrid">
        ${opts.map(o => `<button class="shapebtn" data-name="${o.name}">${shapeSVG(shape, o.hex)}</button>`).join('')}
      </div>
    </div>`;
  } else {
    const shapes = shuffle(SHAPES).slice(0, 3);
    target = shapes[0];
    prompt = 'هات ' + target.name;
    const col = pick(COLORS);
    app.innerHTML = `<div class="page">
      <div class="gametop">
        <button class="round" onclick="go('#/games')">✕</button>
        <div class="q">${prompt}</div>
        <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
      </div>
      <div class="shapegrid">
        ${shapes.map(s => `<button class="shapebtn" data-name="${s.name}">${shapeSVG(s, col.hex)}</button>`).join('')}
      </div>
    </div>`;
  }
  after(300, () => playClip(phraseKey((askColor ? 'color_' : 'shape_') + target.name), prompt, 'ar-EG'));
  document.querySelectorAll('.shapebtn').forEach(b => b.onclick = () => {
    if (b.dataset.name === target.name){
      b.classList.add('good'); STORE.addStar(); confetti(); playClip(phraseKey('great'), 'صح!', 'ar-EG');
      after(1000, gameColors);
    } else {
      b.classList.add('bad'); playClip(phraseKey('not_this'), 'مش ده', 'ar-EG');
      after(650, () => b.classList.remove('bad'));
    }
  });
  markNav('games');
}

/* --- لعبة وصّل الأرقام --- */
function gameDots(){
  const n = 6;
  const R = 118, cx = 150, cy = 150;
  const pts = [];
  for (let i = 0; i < n; i++){
    const a = (-90 + i * (360 / n)) * Math.PI / 180;
    pts.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
  }
  app.innerHTML = `<div class="page">
    <div class="gametop">
      <button class="round" onclick="go('#/games')">✕</button>
      <div class="q">وصّل الأرقام بالترتيب</div>
      <div class="pill" style="background:#F4F0FF;color:#6C5CE7">⭐ <span id="starCount">${STORE.stars}</span></div>
    </div>
    <div class="dots" id="dots">
      <svg viewBox="0 0 300 300" width="300" height="300" id="dotline"></svg>
      ${pts.map((p, i) => `<div class="dot" data-i="${i}" style="left:${p.x - 28}px;top:${p.y - 28}px">${NUMBERS[i].ind}</div>`).join('')}
    </div>
    <div class="note" style="margin-top:8px">ابدأ من ١ وكمّل بالترتيب لحد ٦.</div>
  </div>`;
  let idx = 0;
  const svg = document.getElementById('dotline');
  document.querySelectorAll('#dots .dot').forEach(d => d.onclick = () => {
    const i = +d.dataset.i;
    if (i !== idx){ d.classList.add('bad'); after(500, () => d.classList.remove('bad')); playClip(phraseKey('not_turn'), 'مش دوره', 'ar-EG'); return; }
    d.classList.add('done'); idx++;
    playClip(numKey(i + 1), NUMBERS[i].ind, 'ar-EG');
    if (idx > 1){
      const a = pts[idx - 2], b = pts[idx - 1];
      const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y);
      ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
      ln.setAttribute('stroke', '#6C5CE7'); ln.setAttribute('stroke-width', '8');
      ln.setAttribute('stroke-linecap', 'round');
      svg.appendChild(ln);
    }
    if (idx === n){
      const a = pts[n - 1], b = pts[0];
      const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y);
      ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
      ln.setAttribute('stroke', '#12C2A0'); ln.setAttribute('stroke-width', '8');
      ln.setAttribute('stroke-linecap', 'round');
      svg.appendChild(ln);
      STORE.addStar(); confetti(); playClip(phraseKey('dots_done'), 'برافو! قفلت الشكل', 'ar-EG');
      after(1300, gameDots);
    }
  });
  markNav('games');
}


/* ================= أصلّي وأتوضّى ================= */
function salahAudio(k){ return 'assets/audio/tts/salah/' + k + '.mp3'; }

function viewSalah(){
  return `<div class="page">
    <div class="hero" style="background:linear-gradient(135deg,#EAF4FF,#F3EDFF)">
      <img class="mascot" src="assets/char/ladodo-cheer.svg" alt="لادودو">
      <div><b>أصلّي وأتوضّى</b><span>خطوة خطوة بالصور، ونتعلم مع بعض</span></div>
    </div>
    <div class="tiles">
      <div class="tile wide" style="--tint:#4C9DFF;--soft:#E7F1FF" onclick="go('#/wudu/0')">
        ${E('heart')}<div><b>الوضوء</b><span>١٠ خطوات بالصور والصوت</span></div>
      </div>
      <div class="tile wide" style="--tint:#12C2A0;--soft:#E4FAF4" onclick="go('#/prayer/0')">
        ${E('star')}<div><b>الصلاة</b><span>٨ خطوات بالصور والصوت</span></div>
      </div>
      <div class="tile wide" style="--tint:#8E7CFF;--soft:#F0ECFF" onclick="go('#/times')">
        ${E('moon')}<div><b>أوقات الصلاة</b><span>الصلوات الخمس وعدد الركعات</span></div>
      </div>
    </div>
    <div class="note" style="margin-top:14px">القسم ده تعليم مبسط للأطفال، والأفضل إن الطفل يتعلم على إيد أهله أو شيخ.</div>
  </div>`;
}

function stepScreen(list, i, kind){
  const n = list.length;
  i = Math.max(0, Math.min(n - 1, i));
  const S = list[i];
  const dots = list.map((_, d) => `<span class="sdot${d === i ? ' on' : ''}"></span>`).join('');
  const base = kind === 'wudu' ? '#/wudu/' : '#/prayer/';
  app.innerHTML = `<div class="sheet" style="background-color:#F4FBFF;background-image:linear-gradient(160deg,#F4FBFF,#EAF4FF)">
    <div class="bar">
      <button class="round" onclick="go('#/salah')">✕</button>
      <div class="pill" dir="ltr" style="background:#E3F0FF;color:#2C6FB5">${i+1} / ${n}</div>
      <button class="round" onclick="playClip(salahAudio('${S.k}'),'${S.t}','ar-EG')">${E('speaker')}</button>
    </div>
    <img class="stepimg" src="assets/salah/${S.img}.svg" alt="">
    <div class="steptext">${S.t}</div>
    <div class="sdots">${dots}</div>
    <div class="stepnav">
      <button class="bigbtn" ${i === 0 ? 'disabled style="opacity:.4"' : ''} onclick="go('${base}${i-1}')">رجوع</button>
      <button class="bigbtn main" onclick="go('${base}${i === n-1 ? 0 : i+1}')">${i === n-1 ? 'من الأول' : 'اللي بعده'}</button>
    </div>
    <div class="stepnote">${kind === 'wudu' ? 'شاهد وقلّد: اعمل زي الصورة' : 'شاهد وقلّد: صلّي ورايا'}</div>
  </div>`;
  after(250, () => playClip(salahAudio(S.k), S.t, 'ar-EG'));
  paintStars(); markNav('salah');
}

function viewTimes(){
  const cards = PRAYER_TIMES.map(P => `
    <div class="timecard" onclick="playClip(salahAudio('${P.k}'),'صلاة ${P.name} ${P.rakat} ركعات','ar-EG')">
      ${E(P.emoji)}
      <div style="flex:1">
        <b>صلاة ${P.name}</b>
        <span>${P.when}</span>
      </div>
      <div class="rakat">${P.rakat} ركعات</div>
    </div>`).join('');
  return `<div class="page">
    <div class="note">الصلوات الخمس في اليوم. دوس على أي صلاة تسمعها.</div>
    ${cards}
  </div>`;
}

/* ================= الفيديوهات (بعد بوابة الأب) ================= */
function viewVideos(){
  if (!STORE.gate){
    const a = 3 + Math.floor(Math.random() * 6), b = 3 + Math.floor(Math.random() * 6);
    window.__gateAnswer = a * b;
    return `<div class="page">
      <div class="gate">
        <h2>الجزء ده للأب والأم</h2>
        <p>الفيديوهات بتفتح على يوتيوب بره التطبيق.<br>حلّ المسألة عشان تفتح.</p>
        <div class="qbox">${a} × ${b} = ؟</div>
        <div class="answer" id="gateAns"></div>
        <div class="keypad">
          ${[1,2,3,4,5,6,7,8,9,0].map(d => `<button data-d="${d}">${d}</button>`).join('')}
          <button data-d="del">⌫</button>
          <button data-d="ok" style="background:#6C5CE7;color:#fff">تم</button>
        </div>
      </div>
    </div>`;
  }
  const cards = CHANNELS.map(c => `
    <div class="chcard">
      ${E(c.emoji)}
      <div style="flex:1"><b>${c.name}</b><span>${c.desc}</span></div>
      <button onclick="openExternal('${c.url}')">افتح</button>
    </div>`).join('');
  return `<div class="page">
    <div class="note">الفيديوهات بتفتح على يوتيوب في المتصفح، مش جوّه التطبيق.</div>
    ${cards}
  </div>`;
}
document.addEventListener('click', ev => {
  const btn = ev.target.closest && ev.target.closest('.keypad button');
  if (!btn) return;
  const ansEl = $('#gateAns'); if (!ansEl) return;
  let val = ansEl.textContent;
  const d = btn.dataset.d;
  if (d === 'del') val = val.slice(0, -1);
  else if (d === 'ok'){
    if (+val === window.__gateAnswer){ STORE.gate = true; toast('اتفتح'); render(); }
    else { toast('الإجابة غلط'); val = ''; }
  } else if (val.length < 3) val += d;
  ansEl.textContent = val;
});

function openExternal(url){
  if (window.KidNative && window.KidNative.openUrl){
    try { window.KidNative.openUrl(url); return; } catch(e) {}
  }
  window.open(url, '_blank', 'noopener');
}

/* ================= عن التطبيق ================= */
function viewAbout(){
  return `<div class="page">
    <div class="about">
      <h2>عالم الأطفال</h2>
      <div class="verline">الإصدار: <span dir="ltr">${APP_VERSION}</span>
        <button class="verbtn" onclick="forceUpdate()">تحقق من تحديث</button></div>
      <p>تطبيق تعليمي للأطفال من ٣ لـ ٦ سنين: حروف عربي وإنجليزي، أرقام، سور قصيرة، وألعاب صغيرة.</p>
      <div class="note" style="margin:12px 0">
        التطبيق ده تعليمي ومساعد بس، ومش بديل عن المدرسة ولا عن متابعة الأب والأم.
      </div>
      <p>مجاني بالكامل، بدون إعلانات، وبدون حساب. بيشتغل أوفلاين بعد أول فتحة، وبيحدّث نفسه لوحده لما يكون فيه نت. بيانات الطفل مش بتطلع من الموبايل، ومفيش أي تتبع.</p>
      <h3>نص القرآن</h3>
      <p>نص المصحف العثماني من مشروع <a href="https://tanzil.net">تنزيل</a>، مستخدم زي ما هو من غير أي تعديل، بترخيص CC BY 3.0.</p>
      <h3>التلاوة</h3>
      <p>بصوت الشيخ مشاري راشد العفاسي، من أرشيف <a href="https://alquran.cloud">Al Quran Cloud</a>.</p>
      <h3>قسم الصلاة والوضوء</h3>
      <p>الخطوات مأخوذة من صفحتي «كيفية الوضوء» و«كيفية الصلاة» على موقع دار الإفتاء المصرية (dar-alifta.org)، ومبسطة للأطفال. الرسومات من تصميم التطبيق نفسه.</p>
      <h3>شخصية لادودو</h3>
      <p>لادودو شخصية من تصميم التطبيق نفسه، مرسومة بالكود خصيصًا ليه — مش صورة من أي مكان ومش مبنية على أي شخصية معروفة.</p>
      <h3>الرسومات والخطوط</h3>
      <p>الصور من <a href="https://github.com/jdecked/twemoji">Twemoji</a> بترخيص CC-BY 4.0. الخطوط: Baloo Bhaijaan 2 و Noto Naskh Arabic بترخيص SIL Open Font License.</p>
      <h3>ملاحظة للأب والأم</h3>
      <p>الصوت بيشتغل بصوت الموبايل العربي لو متاح في الجهاز. جناح الفيديوهات مقفول بمسألة حساب عشان الطفل ما يطلعش على يوتيوب لوحده.</p>
      <h3>تواصل معانا</h3>
      <div class="contact">
        <div class="cname">محمد علي</div>
        <div class="cphone" dir="ltr">01550116711</div>
        <div class="cbtns">
          <button class="bigbtn" onclick="openExternal('https://wa.me/201550116711')">واتساب</button>
        </div>
      </div>
      <p style="margin-top:14px;color:#6E6688;font-size:12.5px">الإصدار 1.0</p>
    </div>
  </div>`;
}

/* ================= الكتابة بالإصبع ================= */
function openTrace(glyph, lang){
  const wrap = document.createElement('div');
  wrap.className = 'tracewrap';
  wrap.innerHTML = `
    <div class="glyph">اكتب بإصبعك: <b style="font-size:44px;color:#6C5CE7">${glyph}</b></div>
    <canvas id="trace" width="640" height="640" style="width:300px;height:300px"></canvas>
    <div class="tracebar">
      <button class="bigbtn" id="tclear">${E('refresh')} امسح</button>
      <button class="bigbtn" id="tclose">خلصت</button>
    </div>`;
  document.body.appendChild(wrap);
  const cv = $('#trace', wrap), ctx = cv.getContext('2d');
  const drawGuide = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#EFE8FF';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = lang === 'en' ? '800 430px Baloo, system-ui'
      : (lang === 'num' ? '800 420px Baloo, system-ui' : '800 420px Baloo, "Noto Sans Arabic"');
    ctx.fillText(glyph, cv.width / 2, cv.height / 2 + 20);
  };
  setTimeout(drawGuide, 80);
  let drawing = false;
  const pos = ev => {
    const r = cv.getBoundingClientRect();
    return { x: (ev.clientX - r.left) * cv.width / r.width, y: (ev.clientY - r.top) * cv.height / r.height };
  };
  cv.addEventListener('pointerdown', ev => {
    drawing = true;
    try { cv.setPointerCapture(ev.pointerId); } catch(e){}
    const p = pos(ev); ctx.beginPath(); ctx.moveTo(p.x, p.y);
  });
  cv.addEventListener('pointermove', ev => {
    if (!drawing) return;
    const p = pos(ev);
    ctx.strokeStyle = '#FF6B5A'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineTo(p.x, p.y); ctx.stroke();
  });
  cv.addEventListener('pointerup', () => { drawing = false; });
  cv.addEventListener('pointercancel', () => { drawing = false; });
  $('#tclear', wrap).onclick = drawGuide;
  $('#tclose', wrap).onclick = () => { wrap.remove(); };
}

/* ================= الإقلاع ================= */
function boot(){
  const soundBtn = $('#soundBtn');
  const paintSound = () => { soundBtn.textContent = STORE.sound ? '🔊' : '🔇'; };
  soundBtn.onclick = () => { STORE.sound = !STORE.sound; paintSound(); if (STORE.sound) speak('الصوت شغال', 'ar-EG'); };
  paintSound();
  window.addEventListener('hashchange', () => { stopAudio(); render(); });
  if (window.QURAN_DATA) render();
  else {
    const s = document.createElement('script');
    s.src = 'data/quran.js';
    s.onload = render; s.onerror = render;
    document.head.appendChild(s);
  }
  paintStars();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')){
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  setTimeout(versionCheck, 1200);
  setTimeout(warmCache, 4000);
}
/* تحميل باقي الملفات في الخلفية عشان الأوفلاين يكمل من غير ما يعطّل التحديث */
async function warmCache(){
  try{
    if (localStorage.getItem('warm') === APP_VERSION) return;
    if (!navigator.onLine) return;
    const r = await fetch('prefetch.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const urls = await r.json();
    if (!Array.isArray(urls) || !urls.length) return;
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg || !reg.active) return;
    for (let i = 0; i < urls.length; i += 10) {
      reg.active.postMessage({ type: 'prefetch', urls: urls.slice(i, i + 10) });
      await new Promise(r2 => setTimeout(r2, 400));
    }
    localStorage.setItem('warm', APP_VERSION);
  }catch(e){}
}
async function forceUpdate(){
  try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch(e){}
  try {
    const rs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(rs.map(x => x.unregister()));
  } catch(e){}
  location.replace(location.pathname + '?r=' + Date.now());
}
async function versionCheck(){
  try{
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const j = await r.json();
    if (!j.version || j.version === APP_VERSION) return;
    if (localStorage.getItem('upd:' + j.version)) return;
    localStorage.setItem('upd:' + j.version, '1');
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch(e){}
    try {
      const rs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(rs.map(x => x.unregister()));
    } catch(e){}
    location.replace(location.pathname + '?u=' + encodeURIComponent(j.version) + (location.hash || ''));
  }catch(e){}
}
document.addEventListener('DOMContentLoaded', boot);
