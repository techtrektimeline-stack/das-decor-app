// Das Decor App — Step 1 (Spec Section 10: Login & Roles, Inventory, Events, Pricing)
// Amharic-first PWA with optional English, zero build step, Supabase-ready.

const STORE_KEY = 'dasdecor_v2';
const AUTH_KEY = 'dasdecor_auth';
const LANG_KEY = 'dasdecor_lang';

const CFG = window.DAS_CONFIG || { SUPABASE_URL: '', SUPABASE_ANON_KEY: '' };
const HAS_SB = Boolean(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);

const CATEGORIES = [
  ['chairs', 'ወንበር', 'Chairs'],
  ['tables', 'ጠረጴዛ', 'Tables'],
  ['drapes', 'መጋረጃ', 'Drapes'],
  ['flowers', 'አበባ', 'Flowers'],
  ['lights', 'መብራት', 'Lights'],
  ['stage', 'መድረክ', 'Stage'],
  ['other', 'ሌላ', 'Other']
];

const EVENT_TYPES = [
  ['wedding', 'ሰርግ', 'Wedding'],
  ['party', 'ድግስ', 'Party'],
  ['engagement', 'ጋብቻ ዝግጅት', 'Engagement'],
  ['funeral', 'ሀዘን / መታሰቢያ', 'Funeral / Memorial'],
  ['other', 'ሌላ', 'Other']
];

const CHANNELS = [
  ['telegram', 'ቴሌግራም', 'Telegram'],
  ['phone', 'ስልክ', 'Phone'],
  ['whatsapp', 'ዋትስአፕ', 'WhatsApp']
];

const DEFAULT_ZONES = [
  { id: 'z1', name: 'ቅርብ (0-5 ኪ.ሜ)', price: 1500 },
  { id: 'z2', name: 'መካከለኛ (5-15 ኪ.ሜ)', price: 3000 },
  { id: 'z3', name: 'ሩቅ (15+ ኪ.ሜ)', price: 5000 }
];

