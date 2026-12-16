/* Zinc Farm — UI preview logic (mirror โครงสร้าง UI ใน Dkdj.lua)
   · 7 แท็บชื่อตรงระบบจริง  · stagger fade-in ตอนสลับหน้า  · ripple ตอนกดปุ่ม */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = (n, cls = '') => `<i data-icon="${n}" class="${cls}"></i>`;
function hydrate(root = document) {
  $$('[data-icon]', root).forEach(el => {
    if (el.dataset.done) return;
    const svg = LUCIDE[el.dataset.icon];
    if (svg) el.innerHTML = `<svg viewBox="0 0 24 24">${svg}</svg>`;
    el.dataset.done = '1';
  });
}

/* ---------------- tabs (ชื่อตรงระบบ: แดชบอร์ด/ฟาร์ม/ผลปีศาจ/อัพสเตตัส/วาร์ป/โค้ด/ตั้งค่า) ---------------- */
const TABS = [
  { id: 'dashboard', label: 'แดชบอร์ด',  ico: 'layout-dashboard', sep: true },
  { id: 'farm',      label: 'ฟาร์ม',     ico: 'swords',          sep: true },
  { id: 'fruit',     label: 'ผลปีศาจ',   ico: 'sparkles' },
  { id: 'stats',     label: 'อัพสเตตัส', ico: 'trending-up' },
  { id: 'teleport',  label: 'วาร์ป',     ico: 'map-pin',         sep: true },
  { id: 'codes',     label: 'โค้ด',      ico: 'gift' },
  { id: 'settings',  label: 'ตั้งค่า',    ico: 'settings' },
];
const tabsEl = $('#tabs');
TABS.forEach(t => {
  if (t.sep) tabsEl.insertAdjacentHTML('beforeend', '<span class="tab-sep"></span>');
  const b = document.createElement('button');
  b.className = 'tab' + (t.id === 'dashboard' ? ' active' : '');
  b.dataset.tab = t.id;
  b.innerHTML = icon(t.ico) + `<span>${t.label}</span>`;
  b.onclick = () => selectTab(t.id);
  tabsEl.appendChild(b);
});

/* ---------------- shared builders ---------------- */
const select = (label, options, onPick) => `
  <div class="select" data-select>
    <button class="select-btn" type="button"><span class="sel-label">${label}</span>${icon('chevron-down')}</button>
    <div class="select-menu">${options.map(o => `<button type="button" class="${o === label ? 'on' : ''}">${o}</button>`).join('')}</div>
  </div>`;
const card = (title, ico, right, note = '') => `
  <div class="card">
    <div class="c-title">${ico ? icon(ico) : ''}${title}</div>
    <div class="c-right">${note ? `<span class="c-note">${note}</span>` : ''}${right}</div>
  </div>`;
const toggle = (on = false) => `<button type="button" class="toggle ${on ? 'on' : ''}" aria-pressed="${on}"></button>`;
const stat = (ico, label, value, suffix = '', cls = '') => `
  <div class="stat ${cls}">
    <div class="s-top">${icon(ico)}<span>${label}</span></div>
    <div class="s-val">${value}${suffix ? `<small>${suffix}</small>` : ''}</div>
  </div>`;
const section = (title, ico = 'play') => `
  <div class="section">
    ${icon(ico, ico === 'play' ? 'tri' : 'sec-ico')}
    <h2>${title}</h2>
    <button class="chev-btn" type="button" title="พับ / กาง">${icon('chevron-down')}</button>
  </div>`;
const page = (title, sub, body) => `<div class="page"><h1>${title}</h1><div class="sub">${sub}</div>${body}</div>`;
const sliderCard = (title, val, pct, note = '') => `
  <div class="card slider-card">
    <div class="sl-head"><div class="c-title">${title}${note ? `<span class="c-note" style="margin-left:8px">${note}</span>` : ''}</div><span class="sl-val">${val}</span></div>
    <div class="slider" data-pct="${pct}"><div class="fill" style="width:${pct}%"></div><div class="knob" style="left:${pct}%"></div></div>
  </div>`;
