// Каармандардын конструктору.
// МААНИЛҮҮ: бардык кийим-кече "Көркөм реконструкция" — тексттен так ырасталган эмес.
// Чыгарманы окуп, CHARACTERS ичиндеги allow тизмелерин өзүңүз оңдоңуз.
const BODY = '#8d9290';
const shirtP = c => `<path d="M68 112 L132 112 L152 200 L136 205 L130 150 L130 235 L70 235 L70 150 L64 205 L48 200Z" fill="${c}" stroke="#0004"/>`;
const chapanP = c => `<path d="M66 112 L134 112 L156 215 L138 220 L132 170 L136 305 L64 305 L68 170 L62 220 L44 215Z" fill="${c}" stroke="#0004"/><path d="M100 112 V305" stroke="#0005"/>`;
const dressP = c => `<path d="M72 112 L128 112 L150 320 L50 320Z" fill="${c}" stroke="#0004"/>`;
const scarfP = c => `<path d="M70 70 Q70 36 100 36 Q130 36 130 70 L124 100 L100 84 L76 100Z" fill="${c}"/>`;
const bootsP = c => `<path d="M72 330 H98 V385 H64 V372Z M102 330 H128 V372 L136 385 H102Z" fill="${c}"/>`;

// [категория, id, аталышы, svg]
const LIST = [
 ['clothes','sh_white','Ак көйнөк',shirtP('#f1ede2')],
 ['clothes','sh_green','Жашыл көйнөк',shirtP('#4c7a62')],
 ['clothes','sh_blue','Көк көйнөк',shirtP('#4a6a99')],
 ['clothes','sh_red','Бордо көйнөк',shirtP('#8a3040')],
 ['clothes','plain','Жөнөкөй күнүмдүк кийим','<path d="M68 112 L132 112 L146 160 L132 168 L130 215 L70 215 L68 168 L54 160Z" fill="#c9b78f" stroke="#0004"/>'],
 ['clothes','jacket','Куртка',shirtP('#5a5a4a')+'<path d="M100 112 V235" stroke="#0006"/><rect x="76" y="190" width="16" height="10" fill="#0003"/><rect x="108" y="190" width="16" height="10" fill="#0003"/>'],
 ['clothes','vest','Жилет','<path d="M74 112 L92 112 L100 135 L108 112 L126 112 L130 225 L70 225Z" fill="#6f5a3f" stroke="#0004"/>'],
 ['clothes','chapan_a','Чапан (кызгылт-көк)',chapanP('#5b4a8a')],
 ['clothes','chapan_b','Чапан (күрөң)',chapanP('#7b5a3a')],
 ['clothes','coat','Пальто',chapanP('#3f4a55')+'<circle cx="100" cy="150" r="3"/><circle cx="100" cy="180" r="3"/><circle cx="100" cy="210" r="3"/>'],
 ['clothes','dress_a','Кызыл көйнөк (кыздар үчүн)',dressP('#a85a68')],
 ['clothes','dress_b','Көк көйнөк (кыздар үчүн)',dressP('#5a7aa8')],
 ['hats','none','Баш кийимсиз',''],
 ['hats','tubeteika','Такыя','<path d="M74 60 Q100 20 126 60Z" fill="#24402f" stroke="#111"/>'],
 ['hats','kalpak','Ак калпак','<path d="M72 58 Q76 6 100 6 Q124 6 128 58Z" fill="#f4f1e8" stroke="#6f5a3f"/><rect x="70" y="52" width="60" height="9" fill="#111"/>'],
 ['hats','tebetey','Тебетей','<path d="M72 60 Q76 18 100 18 Q124 18 128 60Z" fill="#7b5a3a"/><rect x="70" y="52" width="60" height="12" rx="5" fill="#3b2a1a"/>'],
 ['hats','scarf_red','Кызыл жоолук',scarfP('#7a2231')],
 ['hats','scarf_white','Ак жоолук',scarfP('#efe9da')],
 ['hats','winter','Кулакчын (кышкы баш кийим)','<path d="M70 64 Q70 14 100 14 Q130 14 130 64 L134 100 L122 100 L122 66 L78 66 L78 100 L66 100Z" fill="#6b4a2f"/>'],
 ['shoes','none','Жылаң бут',''],
 ['shoes','simple','Жөнөкөй бут кийим','<rect x="64" y="366" width="34" height="19" rx="6" fill="#5a4630"/><rect x="102" y="366" width="34" height="19" rx="6" fill="#5a4630"/>'],
 ['shoes','boots_black','Кара өтүк',bootsP('#1f1a16')],
 ['shoes','boots_brown','Күрөң өтүк',bootsP('#5a3a1f')],
 ['shoes','felt','Кийиз өтүк (пийма)','<rect x="68" y="318" width="30" height="67" rx="8" fill="#9a9a94"/><rect x="102" y="318" width="30" height="67" rx="8" fill="#9a9a94"/>'],
 ['acc','none','Аксессуарсыз',''],
 ['acc','whip','Камчы','<path d="M150 200 Q175 250 165 330" stroke="#3b2a1a" stroke-width="4" fill="none"/>'],
 ['acc','bag','Сумка','<rect x="40" y="200" width="30" height="30" rx="4" fill="#6f5a3f"/><path d="M45 200 L100 120" stroke="#6f5a3f" stroke-width="3"/>'],
 ['acc','belt','Кур','<rect x="68" y="205" width="64" height="9" fill="#3b2a1a"/><rect x="94" y="203" width="12" height="13" fill="#c9a24a"/>'],
 ['acc','stick','Таяк','<path d="M152 200 V385" stroke="#6f5a3f" stroke-width="6"/>'],
 ['acc','neck','Моюн жоолук','<path d="M82 98 L118 98 L112 118 L100 112 L88 118Z" fill="#7a2231"/>']
];

