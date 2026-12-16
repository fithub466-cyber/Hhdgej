/* Zinc Farm — UI preview logic (mirror ของโครงสร้าง UI ใน Dkdj.lua) */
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

/* ---------------- tabs ---------------- */
const TABS = [
  { id: 'dashboard', label: 'แดชบอร์ด', ico: 'layout-dashboard', sep: true },
  { id: 'atm',       label: 'ตู้ ATM',   ico: 'landmark' },
  { id: 'quest',     label: 'งานประจำ',  ico: 'clipboard-list' },
  { id: 'fish',       label: 'ตกปลา',    ico: 'fish' },
  { id: 'plant',      label: 'ปลูกผัก',   ico: 'sprout' },
  { id: 'rotate',     label: 'หมุนงาน',   ico: 'refresh-cw', sep: true },
  { id: 'general',    label: 'ทั่วไป',    ico: 'file-text' },
  { id: 'settings',   label: 'ตั้งค่า',    ico: 'settings' },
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
const select = (label, options, onPick) => {
  const id = 'sel' + Math.random().toString(36).slice(2, 8);
  return `<div class="select" data-select>
    <button class="select-btn" type="button"><span class="sel-label">${label}</span>${icon('chevron-down')}</button>
    <div class="select-menu">${options.map(o => `<button type="button" class="${o === label ? 'on' : ''}">${o}</button>`).join('')}</div>
  </div>`;
};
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
const section = (title, ico = 'play', extra = '') => `
  <div class="section">
    ${icon(ico, ico === 'play' ? 'tri' : 'sec-ico')}
    <h2>${title}</h2>
    <button class="chev-btn" type="button" title="พับ / กาง">${icon('chevron-down')}</button>
  </div>`;
const page = (title, sub, body) => `<div class="page"><h1>${title}</h1><div class="sub">${sub}</div>${body}</div>`;
const sliderCard = (title, val, pct) => `
  <div class="card slider-card">
    <div class="sl-head"><div class="c-title">${title}</div><span class="sl-val">${val}</span></div>
    <div class="slider" data-pct="${pct}"><div class="fill" style="width:${pct}%"></div><div class="knob" style="left:${pct}%"></div></div>
  </div>`;

/* ---------------- pages ---------------- */
const PAGES = {
  dashboard: () => {
    const stats = [
      stat('activity', 'สถานะ', 'กำลังฟาร์ม', 'ดปปลา', 'live'),
      stat('trending-up', 'รายได้', '$20,199', '$3,200/ชม.'),
      stat('landmark', 'ฝากแล้ว', '$17,000'),
      stat('wallet', 'ตู้ ATM', '0', '0 ลับเหลอ · 0 ลุล'),
      stat('gauge', 'การโรง', '0', 'ดูแล้ว'),
      stat('box', 'จัดของขึ้นชั้น', '0', 'เดิมแล้ว · 0 ลับเหลอ'),
      stat('zap', 'พ่อครัวร้านสเต็ก', '0', 'สมบูรณ์ · 0 ลับเหลอ'),
      stat('fish', 'ตกปลา', '155', 'ขาย 155 · เหยื่อ 12'),
      stat('skull', 'ตาย', '0', '0 โบนัส · 0 อื่นๆ'),
      stat('circle-dollar-sign', 'เงินหายตอนตาย', '$0', 'เงินสด $0'),
      stat('shopping-bag', 'ซื้อของ', '$240'),
      stat('sprout', 'ปลูกผัก (สุทธิ)', '$1,120', 'เก็บแล้ว 18'),
    ].join('');
    return page('แดชบอร์ด', 'สถานะ / สถิติ / เริ่มฟาร์ม',
      section('ฟาร์ม') + `<div class="section-body">
        ${card('เลือกฟาร์ม', '', select('ตกปลา', ['ตกปลา', 'ปลูกผัก', 'งานประจำ', 'ตู้ ATM', 'หมุนงาน']))}
        ${card('เริ่มฟาร์ม', '', toggle(true))}
        <div class="stat-grid">${stats}</div>
      </div>`);
  },

  atm: () => page('ตู้ ATM', 'แอคตู้ ATM',
    section('ตูลแฮก', 'landmark') + `<div class="section-body">
      ${card('ซื้อทุลอัตโนมัติ', '', toggle(true))}
      ${card('รุ่นทุล', '', select('พื้นฐาน', ['พื้นฐาน', 'มาตรฐาน', 'พรีเมียม', 'สูงสุด']))}
      ${sliderCard('ซื้อครั้งละ', '5', 30)}
      <div class="divider-row">${icon('hourglass')}ตอนไม่มีตู้ว่าง
        <button class="chev-btn" type="button">${icon('chevron-down')}</button></div>
      ${card('ทำงานอื่นไปก่อน', '', toggle(true))}
      <div class="seg-row"><span>งาน</span><div class="seg">
        <button type="button" class="on">การโรง</button>
        <button type="button">จัดของ</button>
        <button type="button">พ่อครัว</button>
      </div></div>
    </div>`),

  quest: () => page('งานประจำ', 'เควส / เป้าหมาย / ความคืบหน้า',
    section('เควสปัจจุบัน', 'clipboard-list') + `<div class="section-body">
      ${card('รับเควสอัตโนมัติ', '', toggle(true), 'ตามเลเวล')}
      ${card('เลือกเควส', '', select('Auto (ตามเลเวล)', ['Auto (ตามเลเวล)', 'Bandit · Lv 1-9', 'Monkey · Lv 10-29', 'Gorilla · Lv 15-29', 'Pirate · Lv 30-59']))}
      ${sliderCard('สลับอาวุธเมื่อเลือดเหลือ', '35%', 35)}
      <div class="row-2">
        <div class="mini"><h3>${icon('target')}เป้าหมาย</h3><p class="big">God's Guard</p><p>ความคืบหน้า 128 / 200 · Lv 2,450</p></div>
        <div class="mini"><h3>${icon('swords')}บอส</h3><p class="big">พร้อมแล้ว</p><p>บอสเกาะนี้เกิดแล้ว · ให้ความสำคัญก่อน</p></div>
      </div>
    </div>`),

  fish: () => page('ตกปลา', 'ESP ผลปีศาจ · วาร์ปไปเก็บ · สุ่มผล',
    section('ผลปีศาจ', 'fish') + `<div class="section-body">
      ${card('แสดง ESP ผล', '', toggle(true), 'ชื่อ + ระยะ + ไฮไลต์')}
      ${card('เก็บอัตโนมัติ', '', toggle(false), 'หยุดฟาร์มชั่วคราว')}
      ${card('สุ่มผลอัตโนมัติ', '', toggle(false))}
      ${sliderCard('เว้นระหว่างสุ่ม', '30s', 12)}
      <div class="row-2">
        <div class="mini"><h3>${icon('sparkles')}สแกนผล</h3><p>มาส · M1 · สกิล Z X C V F<br>พ้อย · ดาเมจที่วัดได้</p></div>
        <div class="mini"><h3>${icon('fish')}พบในแมพ</h3><p class="big">3 ลูก</p><p>อัปเดตแบบเรียลไทม์</p></div>
      </div>
    </div>`),

  plant: () => page('ปลูกผัก', 'แปลง / เมล็ด / เก็บเกี่ยว',
    section('แปลงผัก', 'sprout') + `<div class="section-body">
      ${card('ปลูกอัตโนมัติ', '', toggle(true))}
      ${card('ชนิดเมล็ด', '', select('แตงโม', ['แตงโม', 'มะเขือเทศ', 'แครอท', 'ฟักทอง']))}
      ${card('เก็บเกี่ยวอัตโนมัติ', '', toggle(true))}
      <div class="mini"><h3>${icon('box')}กระถาง</h3><p>เลือกกระถางที่ต้องการจัดการ</p>
        <div class="chips"><button class="chip on">ทั้งหมด</button><button class="chip">กระถาง 1</button><button class="chip">กระถาง 2</button><button class="chip">กระถาง 3</button></div></div>
    </div>`),

  rotate: () => page('หมุนงาน', 'สลับเซิร์ฟเวอร์ / วาร์ป / ตำแหน่ง',
    section('ตำแหน่ง', 'refresh-cw') + `<div class="section-body">
      ${card('หมุนเซิร์ฟเวอร์อัตโนมัติ', '', toggle(false), 'cooldown 60 วิ')}
      ${card('วาร์ปไปเกาะ', '', select('Middle Town', ['Middle Town', 'Jungle', 'Desert', 'Prison', 'Magma Village', 'Fountain City']))}
      ${card('วาร์ปไป NPC อีเว้น', '', select('Magic Elf', ['Magic Elf', 'Santa', 'Snowman', 'Reindeer']))}
      <div class="row-2">
        <div class="mini"><h3>${icon('map-pin')}เกาะทั้งหมด</h3><p class="big">15 แห่ง</p><p>แตะชื่อเกาะเพื่อวาร์ปทันที</p></div>
        <div class="mini"><h3>${icon('clock')}สถานะ</h3><p class="big">พร้อมวาร์ป</p><p>ต้องปิด Auto Farm ก่อน</p></div>
      </div>
    </div>`),

  general: () => page('ทั่วไป', 'โค้ด / ของรางวัล / ข้อมูลเกม',
    section('โค้ดรางวัล', 'gift') + `<div class="section-body">
      ${card('ส่งโค้ดอัตโนมัติ', '', toggle(true))}
      ${card('เพิ่มโค้ด', '', '<button class="btn pink" type="button">Add</button>', 'พิมพ์โค้ดแล้วส่งทันที')}
      <div class="row-2">
        <div class="mini"><h3>${icon('check')}ส่งแล้ว</h3><p class="big">12 / 14</p><p>สแกนโค้ดจากโมดูลของเกมนี้</p></div>
        <div class="mini"><h3>${icon('activity')}เกม</h3><p class="big">Blox Fruits</p><p>ตรวจจับชื่อเกมอัตโนมัติ</p></div>
      </div>
    </div>`),

  settings: () => page('ตั้งค่า', 'ปรับค่าการลอย / ความเร็ว / การแสดงผล',
    section('ทั่วไป', 'sliders-horizontal') + `<div class="section-body">
      ${sliderCard('ความสูงเหนือหัวมอน', '10 studs', 40)}
      ${sliderCard('เว้นระหว่างการโจมตี', '0.10s', 12)}
      ${card('ซ่อน/แสดง UI ด้วย Right Ctrl', '', toggle(true))}
      ${card('ความเร็วเดิน', '', select('20', ['16', '20', '28', '32']))}
      <div class="mini"><h3>${icon('circle-help')}คำแนะนำ</h3>
        <p>ไฟแดง = ปิดสคริปต์ · ไฟเหลือง = ย่อเป็นแถบ · ไฟเขียว = ขยายหน้าต่าง<br>แถบย่อลากย้ายตำแหน่งได้</p>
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
  $$('.divider-row .chev-btn', root).forEach(b => b.onclick = () => {
    const n = b.parentElement.nextElementSibling;
    if (n && n.classList.contains('card')) n.style.display = n.style.display === 'none' ? '' : 'none';
    b.style.transform = b.style.transform ? '' : 'rotate(-90deg)';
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
[[33,4],[45,10],[61,3],[72,9],[18,7],[52,6],[86,5],[8,4],[40,13],[67,12]].forEach(([x, y], i) => {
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