const I18N = {
  am: {
    sub: 'የዝግጅት ማስዋቢያ',
    navEvents: 'ዝግጅቶች',
    navItems: 'እቃዎች',
    navTeam: 'ቡድን',
    navMore: 'ቅንብር',
    birr: 'ብር',
    newEvent: '+ አዲስ ዝግጅት',
    addItem: 'እቃ ጨምር',
    editItem: 'እቃ ቀይር',
    saveItem: 'እቃውን አስቀምጥ',
    deleteItem: 'እቃውን ሰርዝ',
    itemName: 'የእቃ ስም',
    category: 'ምድብ',
    qty: 'ጠቅላላ ብዛት',
    unitPrice: 'የአንዱ ዋጋ (ብር)',
    notes: 'ማስታወሻ (አማራጭ)',
    photo: 'ፎቶ (አማራጭ)',
    edit: 'ቀይር',
    delete: 'ሰርዝ',
    saveEvent: 'ዝግጅቱን አስቀምጥ',
    cancel: 'ተመለስ',
    client: 'የደንበኛ ስም',
    phone: 'ስልክ (ለምሳሌ 09...)',
    channel: 'የመገናኛ መንገድ',
    eventType: 'የዝግጅት አይነት',
    venue: 'የቦታ ስም',
    address: 'አድራሻ (አማራጭ)',
    date: 'ቀን',
    start: 'መጀመሪያ ሰዓት',
    end: 'መጨረሻ ሰዓት',
    selectItems: 'እቃዎች እና ብዛት',
    pricing: 'የዋጋ ስሌት (ብር)',
    itemsSubtotal: 'የእቃዎች ድምር',
    transport: 'ትራንስፖርት',
    labor: 'የሰራተኛ ክፍያ (አማራጭ)',
    discount: 'ቅናሽ (አማራጭ)',
    total: 'ጠቅላላ ዋጋ',
    paid: 'የተከፈለ (ቅድመ ክፍያ)',
    balance: 'ቀሪ ሂሳብ',
    sendCrew: 'ለሰራተኛ ላክ',
    sendQuote: 'ዋጋ ላክ',
    noEvents: 'ገና ዝግጅት የለም። መጀመሪያ እቃዎችን መዝግብ።',
    noItems: 'ገና እቃ አልተመዘገበም።',
    shortSuffix: 'ይጎድላል',
    copied: 'ተቀድቷል',
    saved: 'ተቀምጧል',
    confirmDel: 'በእርግጥ ይሰረዝ?',
    backup: 'መጠባበቂያ (Backup)',
    exportBtn: 'መረጃውን አውርድ (JSON)',
    importHint: 'ከፋይል መልስ (አሁን ያለውን ይተካል)',
    restored: 'መረጃው ተመልሷል',
    badFile: 'ፋይሉ ትክክል አይደለም',
    zonesTitle: 'የትራንስፖርት የርቀት ዞኖች',
    addZone: 'ዞን ጨምር',
    zoneName: 'የዞን ስም',
    zonePrice: 'ዋጋ (ብር)',
    teamTitle: 'ቡድን እና መግቢያ',
    localMode: 'አሁን ያለው በነጠላ ስልክ ሙከራ (Local Mode) ነው። Login፣ Owner/Worker ሚናዎች እና Cloud Sync ለማንቃት config.js ላይ የSupabase URL እና Anon Key አስገባ።',
    login: 'ግባ',
    signup: 'ተመዝገብ',
    logout: 'ውጣ',
    email: 'ኢሜል',
    password: 'ፓስወርድ',
    fullName: 'ሙሉ ስም',
    bizName: 'የድርጅት ስም (ለምሳሌ Das Decor)',
    createBiz: 'ድርጅቴን ፍጠር (Owner)',
    inviteBtn: 'የሰራተኛ ግብዣ ሊንክ ፍጠር',
    approve: 'አጽድቅ',
    suspend: 'አግድ',
    pendingMsg: 'አካውንትህ ተፈጥሯል፤ የባለቤቱን ማረጋገጫ እየጠበቀ ነው።',
    ownerRole: 'ባለቤት (Owner)',
    workerRole: 'ሰራተኛ (Worker)'
  },
  en: {
    sub: 'Event Decoration',
    navEvents: 'Events',
    navItems: 'Items',
    navTeam: 'Team',
    navMore: 'Settings',
    birr: 'ETB',
    newEvent: '+ New Event',
    addItem: 'Add Item',
    editItem: 'Edit Item',
    saveItem: 'Save Item',
    deleteItem: 'Delete Item',
    itemName: 'Item name',
    category: 'Category',
    qty: 'Total quantity',
    unitPrice: 'Unit price (ETB)',
    notes: 'Notes (optional)',
    photo: 'Photo (optional)',
    edit: 'Edit',
    delete: 'Delete',
    saveEvent: 'Save Event',
    cancel: 'Back',
    client: 'Client name',
    phone: 'Phone (e.g. 09...)',
    channel: 'Preferred contact',
    eventType: 'Event type',
    venue: 'Venue name',
    address: 'Address (optional)',
    date: 'Date',
    start: 'Start time',
    end: 'End time',
    selectItems: 'Items & quantities',
    pricing: 'Pricing (ETB)',
    itemsSubtotal: 'Items subtotal',
    transport: 'Transport',
    labor: 'Labor / extras (optional)',
    discount: 'Discount (optional)',
    total: 'Total price',
    paid: 'Paid (deposit)',
    balance: 'Remaining balance',
    sendCrew: 'Send to crew',
    sendQuote: 'Send quote',
    noEvents: 'No events yet. Add inventory items first.',
    noItems: 'No inventory items yet.',
    shortSuffix: 'short',
    copied: 'Copied',
    saved: 'Saved',
    confirmDel: 'Delete this record?',
    backup: 'Backup',
    exportBtn: 'Export JSON',
    importHint: 'Restore from JSON file (replaces current data)',
    restored: 'Data restored',
    badFile: 'Invalid backup file',
    zonesTitle: 'Transport distance zones',
    addZone: 'Add zone',
    zoneName: 'Zone name',
    zonePrice: 'Price (ETB)',
    teamTitle: 'Team & Login',
    localMode: 'Running in single-device Local Mode. To enable Login, Owner/Worker roles, and Cloud Sync, fill in SUPABASE_URL and SUPABASE_ANON_KEY in config.js.',
    login: 'Log in',
    signup: 'Sign up',
    logout: 'Log out',
    email: 'Email',
    password: 'Password',
    fullName: 'Full name',
    bizName: 'Business name',
    createBiz: 'Create Business (Owner)',
    inviteBtn: 'Create worker invite link',
    approve: 'Approve',
    suspend: 'Suspend',
    pendingMsg: 'Your account is pending owner approval.',
    ownerRole: 'Owner',
    workerRole: 'Worker'
  }
};

let lang = localStorage.getItem(LANG_KEY) || 'am';
const tr = (k) => (I18N[lang] && I18N[lang][k]) || I18N.am[k] || k;
const labelOf = (list, code) => {
  const row = list.find((r) => r[0] === code);
  return row ? (lang === 'en' ? row[2] : row[1]) : (code || '');
};

let db = { items: [], events: [], zones: [...DEFAULT_ZONES] };
try {
  const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || localStorage.getItem('dasdecor') || 'null');
  if (parsed && Array.isArray(parsed.items) && Array.isArray(parsed.events)) {
    db = {
      items: parsed.items.map((i) => ({
        id: i.id,
        name: i.name || '',
        category: i.category || 'other',
        stock: Number(i.stock ?? i.total_quantity ?? 0),
        price: Number(i.price ?? i.unit_price ?? 0),
        notes: i.notes || '',
        photo: i.photo || ''
      })),
      events: parsed.events.map((e) => ({
        id: e.id,
        type: e.type || 'wedding',
        client: e.client || '',
        phone: e.phone || '',
        channel: e.channel || 'telegram',
        venue: e.venue || '',
        address: e.address || '',
        date: e.date || '',
        start: e.start || '09:00',
        end: e.end || '17:00',
        transport: Number(e.transport || 0),
        labor: Number(e.labor || 0),
        discount: Number(e.discount || 0),
        paid: Number(e.paid || 0),
        qty: e.qty || {}
      })),
      zones: Array.isArray(parsed.zones) && parsed.zones.length ? parsed.zones : [...DEFAULT_ZONES]
    };
  }
} catch (_) {}