const actionRow = (title, desc, btn) => `
  <div class="card">
    <div class="c-title">${title}<span class="c-note">${desc}</span></div>
    <div class="c-right"><button class="btn pink" type="button">${btn}</button></div>
  </div>`;

/* ---------------- pages (ตรงกับหน้าใน Dkdj.lua) ---------------- */
const PAGES = {
  dashboard: () => {
    const hero = `
      <div class="hero">
        <div class="hero-glow"></div>
        <img class="hero-logo" src="lrapx_logo.png" alt="LrapX Store">
        <div class="hero-brand">
          <div class="wm">${'LRAPX'.split('').map((c, i) => `<b style="--i:${i}">${c}</b>`).join('')}</div>
          <div class="hero-row"><span class="farm-badge">STORE</span><span class="hero-tag">UI v0.2 · Farm-premium · ฟอนต์เวกเตอร์วาดเอง</span></div>
          <div class="hero-hint">คลิกชื่อค่ายเพื่อให้มันเด้ง!</div>
        </div>
      </div>`;
    const stats = [
      stat('activity', 'สถานะ', 'กำลังฟาร์ม', 'อัปเดตสด', 'live'),
      stat('coins', 'รายได้', '$20,199', '$3,200/ชม.'),
      stat('clock', 'เวลาเล่น', '1:24:07'),
      stat('trending-up', 'เลเวล', '2,450'),
      stat('clipboard-list', 'เควส', 'Bandit', 'Lv 1-9'),
      stat('gauge', 'ความคืบหน้า', '128/200'),
      stat('target', 'บอส', 'พร้อมแล้ว'),
      stat('arrow-up-right', 'เงิน / ชม.', '$3,200'),
      stat('wallet', 'กำไรเซสชัน', '+$4,120', 'เซสชันนี้'),
      stat('candy', 'แคนดี้', '36'),
      stat('zap', 'มาสเตอรี่', 'ระดับ 3', 'Mastery'),
      stat('fish', 'ผลในแมพ', '3', 'ลูกในแมพ'),
    ].join('');
    return page('แดชบอร์ด', 'สถานะ / สถิติ / เริ่มฟาร์ม',
      hero + section('ฟาร์ม') + `<div class="section-body">
        ${card('เลือกฟาร์ม', '', select('Blox Fruit', ['Melee', 'Sword', 'Gun', 'Blox Fruit']))}
        ${card('เริ่มฟาร์ม', '', toggle(true), 'Auto Farm')}
        <div class="stat-grid">${stats}</div>
      </div>`);
  },

  farm: () => page('ฟาร์ม', 'ตั้งค่าและควบคุมออโต้ฟาร์ม',
    section('ฟาร์ม') + `<div class="section-body">
      <div class="row-2">
        <div class="mini"><h3>${icon('activity')}LIVE STATUS</h3>
          <p>Status · กำลังฟาร์ม</p><p>Quest · Bandit (Lv 1-9)</p><p>Progress · 128/200</p><p>Level · 2,450</p><p>Boss · พร้อมแล้ว</p></div>
        <div class="mini"><h3>${icon('gauge')}MASTERY STATUS</h3><p class="big">เปิดอยู่</p>
          <p>Blox Fruit · ใช้สกิล · Switch at HP 35%</p></div>
      </div>
      ${card('Auto Farm', '', toggle(true), 'ฟาร์มตามเควสอัตโนมัติ')}
      ${card('Boss Priority', '', toggle(true), 'บอสเกิดก่อน')}
      ${card('Quest Selector', '', select('Auto (ตามเลเวล)', ['Auto (ตามเลเวล)', 'Bandit · Lv 1-9', 'Monkey · Lv 10-29', 'Gorilla · Lv 15-29']))}
      ${card('Weapon', '', select('Blox Fruit', ['Melee', 'Sword', 'Gun', 'Blox Fruit']), 'ตรงกับ ToolTip')}
      ${card('Mastery Farm', '', toggle(true))}
      ${card('Mastery Weapon', '', select('Blox Fruit', ['Blox Fruit', 'Sword', 'Melee']))}
      ${sliderCard('Switch at HP', '35%', 35, '10-80%')}
      <div class="mini"><h3>${icon('sparkles')}Fruit Skills</h3><p>สกิลผลปีศาจที่จะกด</p>
        <div class="chips"><button class="chip on">Z</button><button class="chip on">X</button><button class="chip on">C</button><button class="chip on">V</button><button class="chip">F</button></div></div>
      ${sliderCard('Skill Delay', '0.30s', 20, '0.1-1s')}
      <div class="mini"><h3>${icon('sparkles')}FRUIT SCAN</h3><p>God's Chalice · M1 · สกิล Z X C V F<br>พ้อย · ดาเมจที่วัดได้ · อัปเดตอัตโนมัติ</p></div>
    </div>`),

  fruit: () => page('ผลปีศาจ', 'ESP ผลปีศาจ · วาร์ปไปเก็บ · สุ่มผล',
    section('ผลปีศาจ') + `<div class="section-body">
      ${card('แสดง ESP ผล', '', toggle(true), 'ชื่อ + ระยะ + ไฮไลต์')}
      ${card('เก็บอัตโนมัติ', '', toggle(false), 'หยุดฟาร์มชั่วคราว')}
      ${card('สุ่มผลอัตโนมัติ', '', toggle(false))}
      ${sliderCard('Roll Interval', '30s', 10, '5-300s')}
      ${actionRow('Collect Now', 'วาร์ปไปเก็บผลที่ใกล้สุดทันที', 'Go')}
      ${actionRow('Roll Now', 'สุ่มผลปีศาจ 1 ครั้ง', 'Roll')}
    </div>`),

  stats: () => page('อัพสเตตัส', 'เลือกได้หลายสถานะพร้อมกัน บันทึกอัตโนมัติ',
    section('สถานะ') + `<div class="section-body">
      <div class="mini"><h3>${icon('trending-up')}Stats</h3><p>แต้มจะถูกอัพให้ทุกสถานะที่เลือก</p>
        <div class="chips"><button class="chip on">Melee</button><button class="chip on">Defense</button><button class="chip">Sword</button><button class="chip">Gun</button><button class="chip on">Blox Fruit</button></div></div>
    </div>`),

  teleport: () => page('วาร์ป', 'วาร์ปไปเกาะต่าง ๆ และ NPC อีเว้น',
    section('ตำแหน่ง') + `<div class="section-body">
      ${card('วาร์ปไปเกาะ', '', select('Middle Town', ['Middle Town', 'Jungle', 'Desert', 'Prison', 'Magma Village', 'Fountain City']))}
      ${card('วาร์ปไป NPC อีเว้น', '', select('Magic Elf', ['Magic Elf', 'Santa', 'Snowman', 'Reindeer']))}
      <div class="row-2">
        <div class="mini"><h3>${icon('map-pin')}ISLANDS</h3><p class="big">15 แห่ง</p><p>แตะชื่อเกาะเพื่อวาร์ปทันที</p></div>
        <div class="mini"><h3>${icon('candy')}แคนดี้</h3><p class="big">36</p><p>วาร์ปไปหาแคนดี้ / NPC แลกของ</p></div>
      </div>
    </div>`),

  codes: () => page('โค้ด', 'ใส่โค้ดรางวัลอัตโนมัติ (เฉพาะเกมที่เล่นอยู่)',
    section('โค้ดรางวัล') + `<div class="section-body">
      <div class="mini"><h3>${icon('gift')}STATUS</h3><p class="big">GAME: Blox Fruits</p><p>ส่งแล้ว 12 / 14 โค้ด</p></div>
      ${card('Auto Redeem', '', toggle(true), 'ส่งโค้ดอัตโนมัติทุกครั้งที่รัน')}
      ${actionRow('Scan Game', 'สแกนหาโค้ดในโมดูลของเกมนี้', 'Scan')}
      ${actionRow('Redeem All', 'ส่งทุกโค้ดในลิสต์ใหม่อีกรอบ', 'Redeem')}
      ${card('Add Code', '', '<button class="btn pink" type="button">Add</button>', 'พิมพ์โค้ดแล้วส่งทันที')}
    </div>`),

  settings: () => page('ตั้งค่า', 'ปรับค่าการลอยและความเร็วการโจมตี',
    section('ทั่วไป') + `<div class="section-body">
      ${sliderCard('Hover Height', '10 studs', 41, '3-20')}
      ${sliderCard('Attack Delay', '0.10s', 11, '0.05-0.5s')}
      <div class="mini"><h3>${icon('circle-help')}ปุ่มลัด</h3>
        <p>Right Ctrl = ซ่อน/แสดง · ไฟแดง = ปิด · ไฟเหลือง = ย่อเป็นแถบ · ไฟเขียว = ขยาย</p>
        <div style="margin-top:12px;display:flex;gap:8px"><button class="btn pink" type="button">บันทึกค่า</button><button class="btn ghost" type="button">รีเซ็ต</button></div>
      </div>
    </div>`),
};