// Колдонуучу берген сүрөттөмө боюнча кошулган предметтер. Текстен ырасталган эмес.
const USER = [
 ['clothes','telogreika','Телогрейка (пахталуу күрмө)',shirtP('#4a4a3a')+'<path d="M70 150 H130 M70 180 H130 M70 210 H130" stroke="#0004"/>'],
 ['clothes','ton','Тон',chapanP('#6b5a3a')],
 ['clothes','shinel','Шинель',chapanP('#6a6e5a')+'<circle cx="92" cy="150" r="3"/><circle cx="108" cy="150" r="3"/><circle cx="92" cy="185" r="3"/><circle cx="108" cy="185" r="3"/><circle cx="92" cy="220" r="3"/><circle cx="108" cy="220" r="3"/>'],
 ['clothes','gimn','Гимнастёрка',shirtP('#7a7d5a')+'<rect x="92" y="112" width="16" height="40" fill="#0003"/>'],
 ['clothes','sheepskin','Кой терисинен тон',chapanP('#b08a5a')+'<path d="M76 112 Q100 135 124 112" stroke="#f1ede2" stroke-width="8" fill="none"/>'],
 ['hats','tumak','Түлкү тумак','<path d="M70 62 Q72 12 100 12 Q128 12 130 62 L124 66 L76 66Z" fill="#b5602a"/><rect x="68" y="56" width="64" height="12" rx="6" fill="#d98a4a"/>'],
 ['hats','wool','Жүн жоолук',scarfP('#8a6a4a')],
 ['shoes','kirza','Кирза өтүк',bootsP('#2b2a22')],
 ['shoes','konch','Кийиз конч өтүк','<rect x="68" y="300" width="30" height="85" rx="8" fill="#cfc9b8"/><rect x="102" y="300" width="30" height="85" rx="8" fill="#cfc9b8"/>'],
 ['acc','mittens','Мээлей (кол кап)','<ellipse cx="56" cy="212" rx="9" ry="12" fill="#6f5a3f"/><ellipse cx="144" cy="212" rx="9" ry="12" fill="#6f5a3f"/>'],
 ['acc','towel','Бетаарчы (саймалуу)','<rect x="36" y="205" width="14" height="32" fill="#efe9da" stroke="#7a2231"/>'],
 ['acc','cloth_bag','Кездеме баштык','<rect x="136" y="205" width="26" height="30" rx="5" fill="#cbb98f"/>'],
 ['acc','mil_belt','Аскердик кур','<rect x="66" y="203" width="68" height="13" fill="#2b2a22"/><rect x="92" y="202" width="16" height="15" fill="#c9a24a"/>'],
 ['acc','kurjun','Куржун','<rect x="38" y="215" width="22" height="32" fill="#7b5a3a"/><rect x="140" y="215" width="22" height="32" fill="#7b5a3a"/>'],
 ['acc','long_whip','Узун камчы','<path d="M152 200 Q185 260 170 360" stroke="#3b2a1a" stroke-width="4" fill="none"/>']
];
const ITEMS = {clothes:[], hats:[], shoes:[], acc:[]};
LIST.forEach(([c,id,label,svg]) => ITEMS[c].push({id,label,svg,user:false}));
USER.forEach(([c,id,label,svg]) => ITEMS[c].push({id,label,svg,user:true}));
const CATS = [['clothes','Кийимдер'],['hats','Баш кийимдер'],['shoes','Бут кийимдер'],['acc','Аксессуарлар']];
const VIEW = {clothes:'40 100 120 240', hats:'55 0 90 110', shoes:'50 310 100 80', acc:'30 100 150 290'};