let auth = null;
try { auth = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch (_) {}
let profile = null;
let teamProfiles = [];
let tab = 'events';
let editingItemId = '';
let pendingPhoto = '';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const num = (v) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; };
const fmt = (n) => Math.round(num(n)).toLocaleString('en-US');
const saveLocal = () => {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); }
  catch (_) { toast('ማከማቻው ሞልቷል (Storage full)'); }
};
const toast = (msg) => {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
};
const isOwner = () => !HAS_SB || (profile && profile.role === 'owner' && profile.status === 'approved');
const getItem = (id) => db.items.find((i) => i.id === id);

// Pricing calculation (Section 6.3)
function calcItemsSubtotal(qtyObj) {
  return Object.entries(qtyObj || {}).reduce((s, [id, q]) => s + num(q) * num(getItem(id)?.price), 0);
}
function calcTotal(e) {
  return Math.max(0, calcItemsSubtotal(e.qty) + num(e.transport) + num(e.labor) - num(e.discount));
}

// Time-overlap shortage detection (Section 6.5)
function span(e) {
  const t = (x) => Date.parse(`${e.date}T${x || '00:00'}`) / 60000;
  let a = t(e.start), b = t(e.end);
  if (Number.isNaN(a) || Number.isNaN(b)) return [0, 0];
  if (b <= a) b += 1440;
  return [a, b];
}
function shortages(e) {
  const [a, b] = span(e);
  if (!a || !b) return [];
  const over = db.events.filter((x) => {
    const [c, d] = span(x);
    return c < b && a < d;
  });
  return Object.keys(e.qty || {}).map((id) => {
    const it = getItem(id);
    if (!it) return null;
    const need = over.reduce((s, x) => s + num(x.qty?.[id]), 0);
    if (need > it.stock) return `${it.name}: ${need - it.stock} ${tr('shortSuffix')}`;
    return null;
  }).filter(Boolean);
}

// Share text (worker view excludes ALL prices)
function crewText(e) {
  const lines = Object.entries(e.qty || {})
    .filter(([, q]) => q > 0)
    .map(([id, q]) => `• ${getItem(id)?.name || id}: ${q}`);
  return `${e.client} (${labelOf(EVENT_TYPES, e.type)})\n${e.date} | ${e.start}-${e.end}\n${e.venue}${e.address ? ' — ' + e.address : ''}\n${lines.join('\n')}`;
}
function quoteText(e) {
  const lines = Object.entries(e.qty || {})
    .filter(([, q]) => q > 0)
    .map(([id, q]) => {
      const it = getItem(id);
      return `• ${it?.name || id}: ${q} × ${fmt(it?.price)} = ${fmt(q * num(it?.price))} ${tr('birr')}`;
    });
  const tot = calcTotal(e);
  const bal = Math.max(0, tot - num(e.paid));
  return [
    'Das Decor',
    `${e.client} (${labelOf(EVENT_TYPES, e.type)})`,
    `${e.date} | ${e.start}-${e.end}`,
    `${e.venue}`,
    '---',
    ...lines,
    e.transport ? `${tr('transport')}: ${fmt(e.transport)} ${tr('birr')}` : '',
    e.labor ? `${tr('labor')}: ${fmt(e.labor)} ${tr('birr')}` : '',
    e.discount ? `${tr('discount')}: -${fmt(e.discount)} ${tr('birr')}` : '',
    `${tr('total')}: ${fmt(tot)} ${tr('birr')}`,
    e.paid ? `${tr('paid')}: ${fmt(e.paid)} ${tr('birr')} | ${tr('balance')}: ${fmt(bal)} ${tr('birr')}` : ''
  ].filter(Boolean).join('\n');
}
function shareText(text) {
  if (navigator.share) navigator.share({ text }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast(tr('copied')));
  else alert(text);
}