/* ---------------- render / interactions ---------------- */
const content = $('#content');
let current = 'dashboard';
function selectTab(id) {
  current = id;
  $$('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  content.innerHTML = PAGES[id]();
  hydrate(content);
  bind(content);
  // stagger fade-in : แต่ละบล็อกค่อย ๆ โผล่เป็นคลื่น
  $$('.page > *').forEach((el, i) => el.style.setProperty('--d', 40 + i * 55));
  content.scrollTop = 0;
}
function bind(root) {
  $$('.toggle', root).forEach(t => t.onclick = () => {
    t.classList.toggle('on');
    t.setAttribute('aria-pressed', t.classList.contains('on'));
    syncStatus();
  });
  $$('[data-select]', root).forEach(s => {
    const btn = $('.select-btn', s), label = $('.sel-label', s);
    btn.onclick = e => { e.stopPropagation(); $$('.select.open').forEach(o => { if (o !== s) o.classList.remove('open'); }); s.classList.toggle('open'); };
    $$('.select-menu button', s).forEach(o => o.onclick = () => {
      label.textContent = o.textContent;
      $$('.select-menu button', s).forEach(x => x.classList.remove('on'));
      o.classList.add('on');
      s.classList.remove('open');
    });
  });
  $$('.section', root).forEach(sec => {
    $('.chev-btn', sec).onclick = () => sec.classList.toggle('collapsed');
  });
  $$('.seg button', root).forEach(b => b.onclick = () => {
    $$('button', b.parentElement).forEach(x => x.classList.remove('on'));
    b.classList.add('on');
  });
  $$('.chip', root).forEach(c => c.onclick = () => c.classList.toggle('on'));
  $$('.slider', root).forEach(s => {
    const fill = $('.fill', s), knob = $('.knob', s), val = s.closest('.card').querySelector('.sl-val');
    let pct = +s.dataset.pct;
    const apply = e => {
      const r = s.getBoundingClientRect();
      pct = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
      fill.style.width = pct + '%'; knob.style.left = pct + '%';
      if (val) {
        const old = val.textContent;
        const num = Math.round(pct / 2);
        if (old.includes('%')) val.textContent = num + '%';
        else if (old.includes('s')) val.textContent = (num / 10).toFixed(2) + 's';
        else if (old.includes('stud')) val.textContent = num + ' studs';
        else val.textContent = String(num);
      }
    };
    s.onpointerdown = e => { s.setPointerCapture(e.pointerId); apply(e); s.onpointermove = apply; };
    s.onpointerup = () => { s.onpointermove = null; };
  });
}
document.addEventListener('click', () => $$('.select.open').forEach(s => s.classList.remove('open')));

/* คลิกชื่อค่าย : ตัวอักษรกระโดดเป็นคลื่น */
document.addEventListener('click', e => {
  const wm = e.target.closest('.wm');
  if (!wm) return;
  $$('b', wm).forEach((b, i) => setTimeout(() => {
    b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump');
    setTimeout(() => b.classList.remove('jump'), 640);
  }, i * 75));
});

/* ripple : คลิกปุ่มใดก็มีวงกระจายชมพูจากจุดที่กด */
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.tab,.toggle,.btn,.seg button,.select-btn,.chev-btn,.chip,.wm');
  if (!b) return;
  const r = b.getBoundingClientRect();
  const d = Math.max(r.width, r.height) * 1.7;
  const s = document.createElement('span');
  s.className = 'rdg';
  s.style.width = s.style.height = d + 'px';
  s.style.left = (e.clientX - r.left) + 'px';
  s.style.top = (e.clientY - r.top) + 'px';
  b.appendChild(s);
  setTimeout(() => s.remove(), 520);
});