// allow — ар бир категорияда ылайыктуу деп эсептелген id'лер (реконструкция)
const SH = ['sh_white','sh_green','sh_blue','sh_red'];
const CHARACTERS = {
  sultanmurat: {name:'Султанмурат',
    allow:{clothes:['telogreika','ton','shinel'], hats:['winter','kalpak'], shoes:['kirza','boots_brown'], acc:['belt','mittens','whip']},
    why:'Султанмурат — айыл баласы, отряддын командири; талаада иштейт, аттар менен алектенет. Телогрейка же тон, кулакчын же калпак, кирза/булгаары өтүк, кур, мээлей жана камчы анын эмгекчил образына ылайык келет.'},
  myrzagul: {name:'Мырзагүл',
    allow:{clothes:['coat','telogreika'], hats:['wool','tumak'], shoes:['boots_brown','felt'], acc:['towel','cloth_bag']},
    why:'Мырзагүл — айылдык окуучу кыз; жөнөкөй, тыкан кийим, жоолук, өтүк же кийиз өтүк, бетаарчы жана кездеме баштык айыл кызынын образына жакын.'},
  tynaliev: {name:'Тыналиев',
    allow:{clothes:['shinel','gimn'], hats:['winter'], shoes:['kirza','boots_black'], acc:['mil_belt','whip','stick']},
    why:'Тыналиев — айылдын жетекчиси; шинель же гимнастёрка, кулакчын, кирза өтүк, аскердик кур жана камчы же таяк жетекчинин расмий образын берет.'},
  nurgazy: {name:'Нургазы таяке',
    allow:{clothes:['sheepskin'], hats:['tumak'], shoes:['konch','felt'], acc:['long_whip','kurjun']},
    why:'Нургазы таяке — айылдагы улуу киши; кой терисинен тон, тумак, кийиз өтүк, камчы жана куржун карыянын, тоо чабанынын образына туура келет.'}
};

let cur = null, look = {}, curCat = 'clothes', lastCat = null;
const $ = id => document.getElementById(id);
const body = () => `<g fill="${BODY}"><circle cx="100" cy="70" r="28"/><rect x="88" y="94" width="24" height="22"/><rect x="68" y="110" width="64" height="125" rx="14"/><rect x="46" y="112" width="20" height="95" rx="9"/><rect x="134" y="112" width="20" height="95" rx="9"/><rect x="70" y="230" width="26" height="150" rx="10"/><rect x="104" y="230" width="26" height="150" rx="10"/></g>`;
const find = (c, id) => ITEMS[c].find(i => i.id === id);