// Compress uploaded image for low-end Android phones
function compressPhoto(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 320;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = () => resolve('');
      img.src = reader.result;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

// Lightweight Supabase REST helper (no CDN needed)
async function sbFetch(path, opts = {}) {
  const headers = {
    apikey: CFG.SUPABASE_ANON_KEY,
    'Content-Type': 'application/json',
    ...(auth?.access_token ? { Authorization: `Bearer ${auth.access_token}` } : {}),
    ...(opts.headers || {})
  };
  const res = await fetch(`${CFG.SUPABASE_URL.replace(/\/$/, '')}${path}`, { ...opts, headers });
  const text = await res.text();
  const data = text ? (() => { try { return JSON.parse(text); } catch { return text; } })() : null;
  if (!res.ok) throw new Error(data?.msg || data?.message || data?.error_description || `HTTP ${res.status}`);
  return data;
}
function saveAuth(data) {
  auth = data;
  if (data) localStorage.setItem(AUTH_KEY, JSON.stringify(data));
  else localStorage.removeItem(AUTH_KEY);
}
async function loadProfileAndData() {
  if (!HAS_SB || !auth?.user?.id) return;
  const rows = await sbFetch(`/rest/v1/profiles?id=eq.${auth.user.id}&select=*`);
  profile = rows?.[0] || null;
  if (!profile || profile.status !== 'approved') return;

  const [items, events, evItems] = await Promise.all([
    sbFetch(`/rest/v1/items?select=*&order=name.asc`),
    sbFetch(`/rest/v1/events?select=*&order=event_date.asc,start_time.asc`),
    sbFetch(`/rest/v1/event_items?select=*`)
  ]);

  let priceMap = {};
  let finMap = {};
  let payMap = {};
  if (profile.role === 'owner') {
    const [prices, fins, pays, team] = await Promise.all([
      sbFetch(`/rest/v1/item_prices?select=*`),
      sbFetch(`/rest/v1/event_financials?select=*`),
      sbFetch(`/rest/v1/payments?select=*`),
      sbFetch(`/rest/v1/profiles?business_id=eq.${profile.business_id}&select=*&order=created_at.desc`)
    ]);
    prices.forEach((p) => { priceMap[p.item_id] = Number(p.unit_price || 0); });
    fins.forEach((f) => { finMap[f.event_id] = f; });
    pays.forEach((p) => { payMap[p.event_id] = (payMap[p.event_id] || 0) + Number(p.amount || 0); });
    teamProfiles = team || [];
  }

  const qtyByEvent = {};
  (evItems || []).forEach((ei) => {
    qtyByEvent[ei.event_id] = qtyByEvent[ei.event_id] || {};
    qtyByEvent[ei.event_id][ei.item_id] = ei.quantity;
  });

  db.items = (items || []).map((i) => ({
    id: i.id, name: i.name, category: i.category, stock: i.total_quantity,
    price: priceMap[i.id] || 0, notes: i.notes || '', photo: i.photo_url || ''
  }));
  db.events = (events || []).map((e) => {
    const f = finMap[e.id] || {};
    return {
      id: e.id, type: e.type, client: e.client_name, phone: e.client_phone || '',
      channel: e.contact_channel || 'telegram', venue: e.venue, address: e.address || '',
      date: e.event_date, start: String(e.start_time || '').slice(0, 5), end: String(e.end_time || '').slice(0, 5),
      transport: Number(f.transport_cost || 0), labor: Number(f.labor_cost || 0),
      discount: Number(f.discount || 0), paid: Number(payMap[e.id] || 0),
      qty: qtyByEvent[e.id] || {}
    };
  });
  saveLocal();
}

// UI Render helpers
const field = (n, p, t = 'text', v = '', x = 'required') =>
  `<input name="${n}" type="${t}" placeholder="${esc(p)}" aria-label="${esc(p)}" value="${esc(v)}" ${x}>`;

function renderNav() {
  const tabs = [
    ['events', tr('navEvents')],
    ['items', tr('navItems')],
    ['team', tr('navTeam')],
    ['more', tr('navMore')]
  ];
  $('#n').innerHTML = tabs
    .map(([k, l]) => `<button type="button" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${l}</button>`)
    .join('');
}

function renderAuthScreen() {
  const invite = new URLSearchParams(location.search).get('invite') || '';
  $('#m').innerHTML = `
    <div class="card">
      <h2>${tr('login')} / ${tr('signup')}</h2>
      ${invite ? `<p class="badge gold">Invite: ${esc(invite.slice(0, 8))}...</p>` : ''}
      <form id="authF">
        <label>${tr('fullName')}</label>
        ${field('name', tr('fullName'), 'text', '', '')}
        <label>${tr('email')}</label>
        ${field('email', 'name@example.com', 'email', '')}
        <label>${tr('password')}</label>
        ${field('password', '••••••', 'password', '', 'required minlength="6"')}
        <input type="hidden" name="invite" value="${esc(invite)}">
        <div class="r" style="margin-top:8px">
          <button type="submit" data-mode="login">${tr('login')}</button>
          <button type="button" class="s" id="signupBtn">${tr('signup')}</button>
        </div>
      </form>
    </div>`;
}

function renderEvents() {
  const owner = isOwner();
  const list = [...db.events].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  return `
    ${owner ? `<button type="button" data-new>${tr('newEvent')}</button>` : ''}
    ${list.length ? list.map((e) => {
      const tot = calcTotal(e);
      const bal = Math.max(0, tot - num(e.paid));
      const warns = shortages(e);
      return `
        <article class="card">
          <div class="r" style="justify-content:space-between;align-items:flex-start">
            <div>
              <strong>${esc(e.client)}</strong>
              <span class="badge">${esc(labelOf(EVENT_TYPES, e.type))}</span>
            </div>
            <span class="muted">${esc(e.date)}</span>
          </div>
          <div class="muted">${esc(e.start)} - ${esc(e.end)} | ${esc(e.venue)}${e.address ? ' (' + esc(e.address) + ')' : ''}</div>
          ${e.phone ? `<div class="muted">${esc(e.phone)} · ${esc(labelOf(CHANNELS, e.channel))}</div>` : ''}
          ${owner ? `<div style="margin-top:6px"><strong>${fmt(tot)} ${tr('birr')}</strong> <span class="badge ${bal > 0 ? 'warn' : ''}">${tr('balance')}: ${fmt(bal)} ${tr('birr')}</span></div>` : ''}
          ${warns.map((s) => `<div class="w">⚠ ${esc(s)}</div>`).join('')}
          <div class="r-wrap">
            ${owner ? `<button type="button" class="s" data-open="${esc(e.id)}">${tr('edit')}</button>` : ''}
            <button type="button" class="s" data-crew="${esc(e.id)}">${tr('sendCrew')}</button>
            ${owner ? `<button type="button" class="s" data-quote="${esc(e.id)}">${tr('sendQuote')}</button>` : ''}
          </div>
        </article>`;
    }).join('') : `<div class="card muted">${tr('noEvents')}</div>`}
  `;
}

function renderItems() {
  const owner = isOwner();
  const editIt = editingItemId ? getItem(editingItemId) : null;
  const form = owner ? `
    <div class="card">
      <h2>${editIt ? tr('editItem') : tr('addItem')}</h2>
      <form id="itemF" data-id="${esc(editIt?.id || '')}">
        <label>${tr('itemName')}</label>
        ${field('name', tr('itemName'), 'text', editIt?.name || '')}
        <div class="r">
          <div>
            <label>${tr('category')}</label>
            <select name="category">
              ${CATEGORIES.map(([k, am, en]) => `<option value="${k}" ${(editIt?.category || 'chairs') === k ? 'selected' : ''}>${lang === 'en' ? en : am}</option>`).join('')}
            </select>
          </div>
          <div>
            <label>${tr('qty')}</label>
            ${field('stock', '0', 'number', editIt ? editIt.stock : '', 'required min="0"')}
          </div>
        </div>
        <label>${tr('unitPrice')}</label>
        ${field('price', '0', 'number', editIt ? editIt.price : '', 'required min="0" step="0.01"')}
        <label>${tr('notes')}</label>
        <textarea name="notes" placeholder="${esc(tr('notes'))}">${esc(editIt?.notes || '')}</textarea>
        <label>${tr('photo')}</label>
        <input type="file" id="itemPhoto" accept="image/*">
        <button type="submit">${tr('saveItem')}</button>
        ${editIt ? `<div class="r"><button type="button" class="s" data-cancel-item>${tr('cancel')}</button><button type="button" class="d" data-del-item="${esc(editIt.id)}">${tr('deleteItem')}</button></div>` : ''}
      </form>
    </div>` : '';

  const list = db.items.length ? db.items.map((i) => `
    <article class="card item-row">
      ${i.photo ? `<img class="thumb" src="${i.photo}" alt="">` : `<div class="thumb"></div>`}
      <div style="flex:1">
        <strong>${esc(i.name)}</strong> <span class="badge">${esc(labelOf(CATEGORIES, i.category))}</span>
        <div class="muted">${i.stock} pcs${owner ? ` · ${fmt(i.price)} ${tr('birr')}` : ''}</div>
        ${i.notes ? `<div class="muted">${esc(i.notes)}</div>` : ''}
        ${owner ? `<div class="r-wrap"><button type="button" class="s" data-edit-item="${esc(i.id)}">${tr('edit')}</button></div>` : ''}
      </div>
    </article>`).join('') : `<div class="card muted">${tr('noItems')}</div>`;

  return form + list;
}

function renderTeam() {
  if (!HAS_SB) {
    return `
      <div class="card">
        <h2>${tr('teamTitle')}</h2>
        <p class="badge gold">Local Mode</p>
        <p class="muted">${tr('localMode')}</p>
      </div>`;
  }
  if (!profile) {
    return `
      <div class="card">
        <h2>${tr('createBiz')}</h2>
        <form id="bizF">
          <label>${tr('bizName')}</label>
          ${field('bizName', 'Das Decor Addis', 'text', '')}
          <button type="submit">${tr('createBiz')}</button>
        </form>
        <button type="button" class="s" id="logoutBtn">${tr('logout')}</button>
      </div>`;
  }
  if (profile.status !== 'approved') {
    return `
      <div class="card">
        <h2>${tr('pendingMsg')}</h2>
        <button type="button" class="s" id="logoutBtn">${tr('logout')}</button>
      </div>`;
  }
  return `
    <div class="card">
      <h2>${tr('teamTitle')}</h2>
      <p><span class="badge">${profile.role === 'owner' ? tr('ownerRole') : tr('workerRole')}</span> ${esc(profile.name || profile.email)}</p>
      ${isOwner() ? `<button type="button" id="inviteBtn">${tr('inviteBtn')}</button>` : ''}
      <button type="button" class="s" id="logoutBtn">${tr('logout')}</button>
    </div>
    ${isOwner() ? teamProfiles.map((p) => `
      <div class="card r" style="justify-content:space-between">
        <div>
          <strong>${esc(p.name || p.email || p.phone)}</strong><br>
          <span class="badge ${p.status === 'pending' ? 'gold' : p.status === 'suspended' ? 'warn' : ''}">${esc(p.role)} · ${esc(p.status)}</span>
        </div>
        ${p.id !== profile.id ? `
          <div class="r" style="flex:0 0 auto">
            ${p.status !== 'approved' ? `<button type="button" class="s" data-approve="${esc(p.id)}">${tr('approve')}</button>` : ''}
            ${p.status !== 'suspended' ? `<button type="button" class="d" data-suspend="${esc(p.id)}">${tr('suspend')}</button>` : ''}
          </div>` : ''}
      </div>`).join('') : ''}`;
}

function renderMore() {
  return `
    <div class="card">
      <h2>${tr('zonesTitle')}</h2>
      ${db.zones.map((z) => `
        <div class="r" style="margin-bottom:4px">
          <span>${esc(z.name)} — <strong>${fmt(z.price)} ${tr('birr')}</strong></span>
          <button type="button" class="d" style="flex:0 0 auto;width:auto;padding:6px 10px" data-del-zone="${esc(z.id)}">×</button>
        </div>`).join('')}
      <form id="zoneF" class="r" style="margin-top:8px">
        ${field('zname', tr('zoneName'), 'text', '')}
        ${field('zprice', tr('zonePrice'), 'number', '', 'required min="0"')}
        <button type="submit" style="flex:0 0 auto;width:auto">${tr('addZone')}</button>
      </form>
    </div>
    <div class="card">
      <h2>${tr('backup')}</h2>
      <button type="button" data-export>${tr('exportBtn')}</button>
      <label>${tr('importHint')}</label>
      <input type="file" id="imp" accept=".json">
    </div>`;
}

function render() {
  document.documentElement.lang = lang;
  $('#subTitle').textContent = tr('sub');
  $('#langBtn').textContent = lang === 'am' ? 'EN' : 'አማ';

  if (HAS_SB && !auth?.access_token) {
    $('#n').innerHTML = '';
    renderAuthScreen();
    return;
  }
  renderNav();
  const m = $('#m');
  if (tab === 'events') m.innerHTML = renderEvents();
  else if (tab === 'items') m.innerHTML = renderItems();
  else if (tab === 'team') m.innerHTML = renderTeam();
  else m.innerHTML = renderMore();
}

function openEventForm(e = null) {
  const ev = e || {
    id: '', type: 'wedding', client: '', phone: '', channel: 'telegram',
    venue: '', address: '', date: new Date().toISOString().slice(0, 10),
    start: '09:00', end: '17:00', transport: 0, labor: 0, discount: 0, paid: 0, qty: {}
  };
  $('#m').innerHTML = `
    <div class="card">
      <h2>${ev.id ? tr('edit') : tr('newEvent')}</h2>
      <form id="eventF" data-id="${esc(ev.id)}">
        <div class="r">
          <div>
            <label>${tr('eventType')}</label>
            <select name="type">
              ${EVENT_TYPES.map(([k, am, en]) => `<option value="${k}" ${ev.type === k ? 'selected' : ''}>${lang === 'en' ? en : am}</option>`).join('')}
            </select>
          </div>
          <div>
            <label>${tr('channel')}</label>
            <select name="channel">
              ${CHANNELS.map(([k, am, en]) => `<option value="${k}" ${ev.channel === k ? 'selected' : ''}>${lang === 'en' ? en : am}</option>`).join('')}
            </select>
          </div>
        </div>
        <label>${tr('client')}</label>
        ${field('client', tr('client'), 'text', ev.client)}
        <label>${tr('phone')}</label>
        ${field('phone', tr('phone'), 'tel', ev.phone, '')}
        <label>${tr('venue')}</label>
        ${field('venue', tr('venue'), 'text', ev.venue)}
        <label>${tr('address')}</label>
        ${field('address', tr('address'), 'text', ev.address, '')}
        <label>${tr('date')}</label>
        ${field('date', tr('date'), 'date', ev.date)}
        <div class="r">
          <div><label>${tr('start')}</label>${field('start', tr('start'), 'time', ev.start)}</div>
          <div><label>${tr('end')}</label>${field('end', tr('end'), 'time', ev.end)}</div>
        </div>

        <h3>${tr('selectItems')}</h3>
        ${db.items.length ? db.items.map((i) => `
          <div class="qty-row">
            <span>${esc(i.name)} <small class="muted">(${fmt(i.price)} ${tr('birr')} / ${i.stock})</small></span>
            <input name="q_${esc(i.id)}" type="number" min="0" value="${ev.qty?.[i.id] || ''}" placeholder="0" data-price-input>
          </div>`).join('') : `<p class="muted">${tr('noItems')}</p>`}

        <h3>${tr('pricing')}</h3>
        <div class="zones">
          ${db.zones.map((z) => `<button type="button" class="s" data-zone-price="${z.price}">${esc(z.name)}: ${fmt(z.price)}</button>`).join('')}
        </div>
        <div class="r">
          <div><label>${tr('transport')}</label>${field('transport', '0', 'number', ev.transport || '', 'min="0" data-price-input')}</div>
          <div><label>${tr('labor')}</label>${field('labor', '0', 'number', ev.labor || '', 'min="0" data-price-input')}</div>
        </div>
        <div class="r">
          <div><label>${tr('discount')}</label>${field('discount', '0', 'number', ev.discount || '', 'min="0" data-price-input')}</div>
          <div><label>${tr('paid')}</label>${field('paid', '0', 'number', ev.paid || '', 'min="0" data-price-input')}</div>
        </div>

        <div class="total-box" id="pricePreview"></div>

        <button type="submit">${tr('saveEvent')}</button>
        <div class="r">
          <button type="button" class="s" data-cancel-ev>${tr('cancel')}</button>
          ${ev.id ? `<button type="button" class="d" data-del-ev="${esc(ev.id)}">${tr('delete')}</button>` : ''}
        </div>
      </form>
    </div>`;
  updatePricePreview();
}

function updatePricePreview() {
  const f = $('#eventF');
  const box = $('#pricePreview');
  if (!f || !box) return;
  const fd = new FormData(f);
  const qty = {};
  db.items.forEach((i) => {
    const q = num(fd.get('q_' + i.id));
    if (q > 0) qty[i.id] = q;
  });
  const sub = calcItemsSubtotal(qty);
  const trp = num(fd.get('transport'));
  const lab = num(fd.get('labor'));
  const dis = num(fd.get('discount'));
  const paid = num(fd.get('paid'));
  const tot = Math.max(0, sub + trp + lab - dis);
  const bal = Math.max(0, tot - paid);
  box.innerHTML = `
    <div>${tr('itemsSubtotal')}: ${fmt(sub)} ${tr('birr')}</div>
    <div>${tr('transport')}: +${fmt(trp)} | ${tr('labor')}: +${fmt(lab)} | ${tr('discount')}: -${fmt(dis)}</div>
    <div class="big">${tr('total')}: ${fmt(tot)} ${tr('birr')}</div>
    <div>${tr('balance')}: <strong>${fmt(bal)} ${tr('birr')}</strong></div>`;
}

// Event listeners
document.addEventListener('input', (ev) => {
  if (ev.target.matches('[data-price-input]')) updatePricePreview();
});

document.addEventListener('change', async (ev) => {
  if (ev.target.id === 'itemPhoto' && ev.target.files?.[0]) {
    pendingPhoto = await compressPhoto(ev.target.files[0]);
    toast('✓');
  } else if (ev.target.id === 'imp' && ev.target.files?.[0]) {
    try {
      const parsed = JSON.parse(await ev.target.files[0].text());
      if (!Array.isArray(parsed.items) || !Array.isArray(parsed.events)) throw new Error('bad');
      db = {
        items: parsed.items,
        events: parsed.events,
        zones: Array.isArray(parsed.zones) && parsed.zones.length ? parsed.zones : [...DEFAULT_ZONES]
      };
      saveLocal();
      toast(tr('restored'));
      tab = 'events';
      render(); // Fixes original bug where UI didn't refresh after import
    } catch (_) {
      alert(tr('badFile'));
    }
  }
});

document.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const f = ev.target;
  const d = Object.fromEntries(new FormData(f));

  if (f.id === 'authF') {
    try {
      const data = await sbFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: JSON.stringify({ email: d.email.trim(), password: d.password })
      });
      saveAuth(data);
      await loadProfileAndData();
      render();
    } catch (e) { alert(e.message); }
    return;
  }

  if (f.id === 'bizF') {
    try {
      const biz = await sbFetch('/rest/v1/businesses', {
        method: 'POST',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify({ name: d.bizName.trim(), owner_id: auth.user.id })
      });
      const bizId = biz[0].id;
      await sbFetch('/rest/v1/profiles', {
        method: 'POST',
        body: JSON.stringify({
          id: auth.user.id, email: auth.user.email, name: auth.user.email,
          role: 'owner', status: 'approved', business_id: bizId
        })
      });
      await loadProfileAndData();
      render();
    } catch (e) { alert(e.message); }
    return;
  }

  if (f.id === 'zoneF') {
    db.zones.push({ id: uid(), name: d.zname.trim(), price: num(d.zprice) });
    saveLocal();
    render();
    return;
  }

  if (f.id === 'itemF') {
    const id = f.dataset.id || uid();
    const prev = getItem(id);
    const obj = {
      id,
      name: d.name.trim(),
      category: d.category || 'other',
      stock: num(d.stock),
      price: num(d.price),
      notes: (d.notes || '').trim(),
      photo: pendingPhoto || prev?.photo || ''
    };
    const idx = db.items.findIndex((i) => i.id === id);
    if (idx < 0) db.items.push(obj); else db.items[idx] = obj;
    pendingPhoto = '';
    editingItemId = '';
    saveLocal();
    if (HAS_SB && profile?.role === 'owner') {
      try {
        await sbFetch('/rest/v1/items?on_conflict=id', {
          method: 'POST',
          headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({
            id: obj.id, business_id: profile.business_id, name: obj.name,
            category: obj.category, total_quantity: obj.stock, notes: obj.notes, photo_url: obj.photo || null
          })
        });
        await sbFetch('/rest/v1/item_prices?on_conflict=item_id', {
          method: 'POST',
          headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({ item_id: obj.id, business_id: profile.business_id, unit_price: obj.price })
        });
      } catch (e) { console.warn('Sync pending:', e); }
    }
    toast(tr('saved'));
    render();
    return;
  }

  if (f.id === 'eventF') {
    const id = f.dataset.id || uid();
    const qty = {};
    db.items.forEach((i) => {
      const q = num(d['q_' + i.id]);
      if (q > 0) qty[i.id] = q;
    });
    const obj = {
      id,
      type: d.type || 'wedding',
      client: d.client.trim(),
      phone: (d.phone || '').trim(),
      channel: d.channel || 'telegram',
      venue: d.venue.trim(),
      address: (d.address || '').trim(),
      date: d.date,
      start: d.start,
      end: d.end,
      transport: num(d.transport),
      labor: num(d.labor),
      discount: num(d.discount),
      paid: num(d.paid),
      qty
    };
    const idx = db.events.findIndex((e) => e.id === id);
    if (idx < 0) db.events.push(obj); else db.events[idx] = obj;
    saveLocal();
    toast(tr('saved'));
    tab = 'events';
    render();
  }
});