/* header */
$('#searchBtn').onclick = () => { $('#searchInput').classList.toggle('open'); if ($('#searchInput').classList.contains('open')) $('#searchInput').focus(); };
$('#searchInput').oninput = e => {
  const q = e.target.value.toLowerCase().trim();
  $$('.tab').forEach(b => b.style.display = !q || b.textContent.toLowerCase().includes(q) ? '' : 'none');
  $$('.tab-sep').forEach(s => s.style.display = q ? 'none' : '');
};
$('#lightRed').onclick = () => $('#confirm').classList.add('show');
$('#lightYellow').onclick = () => {
  $('#win').classList.add('hidden');
  setTimeout(() => { $('#win').style.display = 'none'; $('#pill').classList.add('show'); }, 260);
};
$('#lightGreen').onclick = () => $('#win').classList.toggle('large');
$('#pill').onclick = () => {
  $('#pill').classList.remove('show');
  $('#win').style.display = 'flex';
  requestAnimationFrame(() => $('#win').classList.remove('hidden'));
};
$('#confirmCancel').onclick = () => $('#confirm').classList.remove('show');
$('#confirmOk').onclick = () => { $('#confirm').classList.remove('show'); $('#win').style.display = 'none'; toast('ปิดสคริปต์แล้ว — รันโหลดสตริงใหม่เพื่อกลับมาใช้'); };
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { $('#confirm').classList.remove('show'); $$('.select.open').forEach(s => s.classList.remove('open')); }
  if (e.code === 'ControlRight') {
    e.preventDefault();
    const w = $('#win');
    if (w.style.display === 'none') { w.style.display = 'flex'; requestAnimationFrame(() => w.classList.remove('hidden')); }
    else { w.classList.add('hidden'); setTimeout(() => { if (w.classList.contains('hidden')) w.style.display = 'none'; }, 250); }
  }
});