function drawFigure() {
  const layers = ['clothes','shoes','hats','acc'].map(c => {
    const it = find(c, look[c]);
    return it && it.svg ? `<g class="layer ${c === lastCat ? 'new' : ''}">${it.svg}</g>` : '';
  }).join('');
  $('figure').innerHTML = body() + layers;
}
function drawItems() {
  $('cats').innerHTML = CATS.map(([k,l]) => `<button class="${k===curCat?'on':''}" data-c="${k}">${l}</button>`).join('');
  $('items').innerHTML = ITEMS[curCat].map(i => `<button class="ic ${look[curCat]===i.id?'on':''}" data-i="${i.id}">
    <svg viewBox="${VIEW[curCat]}">${body()}${i.svg}</svg><b>${i.label}</b></button>`).join('');
}
function pickCharacter(key) {
  cur = key; look = {}; curCat = 'clothes'; lastCat = null;
  $('builder').hidden = false; $('charName').textContent = CHARACTERS[key].name;
  $('lookResult').className = 'result'; $('lookResult').innerHTML = '';
  document.querySelectorAll('#charPick button').forEach(b => b.classList.toggle('on', b.dataset.k === key));
  drawFigure(); drawItems();
  $('builder').scrollIntoView({behavior:'smooth', block:'start'});
}
$('charPick').innerHTML = Object.entries(CHARACTERS).map(([k,c]) => `<button data-k="${k}">${c.name}</button>`).join('');
$('charPick').onclick = e => { if (e.target.dataset.k) pickCharacter(e.target.dataset.k); };
$('cats').onclick = e => { if (e.target.dataset.c) { curCat = e.target.dataset.c; drawItems(); } };
$('items').onclick = e => {
  const b = e.target.closest('.ic'); if (!b) return;
  look[curCat] = b.dataset.i; lastCat = curCat; drawFigure(); drawItems();
};
$('resetLook').onclick = () => { look = {}; lastCat = null; $('lookResult').className = 'result'; $('lookResult').innerHTML = ''; drawFigure(); drawItems(); };
$('checkLook').onclick = () => {
  const c = CHARACTERS[cur], r = $('lookResult');
  const missing = CATS.filter(([k]) => !look[k]).map(([,l]) => l);
  if (missing.length) { r.className = 'result bad'; r.innerHTML = `<b>Алгач бардык категорияларды тандаңыз:</b> ${missing.join(', ')}.`; return; }
  const wrong = CATS.filter(([k]) => !c.allow[k].includes(look[k]));
  if (!wrong.length) {
    r.className = 'result ok';
    r.innerHTML = `<b>Туура!</b><p>${c.why}</p>`;
  } else {
    r.className = 'result bad';
    r.innerHTML = `<b>Туура эмес, кайра аракет кылып көр!</b><ul>${wrong.map(([k,l]) =>
      `<li><b>${l}:</b> «${find(k, look[k]).label}» — бул каармандын ролуна же сүрөттөмөсүнө ылайык келбейт.</li>`).join('')}</ul>`;
  }
};

// Туура жооптор менен калкып чыгуучу тизме
const modal = $('answerModal');
$('showAnswer').onclick = () => {
  if (!cur) { alert('Алгач каарманды тандаңыз.'); return; }
  const c = CHARACTERS[cur];
  $('modalTitle').textContent = c.name + ' — туура жооптор';
  $('modalBody').innerHTML = CATS.map(([k,l]) =>
    `<h4>${l}</h4><ul>${c.allow[k].map(id => `<li>${find(k,id).label}</li>`).join('')}</ul>`).join('');
  modal.hidden = false;
};
const closeModal = () => { modal.hidden = true; };
$('closeModal').onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