document.addEventListener('click', async (ev) => {
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;

  if (b.id === 'langBtn') {
    lang = lang === 'am' ? 'en' : 'am';
    localStorage.setItem(LANG_KEY, lang);
    render();
  } else if (b.id === 'signupBtn') {
    const f = $('#authF');
    const fd = Object.fromEntries(new FormData(f));
    try {
      await sbFetch('/auth/v1/signup', {
        method: 'POST',
        body: JSON.stringify({
          email: fd.email.trim(),
          password: fd.password,
          data: { name: fd.name || '', invite: fd.invite || '' }
        })
      });
      toast('Account created! Check email or log in.');
    } catch (e) { alert(e.message); }
  } else if (b.id === 'logoutBtn') {
    saveAuth(null);
    profile = null;
    render();
  } else if (b.id === 'inviteBtn') {
    try {
      const token = uid() + uid();
      await sbFetch('/rest/v1/worker_invites', {
        method: 'POST',
        body: JSON.stringify({ token, business_id: profile.business_id, created_by: auth.user.id })
      });
      const link = `${location.origin}${location.pathname}?invite=${token}`;
      shareText(`Das Decor Team Invite:\n${link}`);
    } catch (e) { alert(e.message); }
  } else if (d.approve) {
    try {
      await sbFetch(`/rest/v1/profiles?id=eq.${d.approve}`, {
        method: 'PATCH', body: JSON.stringify({ status: 'approved', role: 'worker' })
      });
      await loadProfileAndData();
      render();
    } catch (e) { alert(e.message); }
  } else if (d.suspend) {
    try {
      await sbFetch(`/rest/v1/profiles?id=eq.${d.suspend}`, {
        method: 'PATCH', body: JSON.stringify({ status: 'suspended' })
      });
      await loadProfileAndData();
      render();
    } catch (e) { alert(e.message); }
  } else if (d.tab) {
    tab = d.tab;
    editingItemId = '';
    pendingPhoto = '';
    render();
  } else if ('new' in d) {
    openEventForm();
  } else if (d.open) {
    openEventForm(db.events.find((e) => e.id === d.open));
  } else if ('cancelEv' in d) {
    render();
  } else if (d.delEv) {
    if (confirm(tr('confirmDel'))) {
      db.events = db.events.filter((e) => e.id !== d.delEv);
      saveLocal();
      render();
    }
  } else if (d.editItem) {
    editingItemId = d.editItem;
    pendingPhoto = '';
    render();
    scrollTo(0, 0);
  } else if ('cancelItem' in d) {
    editingItemId = '';
    pendingPhoto = '';
    render();
  } else if (d.delItem) {
    if (confirm(tr('confirmDel'))) {
      db.items = db.items.filter((i) => i.id !== d.delItem);
      db.events.forEach((e) => { if (e.qty) delete e.qty[d.delItem]; });
      editingItemId = '';
      saveLocal();
      render();
    }
  } else if (d.zonePrice !== undefined) {
    const inp = $('#eventF input[name="transport"]');
    if (inp) { inp.value = d.zonePrice; updatePricePreview(); }
  } else if (d.delZone) {
    db.zones = db.zones.filter((z) => z.id !== d.delZone);
    saveLocal();
    render();
  } else if (d.crew) {
    const e = db.events.find((x) => x.id === d.crew);
    if (e) shareText(crewText(e));
  } else if (d.quote) {
    const e = db.events.find((x) => x.id === d.quote);
    if (e) shareText(quoteText(e));
  } else if ('export' in d) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }));
    a.download = 'das-decor-backup.json';
    a.click();
  }
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

(async () => {
  if (HAS_SB && auth?.access_token) {
    try { await loadProfileAndData(); } catch (e) { console.warn(e); }
  }
  render();
})();