/* sparkles */
const sparkHost = $('#sparkles');
[[33, 4], [45, 10], [61, 3], [72, 9], [18, 7], [52, 6], [86, 5], [8, 4], [40, 13], [67, 12]].forEach(([x, y], i) => {
  const s = document.createElement('span');
  s.className = 'spark';
  s.style.left = x + '%'; s.style.top = (y * 8 + 18) + 'px';
  s.style.animationDelay = (i * 0.37) + 's';
  s.style.transform = `scale(${(0.6 + (i % 4) * 0.22).toFixed(2)})`;
  sparkHost.appendChild(s);
});

/* footer live status */
function syncStatus() {
  const on = $$('.toggle.on').length > 0;
  $('#hiddenLabel').textContent = on ? 'Farming' : 'Hidden';
  $('#statusDot').classList.toggle('on', on);
  $('#pillStatus').textContent = on ? 'FARMING' : 'IDLE';
  $('#pillDot').style.background = on ? 'var(--green)' : '#3a383d';
}
let money = 20199;
setInterval(() => {
  money += Math.floor(Math.random() * 40);
  const el = $$('.stat')[1];
  if (el && current === 'dashboard') $('.s-val', el).innerHTML = '$' + money.toLocaleString() + '<small>$3,200/ชม.</small>';
  $('#lvl').textContent = 'Lv. ' + (2450 + Math.floor(Math.random() * 2)).toLocaleString();
}, 2200);
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

hydrate(document);
selectTab('dashboard');
syncStatus();
