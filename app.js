// Das Decor App — Step 4 (Complete Spec: Phase 1 + Room Design + Ethiopian Calendar)
// Step 1: Login & Roles, Inventory, Events, Pricing
// Step 2: Calendar, Shortage Alerts, Worker View, Checklist, IndexedDB Offline Sync
// Step 3: Payments & Receipts, Rented-In/Out + Profit, Damage Photo Log, Branded Quote PNG, Time Estimates

const STORE_KEY = 'dasdecor_v5';
const AUTH_KEY = 'dasdecor_auth';
const LANG_KEY = 'dasdecor_lang';
const IDB_NAME = 'dasdecor_idb';
const IDB_VER = 1;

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
const DOW_AM = ['እሁ', 'ሰኞ', 'ማክ', 'ረቡ', 'ሐሙ', 'አር', 'ቅዳ'];
const DOW_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS_AM = ['ጃንዋሪ', 'ፌብሩዋሪ', 'ማርች', 'ኤፕሪል', 'ሜይ', 'ጁን', 'ጁላይ', 'ኦገስት', 'ሴፕቴምበር', 'ኦክቶበር', 'ኖቬምበር', 'ዲሴምበር'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const I18N = {
  am: {
    sub: 'የዝግጅት ማስዋቢያ',
    navEvents: 'ዝግጅቶች',
    navCal: 'ቀን መቁ.',
    navItems: 'እቃዎች',
    navRent: 'ኪራይ',
    navDesign: 'ዲዛይን',
    designTitle: 'የክፍል ዲዛይን እና አቀማመጥ',
    roomPhoto: 'የክፍሉ ፎቶ (አማራጭ)',
    lengthM: 'ርዝመት (ሜ)',
    widthM: 'ወርድ (ሜ)',
    heightM: 'ቁመት (ሜ)',
    layoutStyle: 'የአቀማመጥ አይነት',
    styleWedding: 'ሰርግ (ጠረጴዛና ወንበር)',
    styleCeremony: 'ስብሰባ/ጋብቻ (የወንበር ረድፍ)',
    styleParty: 'ድግስ (ክፍት ቦታ)',
    genLayout: 'አቀማመጥ አውጣ',
    applyEvent: 'ወደ ዝግጅት ጨምር',
    sharePlan: 'ዲዛይኑን አጋራ (PNG)',
    designHint: 'ከራስህ እቃ ዝርዝር ብቻ የሚገኙ እቃዎችን በመጠቀም አቀማመጥ ይሰላል።',
    navTeam: 'ቡድን',
    navMore: 'ቅንብር',
    online: 'ኦንላይን',
    offline: 'ኦፍላይን',
    pending: 'በመጠባበቅ',
    syncNow: 'ተመሳስሏል',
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
    phone: 'ስልክ (09...)',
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
    labor: 'ትርፍ (ብር)',
    discount: 'ቅናሽ (አማራጭ)',
    total: 'ጠቅላላ ዋጋ',
    paid: 'የተከፈለ',
    balance: 'ቀሪ ሂሳብ',
    profit: 'ትርፍ',
    sendCrew: 'ለሰራተኛ',
    quoteImg: 'የዋጋ ምስል',
    payments: 'ክፍያዎች',
    addPayment: 'ክፍያ መዝግብ',
    amount: 'መጠን (ብር)',
    payNote: 'ማስታወሻ (ለምሳሌ ቅድመ ክፍያ)',
    noPayments: 'ገና ክፍያ አልተመዘገበም።',
    rentIn: 'የተከራዩ (ከአቅራቢ)',
    rentOut: 'የሚያከራዩ (ለሌላ)',
    supplier: 'የአቅራቢ ስም',
    supplierPhone: 'የአቅራቢ ስልክ',
    cost: 'የኪራይ ወጪ (ብር)',
    renter: 'የተከራይ ስም',
    renterPhone: 'የተከራይ ስልክ',
    returnedFlag: 'ተመልሷል',
    addRentIn: 'የተከራየ እቃ ጨምር',
    addRentOut: 'የሚያከራይ እቃ ጨምር',
    noRentals: 'ገና የተመዘገበ ኪራይ የለም።',
    selectEvent: 'ዝግጅት ምረጥ',
    selectItem: 'እቃ ምረጥ',
    checklist: 'ማረጋገጫ',
    loaded: 'ተጭኗል',
    returned: 'ተመልሷል',
    missing: 'አልተረጋገጠም',
    chkSummary: 'የተጫነ',
    chkRetSummary: 'የተመለሰ',
    damaged: 'የተሰበረ',
    lost: 'የጠፋ',
    dmgPhoto: 'የጉዳት ፎቶ (አማራጭ)',
    chkNote: 'ማስታወሻ (የተበላሸ/የጎደለ)',
    setupTime: 'የማስዋብ ትክክለኛ ጊዜ (ደቂቃ)',
    logTime: 'ጊዜ መዝግብ',
    estRange: 'የሚገመት የማስዋብ ጊዜ',
    tightGap: 'ሁለት ዝግጅቶች በጣም ተጠጋግተዋል',
    today: 'ዛሬ',
    next30: 'በሚቀጥሉት 30 ቀናት ውስጥ ያሉ ዝግጅቶች',
    noEventsDay: 'በዚህ ቀን የተያዘ ዝግጅት የለም።',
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
    workerRole: 'ሰራተኛ (Worker)',
    workerBanner: 'የሰራተኛ እይታ — የመጫንና መመለስ ማረጋገጫ (ዋጋ ተደብቋል)'
  },
  en: {
    sub: 'Event Decoration',
    navEvents: 'Events',
    navCal: 'Cal',
    navItems: 'Items',
    navRent: 'Rentals',
    navDesign: 'Design',
    designTitle: 'Room Design & Layout',
    roomPhoto: 'Room photo (optional)',
    lengthM: 'Length (m)',
    widthM: 'Width (m)',
    heightM: 'Height (m)',
    layoutStyle: 'Layout style',
    styleWedding: 'Wedding (tables + chairs)',
    styleCeremony: 'Ceremony (chair rows)',
    styleParty: 'Party (open lounge)',
    genLayout: 'Generate layout',
    applyEvent: 'Apply to event',
    sharePlan: 'Share design (PNG)',
    designHint: 'Uses only items available in your own inventory.',
    navTeam: 'Team',
    navMore: 'More',
    online: 'Online',
    offline: 'Offline',
    pending: 'pending',
    syncNow: 'Synced',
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
    phone: 'Phone (09...)',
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
    labor: 'Profit (birr)',
    discount: 'Discount (optional)',
    total: 'Total price',
    paid: 'Paid',
    balance: 'Balance',
    profit: 'Profit',
    sendCrew: 'Crew',
    quoteImg: 'Quote Img',
    payments: 'Payments',
    addPayment: 'Add payment',
    amount: 'Amount (ETB)',
    payNote: 'Note (e.g. Deposit)',
    noPayments: 'No payments recorded yet.',
    rentIn: 'Rented In (Supplier)',
    rentOut: 'Rented Out (To Others)',
    supplier: 'Supplier name',
    supplierPhone: 'Supplier phone',
    cost: 'Rental cost (ETB)',
    renter: 'Renter name',
    renterPhone: 'Renter phone',
    returnedFlag: 'Returned',
    addRentIn: 'Add rented-in item',
    addRentOut: 'Add rented-out item',
    noRentals: 'No rentals recorded yet.',
    selectEvent: 'Select event',
    selectItem: 'Select item',
    checklist: 'Checklist',
    loaded: 'Loaded',
    returned: 'Returned',
    missing: 'Pending',
    chkSummary: 'Loaded',
    chkRetSummary: 'Returned',
    damaged: 'Damaged',
    lost: 'Lost',
    dmgPhoto: 'Damage photo (optional)',
    chkNote: 'Note (broken/missing)',
    setupTime: 'Actual setup duration (min)',
    logTime: 'Log time',
    estRange: 'Estimated setup time',
    tightGap: 'Events scheduled too close together',
    today: 'Today',
    next30: 'Events in next 30 days',
    noEventsDay: 'No events booked on this date.',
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
    workerRole: 'Worker',
    workerBanner: 'Worker view — checklist only (prices hidden)'
  }
};

let lang = localStorage.getItem(LANG_KEY) || 'am';
const tr = (k) => (I18N[lang] && I18N[lang][k]) || I18N.am[k] || k;
const labelOf = (list, code) => {
  const row = list.find((r) => r[0] === code);
  return row ? (lang === 'en' ? row[2] : row[1]) : (code || '');
};

function uid() {
  if (crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

// IndexedDB with localStorage fallback
let idbPromise = null;
function openIDB() {
  if (idbPromise) return idbPromise;
  idbPromise = new Promise((resolve) => {
    if (!('indexedDB' in window)) return resolve(null);
    const req = indexedDB.open(IDB_NAME, IDB_VER);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains('kv')) req.result.createObjectStore('kv'); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
  return idbPromise;
}
async function idbGet(key) {
  const d = await openIDB();
  if (!d) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; } }
  return new Promise((resolve) => {
    const r = d.transaction('kv', 'readonly').objectStore('kv').get(key);
    r.onsuccess = () => resolve(r.result ?? null);
    r.onerror = () => resolve(null);
  });
}
async function idbSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  const d = await openIDB();
  if (!d) return;
  return new Promise((resolve) => {
    const tx = d.transaction('kv', 'readwrite');
    tx.objectStore('kv').put(val, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

let db = {
  items: [], events: [], checklist: {},
  payments: [], rentalsIn: [], rentalsOut: [], timeLogs: [],
  zones: [...DEFAULT_ZONES], pendingSync: []
};
let auth = null;
try { auth = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch (_) {}
let profile = null;
let teamProfiles = [];
let tab = 'events';
let rentMode = 'in';
let editingItemId = '';
let editingPayId = '';
let editingRentInId = '';
let editingRentOutId = '';
let pendingPhoto = '';
let activeChecklistEventId = '';
let activePaymentsEventId = '';
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();
let calSelected = new Date().toISOString().slice(0, 10);
let calMode = localStorage.getItem('dasdecor_calmode') || 'eth';
let syncing = false;

// Ethiopian Calendar converter (Gregorian YYYY-MM-DD -> Ethiopian date string)
const ETH_MONTHS = ['መስከረም', 'ጥቅምት', 'ህዳር', 'ታህሳስ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜን'];
function toEthDate(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
  const [gy, gm, gd] = iso.split('-').map(Number);
  const a = Math.floor((14 - gm) / 12);
  const y = gy + 4800 - a;
  const m = gm + 12 * a - 3;
  const jdn = gd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  const r = (jdn - 1723856) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const ey = 4 * Math.floor((jdn - 1723856) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
  const em = Math.floor(n / 30) + 1;
  const ed = (n % 30) + 1;
  if (em < 1 || em > 13) return '';
  return `${ETH_MONTHS[em - 1]} ${ed}, ${ey}`;
}

let designState = { L: 12, W: 8, H: 3.5, style: 'wedding', photo: '', plan: null, targetEventId: '' };


const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const num = (v) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; };
const fmt = (n) => Math.round(num(n)).toLocaleString('en-US');
const ROLES = [
  ['worker', 'ሰራተኛ (Worker)', 'Worker'],
  ['driver', 'ሹፌር (Driver)', 'Driver'],
  ['store', 'ስቶር (Store Keeper)', 'Store Keeper'],
  ['manager', 'ማናጀር (Manager)', 'Manager'],
  ['admin', 'አድሚን (Admin)', 'Admin'],
  ['owner', 'ባለቤት (Owner)', 'Owner']
];
const roleLabel = (r) => {
  const found = ROLES.find((x) => x[0] === r);
  return found ? (lang === 'en' ? found[2] : found[1]) : (r || 'worker');
};
const isOwner = () => !HAS_SB || (profile && ['owner', 'admin'].includes(profile.role) && profile.status === 'approved');
const canManageRoles = () => !HAS_SB || (profile && ['owner', 'admin'].includes(profile.role) && profile.status === 'approved');
const getItem = (id) => db.items.find((i) => i.id === id);
const chkKey = (evId, itId) => `${evId}__${itId}`;

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}
async function persist() { await idbSet(STORE_KEY, db); updateSyncBadge(); }
function queueSync(type, id, payload) {
  db.pendingSync = (db.pendingSync || []).filter((q) => !(q.type === type && q.id === id));
  db.pendingSync.push({ type, id, payload, ts: new Date().toISOString() });
}
function updateSyncBadge() {
  const btn = $('#syncBtn');
  if (!btn) return;
  const n = (db.pendingSync || []).length;
  if (!navigator.onLine) { btn.className = 'chip off'; btn.textContent = `● ${tr('offline')}${n ? ` (${n})` : ''}`; }
  else if (n > 0) { btn.className = 'chip sync'; btn.textContent = `↻ ${n} ${tr('pending')}`; }
  else { btn.className = 'chip'; btn.textContent = `● ${tr('online')}`; }
}

// Calculations
function calcItemsSubtotal(qtyObj) { return Object.entries(qtyObj || {}).reduce((s, [id, q]) => s + num(q) * num(getItem(id)?.price), 0); }
function calcTotal(e) { return Math.max(0, calcItemsSubtotal(e.qty) + num(e.transport) + num(e.labor) - num(e.discount)); }
function calcPaid(eventId) { return (db.payments || []).filter((p) => p.event_id === eventId).reduce((s, p) => s + num(p.amount), 0); }
function calcRentalInCost(eventId) { return (db.rentalsIn || []).filter((r) => r.event_id === eventId).reduce((s, r) => s + num(r.cost), 0); }
function calcProfit(e) { return calcTotal(e) - calcRentalInCost(e.id) - num(e.transport); }

function estRangeForType(type) {
  const logs = (db.timeLogs || []).filter((l) => l.event_type === type).map((l) => num(l.actual_minutes)).filter((m) => m > 0);
  if (!logs.length) return '';
  const minH = (Math.min(...logs) / 60).toFixed(1).replace(/\.0$/, '');
  const maxH = (Math.max(...logs) / 60).toFixed(1).replace(/\.0$/, '');
  return minH === maxH ? `${minH} ${lang === 'en' ? 'hr' : 'ሰዓት'}` : `${minH}–${maxH} ${lang === 'en' ? 'hrs' : 'ሰዓት'}`;
}

function span(e) {
  const t = (x) => Date.parse(`${e.date}T${x || '00:00'}`) / 60000;
  let a = t(e.start), b = t(e.end);
  if (Number.isNaN(a) || Number.isNaN(b)) return [0, 0];
  if (b <= a) b += 1440;
  return [a, b];
}
function shortages(e, overrideList = null) {
  const [a, b] = span(e);
  if (!a || !b) return [];
  const all = overrideList || db.events;
  const over = all.filter((x) => { const [c, d] = span(x); return c < b && a < d; });
  return Object.keys(e.qty || {}).map((id) => {
    const it = getItem(id);
    if (!it) return null;
    const need = over.reduce((s, x) => s + num(x.qty?.[id]), 0);
    return need > it.stock ? `${it.name}: ${need - it.stock} ${tr('shortSuffix')}` : null;
  }).filter(Boolean);
}
function hasTightGap(e) {
  const [a, b] = span(e);
  return db.events.some((x) => {
    if (x.id === e.id || x.date !== e.date) return false;
    const [c, d] = span(x);
    if (c < b && a < d) return false; // already overlapping
    const gap = c >= b ? c - b : a - d;
    return gap >= 0 && gap < 120;
  });
}

// Photo compression
function compressPhoto(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 360;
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

// Share helpers
function crewText(e) {
  const lines = Object.entries(e.qty || {}).filter(([, q]) => q > 0).map(([id, q]) => `• ${getItem(id)?.name || id}: ${q}`);
  return `${e.client} (${labelOf(EVENT_TYPES, e.type)})\n${e.date} | ${e.start}-${e.end}\n${e.venue}${e.address ? ' — ' + e.address : ''}\n${lines.join('\n')}`;
}
function shareText(text) {
  if (navigator.share) navigator.share({ text }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast(tr('copied')));
  else alert(text);
}

// Branded Quote PNG generator (Section 6.13)
async function shareQuoteImage(e) {
  const rows = Object.entries(e.qty || {}).filter(([, q]) => q > 0).map(([id, q]) => {
    const it = getItem(id);
    return { name: it?.name || id, q, price: num(it?.price), sum: q * num(it?.price) };
  });
  const tot = calcTotal(e);
  const paid = calcPaid(e.id);
  const bal = Math.max(0, tot - paid);

  const W = 720;
  const H = Math.max(540, 350 + rows.length * 36 + 150);
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#134a2c';
  ctx.fillRect(0, 0, W, 118);
  ctx.fillStyle = '#9c6f10';
  ctx.fillRect(0, 118, W, 8);

  // Logo if loaded
  try {
    const logo = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = 'icon-192.png'; });
    ctx.drawImage(logo, 28, 22, 72, 72);
  } catch (_) {}

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText('Das Decor', 116, 62);
  ctx.font = '18px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(tr('sub') + ' — ' + (lang === 'en' ? 'Client Quote' : 'የዋጋ ዝርዝር'), 116, 92);

  let y = 165;
  ctx.fillStyle = '#1c2b22';
  ctx.font = 'bold 22px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(`${e.client} (${labelOf(EVENT_TYPES, e.type)})`, 32, y);
  y += 30;
  ctx.font = '17px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillStyle = '#5a695f';
  ctx.fillText(`${e.date} (${toEthDate(e.date)}) | ${e.start} - ${e.end} | ${e.venue}`, 32, y);
  y += 32;

  ctx.fillStyle = '#e4dccb';
  ctx.fillRect(32, y, W - 64, 2);
  y += 28;

  ctx.fillStyle = '#1c2b22';
  ctx.font = 'bold 16px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(lang === 'en' ? 'Item' : 'እቃ', 36, y);
  ctx.fillText(lang === 'en' ? 'Qty × Price' : 'ብዛት × ዋጋ', 400, y);
  ctx.fillText(lang === 'en' ? 'Total' : 'ድምር', 585, y);
  y += 14;
  ctx.fillStyle = '#e4dccb';
  ctx.fillRect(32, y, W - 64, 1);
  y += 24;

  ctx.font = '16px system-ui, "Noto Sans Ethiopic", sans-serif';
  rows.forEach((r) => {
    ctx.fillStyle = '#1c2b22';
    ctx.fillText(r.name.slice(0, 28), 36, y);
    ctx.fillStyle = '#5a695f';
    ctx.fillText(`${r.q} × ${fmt(r.price)}`, 400, y);
    ctx.fillStyle = '#1c2b22';
    ctx.fillText(`${fmt(r.sum)}`, 585, y);
    y += 32;
  });

  y += 10;
  ctx.fillStyle = '#eef5f0';
  ctx.fillRect(32, y, W - 64, 138);
  y += 28;
  ctx.fillStyle = '#1c2b22';
  ctx.font = '16px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(`${tr('transport')}: ${fmt(e.transport)} ${tr('birr')}    |   ${tr('discount')}: -${fmt(e.discount)}`, 48, y);
  y += 36;
  ctx.fillStyle = '#134a2c';
  ctx.font = 'bold 26px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(`${tr('total')}: ${fmt(tot)} ${tr('birr')}`, 48, y);
  y += 36;
  ctx.fillStyle = bal > 0 ? '#a3231b' : '#134a2c';
  ctx.font = 'bold 18px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(`${tr('paid')}: ${fmt(paid)} ${tr('birr')}   |   ${tr('balance')}: ${fmt(bal)} ${tr('birr')}`, 48, y);

  c.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], `das-decor-quote-${e.date || 'event'}.png`, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'Das Decor Quote' }); return; } catch (_) {}
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
    toast(tr('saved'));
  }, 'image/png');
}

// Supabase REST helper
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

async function flushSyncQueue() {
  if (!HAS_SB || !auth?.access_token || !profile || profile.status !== 'approved' || !navigator.onLine || syncing) return;
  syncing = true;
  const remaining = [];
  for (const job of (db.pendingSync || [])) {
    try {
      const p = job.payload;
      if (job.type === 'item_upsert' && profile.role === 'owner') {
        await sbFetch('/rest/v1/items?on_conflict=id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({ id: p.id, business_id: profile.business_id, name: p.name, category: p.category, total_quantity: p.stock, notes: p.notes, photo_url: p.photo || null, updated_at: job.ts })
        });
        await sbFetch('/rest/v1/item_prices?on_conflict=item_id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({ item_id: p.id, business_id: profile.business_id, unit_price: p.price, updated_at: job.ts })
        });
      } else if (job.type === 'item_delete' && profile.role === 'owner') {
        await sbFetch(`/rest/v1/items?id=eq.${job.id}`, { method: 'DELETE' });
      } else if (job.type === 'event_upsert' && profile.role === 'owner') {
        await sbFetch('/rest/v1/events?on_conflict=id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({
            id: p.id, business_id: profile.business_id, type: p.type, client_name: p.client,
            client_phone: p.phone, contact_channel: p.channel, venue: p.venue, address: p.address, phone2: p.phone2 || null, confirmed: !!p.confirmed,
            event_date: p.date, start_time: p.start, end_time: p.end, updated_at: job.ts
          })
        });
        await sbFetch('/rest/v1/event_financials?on_conflict=event_id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({ event_id: p.id, business_id: profile.business_id, transport_cost: p.transport, labor_cost: p.labor, discount: p.discount, updated_at: job.ts })
        });
        await sbFetch(`/rest/v1/event_items?event_id=eq.${p.id}`, { method: 'DELETE' });
        const rows = Object.entries(p.qty || {}).filter(([, q]) => q > 0).map(([item_id, quantity]) => ({
          business_id: profile.business_id, event_id: p.id, item_id, quantity, source: 'own', updated_at: job.ts
        }));
        if (rows.length) await sbFetch('/rest/v1/event_items', { method: 'POST', body: JSON.stringify(rows) });
      } else if (job.type === 'event_delete' && profile.role === 'owner') {
        await sbFetch(`/rest/v1/events?id=eq.${job.id}`, { method: 'DELETE' });
      } else if (job.type === 'checklist_upsert') {
        await sbFetch('/rest/v1/checklist_entries?on_conflict=event_id,item_id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({
            business_id: profile.business_id, event_id: p.event_id, item_id: p.item_id,
            loaded: Boolean(p.loaded), returned: Boolean(p.returned),
            damaged_qty: num(p.damaged), lost_qty: num(p.lost),
            note: p.note || '', photo_url: p.photo || null, updated_by: auth.user.id, updated_at: job.ts
          })
        });
      } else if (job.type === 'payment_upsert' && profile.role === 'owner') {
        await sbFetch('/rest/v1/payments?on_conflict=id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({ id: p.id, business_id: profile.business_id, event_id: p.event_id, amount: p.amount, paid_date: p.paid_date, note: p.note || '' })
        });
      } else if (job.type === 'payment_delete' && profile.role === 'owner') {
        await sbFetch(`/rest/v1/payments?id=eq.${job.id}`, { method: 'DELETE' });
      } else if (job.type === 'rentin_upsert' && profile.role === 'owner') {
        await sbFetch('/rest/v1/rentals_in?on_conflict=id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({ id: p.id, business_id: profile.business_id, event_id: p.event_id, item_name: p.item_name, quantity: p.quantity, supplier_name: p.supplier_name, supplier_phone: p.supplier_phone, cost: p.cost })
        });
      } else if (job.type === 'rentin_delete' && profile.role === 'owner') {
        await sbFetch(`/rest/v1/rentals_in?id=eq.${job.id}`, { method: 'DELETE' });
      } else if (job.type === 'rentout_upsert' && profile.role === 'owner') {
        await sbFetch('/rest/v1/rentals_out?on_conflict=id', {
          method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify({ id: p.id, business_id: profile.business_id, item_id: p.item_id, quantity: p.quantity, renter_name: p.renter_name, renter_phone: p.renter_phone, price: p.price, start_date: p.start_date, end_date: p.end_date, returned: Boolean(p.returned) })
        });
      } else if (job.type === 'rentout_delete' && profile.role === 'owner') {
        await sbFetch(`/rest/v1/rentals_out?id=eq.${job.id}`, { method: 'DELETE' });
      } else if (job.type === 'timelog_insert') {
        await sbFetch('/rest/v1/setup_time_logs', {
          method: 'POST',
          body: JSON.stringify({ id: p.id, business_id: profile.business_id, event_id: p.event_id, event_type: p.event_type, actual_minutes: p.actual_minutes, logged_by: auth.user.id })
        });
      }
    } catch (e) {
      console.warn('Sync retry later:', job.type, e.message);
      remaining.push(job);
    }
  }
  db.pendingSync = remaining;
  await persist();
  syncing = false;
}

async function loadProfileAndData() {
  if (!HAS_SB || !auth?.user?.id || !navigator.onLine) return;
  const rows = await sbFetch(`/rest/v1/profiles?id=eq.${auth.user.id}&select=*`);
  profile = rows?.[0] || null;
  if (!profile) { tab = 'team'; return; }
  if (profile.status !== 'approved') return;

  await flushSyncQueue();

  const [items, events, evItems, chks, logs] = await Promise.all([
    sbFetch(`/rest/v1/items?select=*&order=name.asc`),
    sbFetch(`/rest/v1/events?select=*&order=event_date.asc,start_time.asc`),
    sbFetch(`/rest/v1/event_items?select=*`),
    sbFetch(`/rest/v1/checklist_entries?select=*`),
    sbFetch(`/rest/v1/setup_time_logs?select=*`)
  ]);

  let priceMap = {}, finMap = {};
  if (profile.role === 'owner') {
    const [prices, fins, pays, rIn, rOut, team] = await Promise.all([
      sbFetch(`/rest/v1/item_prices?select=*`),
      sbFetch(`/rest/v1/event_financials?select=*`),
      sbFetch(`/rest/v1/payments?select=*&order=paid_date.desc`),
      sbFetch(`/rest/v1/rentals_in?select=*&order=created_at.desc`),
      sbFetch(`/rest/v1/rentals_out?select=*&order=created_at.desc`),
      sbFetch(`/rest/v1/profiles?business_id=eq.${profile.business_id}&select=*&order=created_at.desc`)
    ]);
    (prices || []).forEach((p) => { priceMap[p.item_id] = Number(p.unit_price || 0); });
    (fins || []).forEach((f) => { finMap[f.event_id] = f; });
    db.payments = (pays || []).map((p) => ({ id: p.id, event_id: p.event_id, amount: Number(p.amount), paid_date: p.paid_date, note: p.note || '' }));
    db.rentalsIn = rIn || [];
    db.rentalsOut = rOut || [];
    teamProfiles = team || [];
  }

  const qtyByEvent = {};
  (evItems || []).forEach((ei) => { qtyByEvent[ei.event_id] = qtyByEvent[ei.event_id] || {}; qtyByEvent[ei.event_id][ei.item_id] = ei.quantity; });

  db.items = (items || []).map((i) => ({ id: i.id, name: i.name, category: i.category, stock: i.total_quantity, price: priceMap[i.id] || 0, notes: i.notes || '', photo: i.photo_url || '' }));
  const prevEvMap = Object.fromEntries((db.events || []).map((x) => [x.id, x]));
  db.events = (events || []).map((e) => {
    const f = finMap[e.id] || {};
    return {
      id: e.id, type: e.type, client: e.client_name, phone: e.client_phone || '', channel: e.contact_channel || 'telegram',
      venue: e.venue, address: e.address || '', phone2: e.phone2 || '', confirmed: !!e.confirmed, date: e.event_date,
      start: String(e.start_time || '').slice(0, 5), end: String(e.end_time || '').slice(0, 5),
      transport: Number(f.transport_cost || 0), labor: Number(f.labor_cost || 0), discount: Number(f.discount || 0),
      qty: qtyByEvent[e.id] || {},
      design_png: prevEvMap[e.id]?.design_png || ''
    };
  });
  const nextChk = { ...db.checklist };
  (chks || []).forEach((c) => {
    nextChk[chkKey(c.event_id, c.item_id)] = { loaded: Boolean(c.loaded), returned: Boolean(c.returned), damaged: Number(c.damaged_qty || 0), lost: Number(c.lost_qty || 0), note: c.note || '', photo: c.photo_url || '' };
  });
  db.checklist = nextChk;
  db.timeLogs = logs || [];
  await persist();
  if (typeof loadRented === 'function') loadRented();
}

// UI Helpers
const field = (n, p, t = 'text', v = '', x = 'required') =>
  `<input name="${n}" type="${t}" placeholder="${esc(p)}" aria-label="${esc(p)}" value="${esc(v)}" ${x}>`;

function eventCardHTML(e) {
  const owner = isOwner();
  const tot = calcTotal(e);
  const paid = calcPaid(e.id);
  const bal = Math.max(0, tot - paid);
  const profit = calcProfit(e);
  const warns = shortages(e);
  const tight = hasTightGap(e);
  const est = estRangeForType(e.type);
  const itemIds = Object.keys(e.qty || {}).filter((id) => num(e.qty[id]) > 0);
  const loadedCount = itemIds.filter((id) => db.checklist[chkKey(e.id, id)]?.loaded).length;
  const retCount = itemIds.filter((id) => db.checklist[chkKey(e.id, id)]?.returned).length;
  const dmgCount = itemIds.reduce((s, id) => s + num(db.checklist[chkKey(e.id, id)]?.damaged) + num(db.checklist[chkKey(e.id, id)]?.lost), 0);

  return `
    <article class="card">
      <div class="r" style="justify-content:space-between;align-items:flex-start">
        <div><strong>${esc(e.client)}</strong> <span class="badge">${esc(labelOf(EVENT_TYPES, e.type))}</span></div>
        <span class="muted" style="text-align:right">${esc(e.date)}<br><small>${esc(toEthDate(e.date))}</small></span>
      </div>
      <div class="muted">${esc(e.start)} - ${esc(e.end)} | ${esc(e.venue)}${e.address ? ' (' + esc(e.address) + ')' : ''}</div>
      ${owner && e.phone ? `<div class="phone-row"><span>${esc(e.phone)} <small class="muted">· ${esc(labelOf(CHANNELS, e.channel))}</small></span><span class="phone-actions"><a class="phone-btn" href="tel:${esc(e.phone.replace(/\s+/g, ''))}">📞 ${lang === 'en' ? 'Call' : 'ደውል'}</a><a class="phone-btn sms" href="sms:${esc(e.phone.replace(/\s+/g, ''))}">💬 SMS</a></span></div>` : ''}
      ${est ? `<div class="muted">${tr('estRange')}: <strong>${esc(est)}</strong></div>` : ''}
      ${itemIds.length ? `<div class="muted">${tr('chkSummary')}: ${loadedCount}/${itemIds.length} · ${tr('chkRetSummary')}: ${retCount}/${itemIds.length}${dmgCount ? ` · <span class="badge warn">${tr('damaged')}/${tr('lost')}: ${dmgCount}</span>` : ''}</div>` : ''}
      ${owner ? `
        <div style="margin-top:5px">
          <strong>${fmt(tot)} ${tr('birr')}</strong>
          <span class="badge ${bal > 0 ? 'warn' : ''}">${tr('balance')}: ${fmt(bal)} ${tr('birr')}</span>
          <span class="badge gold">${tr('profit')}: ${fmt(profit)} ${tr('birr')}</span>
        </div>` : ''}
      ${warns.map((s) => `<div class="w">⚠ ${esc(s)}</div>`).join('')}
      ${tight ? `<div class="info">⏱ ${tr('tightGap')}</div>` : ''}
      <div class="r-wrap">
        <button type="button" class="s" data-chk="${esc(e.id)}">✓ ${tr('checklist')}</button>
        ${owner ? `<button type="button" class="s" data-pay="${esc(e.id)}">${tr('payments')}</button>` : ''}
        ${owner ? `<button type="button" class="s" data-open="${esc(e.id)}">${tr('edit')}</button>` : ''}
        <button type="button" class="s" data-crew="${esc(e.id)}">${tr('sendCrew')}</button>
        ${owner ? `<button type="button" class="s" data-quote-img="${esc(e.id)}">${tr('quoteImg')}</button>` : ''}
      </div>
    </article>`;
}

const NAV_ICONS = {
  events: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h4M8 18h7"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><circle cx="12" cy="15" r="1.5"/></svg>',
  items: '<svg viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3.27 8L12 13l8.73-5M12 13v9"/></svg>',
  rent: '<svg viewBox="0 0 24 24"><path d="M4 7h12l-3-3M20 17H8l3 3"/><path d="M4 7v4M20 17v-4"/></svg>',
  design: '<svg viewBox="0 0 24 24"><path d="M12 2l2.6 5.6L20 10l-5.4 2.4L12 18l-2.6-5.6L4 10l5.4-2.4L12 2z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
  team: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5A5 5 0 0 1 21.5 20"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
};

function renderNav() {
  const tabs = isOwner()
    ? [['events', tr('navEvents')], ['cal', tr('navCal')], ['items', tr('navItems')], ['rent', tr('navRent')], ['design', tr('navDesign')], ['team', tr('navTeam')], ['more', tr('navMore')]]
    : [['events', tr('navEvents')], ['cal', tr('navCal')], ['items', tr('navItems')], ['team', tr('navTeam')]];
  $('#n').innerHTML = tabs.map(([k, l]) => `<button type="button" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${NAV_ICONS[k] || ''}<span>${l}</span></button>`).join('');
}

function renderAuthScreen() {
  $('#m').innerHTML = `
    <div class="card auth-card">
      <div class="auth-hero">
        <img src="icon-192.png" alt="Das Decor">
        <h2>Das Decor</h2>
        <p>${lang === 'am' ? 'የዝግጅት ማስዋቢያ አስተዳደር' : 'Event Decoration Management'}</p>
      </div>
      <h3>${tr('login')} / ${tr('signup')}</h3>
      <form id="authF">
        <label>${tr('fullName')}</label>${field('name', tr('fullName'), 'text', '', '')}
        <label>${tr('email')}</label>${field('email', 'name@example.com', 'email', '')}
        <label>${tr('password')}</label>${field('password', '••••••', 'password', '', 'required minlength="6"')}
        <div class="r" style="margin-top:8px">
          <button type="submit">${tr('login')}</button>
          <button type="button" class="s" id="signupBtn">${tr('signup')}</button>
        </div>
      </form>
    </div>`;
}

function renderEvents() {
  const owner = isOwner();
  const list = [...db.events].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  return `${!owner ? `<div class="card"><span class="badge gold">${tr('workerBanner')}</span></div>` : `<button type="button" data-new>${tr('newEvent')}</button>`}${list.length ? list.map(eventCardHTML).join('') : `<div class="card muted">${tr('noEvents')}</div>`}`;
}

function renderPayments(evId) {
  const e = db.events.find((x) => x.id === evId);
  if (!e) { activePaymentsEventId = ''; editingPayId = ''; return renderEvents(); }
  const tot = calcTotal(e);
  const paid = calcPaid(evId);
  const bal = Math.max(0, tot - paid);
  const list = (db.payments || []).filter((p) => p.event_id === evId).sort((a, b) => (b.paid_date || '').localeCompare(a.paid_date || ''));
  const editP = editingPayId ? list.find((p) => p.id === editingPayId) : null;
  return `
    <div class="card">
      <div class="r" style="justify-content:space-between">
        <h2>${tr('payments')} — ${esc(e.client)}</h2>
        <button type="button" class="s" style="flex:0 0 auto;width:auto" data-pay-back>${tr('cancel')}</button>
      </div>
      <div class="total-box">
        <div>${tr('total')}: <strong>${fmt(tot)} ${tr('birr')}</strong></div>
        <div>${tr('paid')}: <strong>${fmt(paid)} ${tr('birr')}</strong></div>
        <div class="big" style="color:${bal > 0 ? '#a3231b' : '#134a2c'}">${tr('balance')}: ${fmt(bal)} ${tr('birr')}</div>
      </div>
      <form id="payF" data-ev="${esc(evId)}" data-id="${esc(editP?.id || '')}">
        <div class="r">
          <div><label>${tr('amount')}</label>${field('amount', '0', 'number', editP ? editP.amount : '', 'required min="1" step="0.01"')}</div>
          <div><label>${tr('date')}</label>${field('paid_date', '', 'date', editP?.paid_date || new Date().toISOString().slice(0, 10))}</div>
        </div>
        <label>${tr('payNote')}</label>${field('note', tr('payNote'), 'text', editP?.note || '', '')}
        <button type="submit">${editP ? tr('edit') + ' ✓' : tr('addPayment')}</button>
        ${editP ? `<button type="button" class="s" data-cancel-pay>${tr('cancel')}</button>` : ''}
      </form>
    </div>
    ${list.length ? list.map((p) => `
      <div class="card r" style="justify-content:space-between">
        <div><strong>${fmt(p.amount)} ${tr('birr')}</strong> <span class="muted">${esc(p.paid_date)}</span>${p.note ? `<div class="muted">${esc(p.note)}</div>` : ''}</div>
        <div class="r" style="flex:0 0 auto">
          <button type="button" class="s" style="width:auto;padding:6px 10px" data-edit-pay="${esc(p.id)}">${tr('edit')}</button>
          <button type="button" class="d" style="width:auto;padding:6px 10px" data-del-pay="${esc(p.id)}">×</button>
        </div>
      </div>`).join('') : `<div class="card muted">${tr('noPayments')}</div>`}
  `;
}

function renderRentals() {
  const editIn = editingRentInId ? (db.rentalsIn || []).find((r) => r.id === editingRentInId) : null;
  const editOut = editingRentOutId ? (db.rentalsOut || []).find((r) => r.id === editingRentOutId) : null;
  const evOpts = db.events.map((e) => `<option value="${esc(e.id)}" ${editIn?.event_id === e.id ? 'selected' : ''}>${esc(e.client)} (${esc(e.date)})</option>`).join('');
  const itOpts = db.items.map((i) => `<option value="${esc(i.id)}" ${editOut?.item_id === i.id ? 'selected' : ''}>${esc(i.name)} (${i.stock})</option>`).join('');
  const seg = `
    <div class="seg">
      <button type="button" class="s" data-rent-mode="in" aria-pressed="${rentMode === 'in'}">${tr('rentIn')}</button>
      <button type="button" class="s" data-rent-mode="out" aria-pressed="${rentMode === 'out'}">${tr('rentOut')}</button>
    </div>`;

  if (rentMode === 'in') {
    return `${seg}
      <div class="card">
        <h2>${editIn ? tr('edit') : tr('addRentIn')}</h2>
        <form id="rentInF" data-id="${esc(editIn?.id || '')}">
          <label>${tr('selectEvent')}</label><select name="event_id" required>${evOpts}</select>
          <div class="r">
            <div><label>${tr('itemName')}</label>${field('item_name', tr('itemName'), 'text', editIn?.item_name || '')}</div>
            <div><label>${tr('qty')}</label>${field('quantity', '1', 'number', editIn ? editIn.quantity : '1', 'required min="1"')}</div>
          </div>
          <div class="r">
            <div><label>${tr('supplier')}</label>${field('supplier_name', tr('supplier'), 'text', editIn?.supplier_name || '', '')}</div>
            <div><label>${tr('supplierPhone')}</label>${field('supplier_phone', '09...', 'tel', editIn?.supplier_phone || '', '')}</div>
          </div>
          <label>${tr('cost')}</label>${field('cost', '0', 'number', editIn ? editIn.cost : '', 'required min="0"')}
          <button type="submit">${editIn ? tr('edit') + ' ✓' : tr('addRentIn')}</button>
          ${editIn ? `<button type="button" class="s" data-cancel-rin>${tr('cancel')}</button>` : ''}
        </form>
      </div>
      ${(db.rentalsIn || []).length ? db.rentalsIn.map((r) => {
        const ev = db.events.find((e) => e.id === r.event_id);
        return `<div class="card r" style="justify-content:space-between">
          <div>
            <strong>${esc(r.item_name)} × ${r.quantity}</strong> · <span class="badge warn">${fmt(r.cost)} ${tr('birr')}</span>
            <div class="muted">${esc(ev?.client || '')} | ${esc(r.supplier_name || '')} ${esc(r.supplier_phone || '')}</div>
          </div>
          <div class="r" style="flex:0 0 auto">
            <button type="button" class="s" style="width:auto;padding:6px 10px" data-edit-rin="${esc(r.id)}">${tr('edit')}</button>
            <button type="button" class="d" style="width:auto;padding:6px 10px" data-del-rin="${esc(r.id)}">×</button>
          </div>
        </div>`;
      }).join('') : `<div class="card muted">${tr('noRentals')}</div>`}`;
  }

  return `${seg}
    <div class="card">
      <h2>${editOut ? tr('edit') : tr('addRentOut')}</h2>
      <form id="rentOutF" data-id="${esc(editOut?.id || '')}">
        <label>${tr('selectItem')}</label><select name="item_id" required>${itOpts}</select>
        <div class="r">
          <div><label>${tr('qty')}</label>${field('quantity', '1', 'number', editOut ? editOut.quantity : '1', 'required min="1"')}</div>
          <div><label>${tr('unitPrice')}</label>${field('price', '0', 'number', editOut ? editOut.price : '', 'required min="0"')}</div>
        </div>
        <div class="r">
          <div><label>${tr('renter')}</label>${field('renter_name', tr('renter'), 'text', editOut?.renter_name || '')}</div>
          <div><label>${tr('renterPhone')}</label>${field('renter_phone', '09...', 'tel', editOut?.renter_phone || '', '')}</div>
        </div>
        <div class="r">
          <div><label>${tr('start')}</label>${field('start_date', '', 'date', editOut?.start_date || new Date().toISOString().slice(0, 10))}</div>
          <div><label>${tr('end')}</label>${field('end_date', '', 'date', editOut?.end_date || new Date().toISOString().slice(0, 10))}</div>
        </div>
        <button type="submit">${editOut ? tr('edit') + ' ✓' : tr('addRentOut')}</button>
        ${editOut ? `<button type="button" class="s" data-cancel-rout>${tr('cancel')}</button>` : ''}
      </form>
    </div>
    ${(db.rentalsOut || []).length ? db.rentalsOut.map((r) => {
      const it = getItem(r.item_id);
      return `<div class="card r" style="justify-content:space-between">
        <div>
          <strong>${esc(it?.name || r.item_id)} × ${r.quantity}</strong> · <span class="badge">${fmt(r.price)} ${tr('birr')}</span>
          <div class="muted">${esc(r.renter_name)} ${esc(r.renter_phone || '')} | ${esc(r.start_date)} → ${esc(r.end_date)}</div>
          <label class="chk-toggle" style="margin-top:4px"><input type="checkbox" data-rout-ret="${esc(r.id)}" ${r.returned ? 'checked' : ''}> ${tr('returnedFlag')}</label>
        </div>
        <div class="r" style="flex:0 0 auto">
          <button type="button" class="s" style="width:auto;padding:6px 10px" data-edit-rout="${esc(r.id)}">${tr('edit')}</button>
          <button type="button" class="d" style="width:auto;padding:6px 10px" data-del-rout="${esc(r.id)}">×</button>
        </div>
      </div>`;
    }).join('') : `<div class="card muted">${tr('noRentals')}</div>`}`;
}

function _ethToIso(y, m, d) {
  return new Date((1723856 + 365 * y + Math.floor(y / 4) + 30 * m + d - 31 - 2440588) * 864e5).toISOString().slice(0, 10);
}
function _isoToEthParts(iso) {
  const j = Math.floor(Date.parse(iso) / 864e5) + 2440588;
  const r = (j - 1723856) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  return [4 * Math.floor((j - 1723856) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460), Math.floor(n / 30) + 1, (n % 30) + 1];
}
function _ethDaysInMonth(y, m) {
  return m === 13 ? (y % 4 === 3 ? 6 : 5) : 30;
}
let ethCalY = _isoToEthParts(calSelected)[0];
let ethCalM = _isoToEthParts(calSelected)[1];

function renderCalendar() {
  const todayStr = new Date().toISOString().slice(0, 10);
  const counts = {};
  db.events.forEach((e) => { if (e.date) counts[e.date] = (counts[e.date] || 0) + 1; });
  const nowMs = Date.parse(todayStr);
  const next30 = db.events.filter((e) => { const ms = Date.parse(e.date); return ms >= nowMs && ms <= nowMs + 30 * 86400000; }).length;
  const dow = lang === 'en' ? DOW_EN : DOW_AM;

  let headerTitle = '';
  const cells = [];

  if (calMode === 'eth') {
    const firstIso = _ethToIso(ethCalY, ethCalM, 1);
    const firstDay = new Date(firstIso + 'T00:00:00Z').getUTCDay();
    const totalDays = _ethDaysInMonth(ethCalY, ethCalM);
    headerTitle = `${ETH_MONTHS[ethCalM - 1]} ${ethCalY}`;
    for (let i = 0; i < firstDay; i++) cells.push(`<div class="cal-day empty"></div>`);
    for (let d = 1; d <= totalDays; d++) {
      const ds = _ethToIso(ethCalY, ethCalM, d);
      const gd = Number(ds.slice(8, 10));
      const c = counts[ds] || 0;
      const cls = ['cal-day', ds === todayStr ? 'today' : '', ds === calSelected ? 'selected' : '', c ? 'booked' : ''].filter(Boolean).join(' ');
      cells.push(`<button type="button" class="${cls}" data-cal-day="${ds}">${d}<span class="cal-sub">${gd}</span>${c ? `<span class="cal-dot">${c}</span>` : ''}</button>`);
    }
  } else {
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    headerTitle = `${lang === 'en' ? MONTHS_EN[calMonth] : MONTHS_AM[calMonth]} ${calYear}`;
    for (let i = 0; i < firstDay; i++) cells.push(`<div class="cal-day empty"></div>`);
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const ed = _isoToEthParts(ds)[2];
      const c = counts[ds] || 0;
      const cls = ['cal-day', ds === todayStr ? 'today' : '', ds === calSelected ? 'selected' : '', c ? 'booked' : ''].filter(Boolean).join(' ');
      cells.push(`<button type="button" class="${cls}" data-cal-day="${ds}">${d}<span class="cal-sub">${ed}</span>${c ? `<span class="cal-dot">${c}</span>` : ''}</button>`);
    }
  }

  const dayEvents = db.events.filter((e) => e.date === calSelected).sort((a, b) => a.start.localeCompare(b.start));
  return `
    <div class="card">
      <div class="seg">
        <button type="button" class="s" data-cal-mode="eth" aria-pressed="${calMode === 'eth'}">የኢትዮጵያ</button>
        <button type="button" class="s" data-cal-mode="greg" aria-pressed="${calMode === 'greg'}">Gregorian</button>
      </div>
      <div class="cal-hdr">
        <button type="button" class="s" data-cal-prev>◀</button>
        <strong>${headerTitle}</strong>
        <button type="button" class="s" data-cal-today>${tr('today')}</button>
        <button type="button" class="s" data-cal-next>▶</button>
      </div>
      <div class="cal-grid">${dow.map((x) => `<div class="cal-dow">${x}</div>`).join('')}${cells.join('')}</div>
      <div class="cal-legend">
        <span><i class="dot-lg" style="background:var(--g-booked);border:1px solid var(--g-booked-border)"></i>${lang === 'en' ? 'Booked' : 'የተያዘ ቀን'}</span>
        <span><i class="dot-lg" style="background:#f4cf6e;border:1px solid var(--o)"></i>${tr('today')}</span>
        <span><i class="dot-lg" style="background:#0f4428"></i>${lang === 'en' ? 'Selected' : 'የተመረጠ'}</span>
      </div>
      <div class="muted" style="margin-top:6px">${tr('next30')}: <strong>${next30}</strong></div>
    </div>
    <h3>${(() => {
      const wdNames = lang === 'en' ? ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] : ['እሁድ','ሰኞ','ማክሰኞ','ረቡዕ','ሐሙስ','አርብ','ቅዳሜ'];
      const wd = wdNames[new Date(calSelected + 'T00:00:00Z').getUTCDay()];
      return `${wd} ${esc(toEthDate(calSelected))}`;
    })()} <span class="muted">(${esc(calSelected)})</span></h3>
    ${dayEvents.length ? dayEvents.map(eventCardHTML).join('') : `<div class="card muted">${tr('noEventsDay')}</div>`}
  `;
}

function renderChecklist(evId) {
  const e = db.events.find((x) => x.id === evId);
  if (!e) { activeChecklistEventId = ''; return renderEvents(); }
  const itemIds = Object.keys(e.qty || {}).filter((id) => num(e.qty[id]) > 0);
  const loadedCount = itemIds.filter((id) => db.checklist[chkKey(e.id, id)]?.loaded).length;
  const retCount = itemIds.filter((id) => db.checklist[chkKey(e.id, id)]?.returned).length;

  return `
    <div class="card">
      <div class="r" style="justify-content:space-between">
        <h2>${tr('checklist')}</h2>
        <button type="button" class="s" style="flex:0 0 auto;width:auto" data-chk-back>${tr('cancel')}</button>
      </div>
      <strong>${esc(e.client)}</strong> · <span class="muted">${esc(e.date)} ${esc(e.start)}-${esc(e.end)} | ${esc(e.venue)}</span>
      <div style="margin-top:6px">
        <span class="badge ${loadedCount < itemIds.length ? 'warn' : ''}">${tr('chkSummary')}: ${loadedCount}/${itemIds.length}</span>
        <span class="badge ${retCount < itemIds.length ? 'gold' : ''}">${tr('chkRetSummary')}: ${retCount}/${itemIds.length}</span>
      </div>
      <form id="timeF" data-ev="${esc(e.id)}" data-type="${esc(e.type)}" class="r" style="margin-top:8px">
        ${field('actual_minutes', tr('setupTime'), 'number', '', 'required min="1"')}
        <button type="submit" style="flex:0 0 auto;width:auto">${tr('logTime')}</button>
      </form>
    </div>
    ${itemIds.length ? itemIds.map((id) => {
      const it = getItem(id);
      const q = e.qty[id];
      const c = db.checklist[chkKey(e.id, id)] || { loaded: false, returned: false, damaged: 0, lost: 0, note: '', photo: '' };
      const miss = !c.loaded || !c.returned;
      return `
        <div class="chk-row ${miss ? 'miss' : ''}">
          <div class="r" style="justify-content:space-between">
            <strong>${esc(it?.name || id)} × ${q}</strong>
            ${miss ? `<span class="badge warn">${tr('missing')}</span>` : `<span class="badge">✓</span>`}
          </div>
          <div class="chk-line">
            <label class="chk-toggle"><input type="checkbox" data-chk-toggle="loaded" data-ev="${esc(e.id)}" data-it="${esc(id)}" ${c.loaded ? 'checked' : ''}> ${tr('loaded')}</label>
            <label class="chk-toggle"><input type="checkbox" data-chk-toggle="returned" data-ev="${esc(e.id)}" data-it="${esc(id)}" ${c.returned ? 'checked' : ''}> ${tr('returned')}</label>
          </div>
          <div class="r" style="margin-top:6px">
            <div><label>${tr('damaged')}</label><input type="number" min="0" value="${c.damaged || ''}" placeholder="0" data-chk-num="damaged" data-ev="${esc(e.id)}" data-it="${esc(id)}"></div>
            <div><label>${tr('lost')}</label><input type="number" min="0" value="${c.lost || ''}" placeholder="0" data-chk-num="lost" data-ev="${esc(e.id)}" data-it="${esc(id)}"></div>
          </div>
          <input type="text" value="${esc(c.note || '')}" placeholder="${esc(tr('chkNote'))}" data-chk-note data-ev="${esc(e.id)}" data-it="${esc(id)}">
          <label>${tr('dmgPhoto')}</label>
          <input type="file" accept="image/*" data-chk-photo data-ev="${esc(e.id)}" data-it="${esc(id)}">
          ${c.photo ? `<img class="dmg-thumb" src="${c.photo}" alt="damage">` : ''}
        </div>`;
    }).join('') : `<div class="card muted">${tr('noItems')}</div>`}
  `;
}


function computeRoomLayout(L, W, H, style) {
  const usableArea = Math.max(4, (L - 1.2) * (W - 2.0)); // reserve aisle & stage buffer
  const maxTables = style === 'wedding' ? Math.max(1, Math.floor(usableArea / 6.5)) : style === 'party' ? Math.max(1, Math.floor(usableArea / 10)) : 0;
  const maxChairs = style === 'wedding' ? maxTables * 8 : style === 'ceremony' ? Math.max(4, Math.floor(usableArea / 0.85)) : Math.max(4, Math.floor(usableArea / 2.2));
  const maxStage = L >= 6 && W >= 6 ? 1 : 0;
  const maxDrapes = Math.max(2, Math.round((2 * (L + W)) / 4));
  const maxLights = Math.max(2, Math.round((L * W) / 14));
  const maxFlowers = style === 'wedding' ? Math.max(2, maxTables) : Math.max(2, Math.round(W / 2));

  const picked = [];
  const qtyMap = {};
  const take = (cat, desired) => {
    if (desired <= 0) return;
    let rem = desired;
    for (const it of db.items.filter((x) => x.category === cat && x.stock > 0)) {
      if (rem <= 0) break;
      const q = Math.min(it.stock, rem);
      qtyMap[it.id] = (qtyMap[it.id] || 0) + q;
      picked.push({ id: it.id, name: it.name, cat, q, price: num(it.price) });
      rem -= q;
    }
  };
  take('chairs', maxChairs);
  take('tables', maxTables);
  take('stage', maxStage);
  take('drapes', maxDrapes);
  take('lights', maxLights);
  take('flowers', maxFlowers);

  const totalCost = picked.reduce((s, p) => s + p.q * p.price, 0);
  return { L, W, H, style, maxTables, maxChairs, maxStage, maxLights, picked, qtyMap, totalCost };
}

function drawFloorPlan() {
  const c = $('#designCanvas');
  if (!c || !designState.plan) return;
  const p = designState.plan;
  const CW = 640, CH = 460;
  c.width = CW; c.height = CH;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f8f7f3';
  ctx.fillRect(0, 0, CW, CH);
  ctx.fillStyle = '#134a2c';
  ctx.fillRect(0, 0, CW, 56);
  ctx.fillStyle = '#9c6f10';
  ctx.fillRect(0, 56, CW, 5);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText(`Das Decor — ${p.L}m × ${p.W}m × ${p.H}m (${p.style})`, 20, 36);

  // Room box scaled to fit
  const pad = 42, availW = CW - pad * 2, availH = CH - 135;
  const scale = Math.min(availW / Math.max(1, p.L), availH / Math.max(1, p.W));
  const rw = p.L * scale, rh = p.W * scale;
  const rx = (CW - rw) / 2, ry = 84 + (availH - rh) / 2;

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#134a2c';
  ctx.lineWidth = 4;
  ctx.fillRect(rx, ry, rw, rh);
  ctx.strokeRect(rx, ry, rw, rh);

  // Drapes border dots
  ctx.fillStyle = '#9c6f10';
  for (let i = 0; i <= 8; i++) {
    ctx.beginPath(); ctx.arc(rx + (rw * i) / 8, ry + 4, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(rx + (rw * i) / 8, ry + rh - 4, 4, 0, Math.PI * 2); ctx.fill();
  }

  // Stage at front (left side)
  if (p.maxStage > 0) {
    const sw = Math.min(rw * 0.2, 72), sh = Math.min(rh * 0.56, 150);
    ctx.fillStyle = '#e9f2ec';
    ctx.strokeStyle = '#134a2c';
    ctx.lineWidth = 2;
    ctx.fillRect(rx + 10, ry + (rh - sh) / 2, sw, sh);
    ctx.strokeRect(rx + 10, ry + (rh - sh) / 2, sw, sh);
    ctx.fillStyle = '#134a2c';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText('STAGE', rx + 18, ry + rh / 2 + 4);
  }

  // Seating layout area
  const startX = rx + (p.maxStage > 0 ? Math.min(rw * 0.26, 98) : 26);
  const endX = rx + rw - 24;
  const areaW = Math.max(40, endX - startX);
  const areaH = Math.max(40, rh - 40);

  if (p.style === 'wedding' || p.style === 'party') {
    const n = Math.min(p.maxTables, 18);
    const cols = Math.max(1, Math.ceil(Math.sqrt(n * (areaW / areaH))));
    const rows = Math.max(1, Math.ceil(n / cols));
    for (let i = 0; i < n; i++) {
      const col = i % cols, row = Math.floor(i / cols);
      const cx = startX + (col + 0.5) * (areaW / cols);
      const cy = ry + 20 + (row + 0.5) * (areaH / rows);
      ctx.fillStyle = '#f8efd9';
      ctx.strokeStyle = '#9c6f10';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, Math.min(18, Math.min(areaW / cols, areaH / rows) * 0.28), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else {
    const n = Math.min(p.maxChairs, 96);
    const cols = Math.max(2, Math.ceil(Math.sqrt(n * 1.4)));
    const rows = Math.max(1, Math.ceil(n / cols));
    ctx.fillStyle = '#134a2c';
    for (let i = 0; i < n; i++) {
      const col = i % cols, row = Math.floor(i / cols);
      const cx = startX + (col + 0.5) * (areaW / cols);
      const cy = ry + 20 + (row + 0.5) * (areaH / rows);
      ctx.fillRect(cx - 4, cy - 4, 8, 8);
    }
  }

  // Footer summary
  ctx.fillStyle = '#1c2b22';
  ctx.font = 'bold 14px system-ui, "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(`Est. Inventory Items: ${p.picked.reduce((s, x) => s + x.q, 0)} pcs  |  Est. Price: ${fmt(p.totalCost)} ETB`, 20, CH - 18);
}

function renderDesign() {
  const p = designState.plan;
  const evOpts = db.events.map((e) => `<option value="${esc(e.id)}" ${designState.targetEventId === e.id ? 'selected' : ''}>${esc(e.client)} (${esc(e.date)})</option>`).join('');
  return `
    <div class="card">
      <h2>${tr('designTitle')}</h2>
      <p class="muted">${tr('designHint')}</p>
      <form id="designF">
        <label>${tr('roomPhoto')}</label>
        <input type="file" id="roomPhotoInp" accept="image/*">
        ${designState.photo ? `<img class="room-preview" src="${designState.photo}" alt="room">` : ''}
        <div class="r">
          <div><label>${tr('lengthM')}</label>${field('L', '12', 'number', designState.L, 'required min="2" step="0.1"')}</div>
          <div><label>${tr('widthM')}</label>${field('W', '8', 'number', designState.W, 'required min="2" step="0.1"')}</div>
          <div><label>${tr('heightM')}</label>${field('H', '3.5', 'number', designState.H, 'required min="2" step="0.1"')}</div>
        </div>
        <label>${tr('layoutStyle')}</label>
        <select name="style">
          <option value="wedding" ${designState.style === 'wedding' ? 'selected' : ''}>${tr('styleWedding')}</option>
          <option value="ceremony" ${designState.style === 'ceremony' ? 'selected' : ''}>${tr('styleCeremony')}</option>
          <option value="party" ${designState.style === 'party' ? 'selected' : ''}>${tr('styleParty')}</option>
        </select>
        <button type="submit">${tr('genLayout')}</button>
      </form>
    </div>
    ${p ? `
      <div class="card">
        <canvas id="designCanvas"></canvas>
        <h3>${tr('selectItems')}</h3>
        ${p.picked.length ? p.picked.map((x) => `<div class="qty-row"><span>${esc(x.name)} <small class="muted">(${esc(labelOf(CATEGORIES, x.cat))})</small></span><strong>× ${x.q}</strong></div>`).join('') : `<p class="muted">${tr('noItems')}</p>`}
        <div class="total-box"><div class="big">${tr('total')}: ${fmt(p.totalCost)} ${tr('birr')}</div></div>
        <label>${tr('selectEvent')}</label>
        <select id="applyEventSel">${evOpts}</select>
        <div class="r" style="margin-top:6px">
          <button type="button" id="applyDesignBtn" ${!p.picked.length ? 'disabled' : ''}>${tr('applyEvent')}</button>
          <button type="button" class="s" id="shareDesignBtn">${tr('sharePlan')}</button>
        </div>
      </div>` : ''}
  `;
}

function renderItems() {
  const owner = isOwner();
  const editIt = editingItemId ? getItem(editingItemId) : null;
  const form = owner ? `
    <div class="card">
      <h2>${editIt ? tr('editItem') : tr('addItem')}</h2>
      <form id="itemF" data-id="${esc(editIt?.id || '')}">
        <label>${tr('itemName')}</label>${field('name', tr('itemName'), 'text', editIt?.name || '')}
        <div class="r">
          <div><label>${tr('category')}</label><select name="category">${CATEGORIES.map(([k, am, en]) => `<option value="${k}" ${(editIt?.category || 'chairs') === k ? 'selected' : ''}>${lang === 'en' ? en : am}</option>`).join('')}</select></div>
          <div><label>${tr('qty')}</label>${field('stock', '0', 'number', editIt ? editIt.stock : '', 'required min="0"')}</div>
        </div>
        <label>${tr('unitPrice')}</label>${field('price', '0', 'number', editIt ? editIt.price : '', 'required min="0" step="0.01"')}
        <label>${tr('notes')}</label><textarea name="notes" placeholder="${esc(tr('notes'))}">${esc(editIt?.notes || '')}</textarea>
        <label>${tr('photo')}</label><input type="file" id="itemPhoto" accept="image/*">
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
  if (!HAS_SB) return `<div class="card"><h2>${tr('teamTitle')}</h2><p class="badge gold">Local Mode</p></div>`;
  if (!profile) {
    return `
      <div class="card">
        <h2>${lang === 'en' ? 'Request Team Access' : 'የቡድን ፍቃድ ይጠይቁ'}</h2>
        <p class="muted">${lang === 'en' ? 'Join as a staff member. The Admin/Owner will assign your role (Worker, Driver, Store, Manager, or Admin) and approve your account.' : 'እንደ ሰራተኛ ይመዝገቡ፤ ባለቤቱ (Admin) ሚናዎን (ሰራተኛ፣ ሹፌር፣ ስቶር፣ ማናጀር፣ አድሚን) መርጦ ፍቃድ ይሰጥዎታል።'}</p>
        <button type="button" id="reqAccessBtn">${lang === 'en' ? 'Request Access (Approval)' : 'ፍቃድ ጠይቅ (ከAdmin)'}</button>
      </div>
      <div class="card">
        <h3>${tr('createBiz')}</h3>
        <p class="muted">${lang === 'en' ? 'Only for the business Owner setting up a new company.' : 'ለድርጅቱ ባለቤት (Owner) ብቻ — አዲስ ድርጅት ለመፍጠር።'}</p>
        <form id="bizF">
          <label>${tr('bizName')}</label>${field('bizName', 'Das Decor', 'text', '')}
          <button type="submit" class="s">${tr('createBiz')}</button>
        </form>
        <button type="button" class="d" style="margin-top:8px" id="logoutBtn">${tr('logout')}</button>
      </div>`;
  }
  if (profile.status !== 'approved') {
    return `
      <div class="card" style="text-align:center">
        <h2>${lang === 'en' ? 'Waiting for Approval' : 'የፍቃድ ማረጋገጫ በመጠበቅ ላይ'}</h2>
        <p class="badge gold">${esc(roleLabel(profile.role))} · ${lang === 'en' ? 'Pending' : 'በመጠባበቅ ላይ'}</p>
        <p class="muted" style="margin-top:8px">${lang === 'en' ? 'Your account is saved. Once the Owner/Admin selects your role and clicks Approve, refresh or tap Check Status.' : 'አካውንትዎ ተመዝግቧል። ባለቤቱ (Admin) ሚናዎን መርጦ «ፍቃድ ስጥ» ሲል ወደ አፑ ይገባሉ።'}</p>
        <div class="r" style="margin-top:10px">
          <button type="button" id="refreshStatusBtn">${lang === 'en' ? 'Check Status' : 'ሁኔታውን ፈትሽ'}</button>
          <button type="button" class="s" id="logoutBtn">${tr('logout')}</button>
        </div>
      </div>`;
  }
  const pendingList = teamProfiles.filter((p) => p.status === 'pending');
  const activeList = teamProfiles.filter((p) => p.status !== 'pending');
  const roleOptions = (cur) => ROLES.filter((r) => r[0] !== 'owner').map(([k, am, en]) => `<option value="${k}" ${cur === k ? 'selected' : ''}>${lang === 'en' ? en : am}</option>`).join('');
  const memberCard = (p) => `
    <div class="card" style="border-left:4px solid ${p.status === 'pending' ? 'var(--o)' : p.status === 'suspended' ? 'var(--w)' : 'var(--g)'}">
      <div class="r" style="justify-content:space-between;align-items:flex-start">
        <div>
          <strong>${esc(p.name || p.email || p.phone)}</strong>
          ${p.email ? `<div class="muted">${esc(p.email)}</div>` : ''}
        </div>
        <span class="badge ${p.status === 'pending' ? 'gold' : p.status === 'suspended' ? 'warn' : ''}">${esc(roleLabel(p.role))}</span>
      </div>
      ${p.id !== profile.id && canManageRoles() ? `
      <div class="r" style="margin-top:8px;gap:6px">
        <select data-role-select="${esc(p.id)}" style="margin:0;padding:8px">${roleOptions(p.role)}</select>
        ${p.status !== 'approved'
          ? `<button type="button" style="flex:0 0 auto;width:auto;padding:8px 12px;margin:0" data-approve="${esc(p.id)}">${lang === 'en' ? 'Approve' : 'ፍቃድ ስጥ'}</button>`
          : `<button type="button" class="s" style="flex:0 0 auto;width:auto;padding:8px 12px;margin:0" data-set-role="${esc(p.id)}">${lang === 'en' ? 'Save Role' : 'ሚና ቀይር'}</button>`}
        ${p.status !== 'suspended' && p.role !== 'owner'
          ? `<button type="button" class="d" style="flex:0 0 auto;width:auto;padding:8px 10px;margin:0" data-suspend="${esc(p.id)}">${tr('suspend')}</button>` : ''}
      </div>` : ''}
    </div>`;

  return `
    <div class="card">
      <h2>${tr('teamTitle')}</h2>
      <p><span class="badge">${esc(roleLabel(profile.role))}</span> ${esc(profile.name || profile.email)}</p>
      ${canManageRoles() && pendingList.length ? `<p class="info">🔔 ${lang === 'en' ? `${pendingList.length} member(s) waiting for approval` : `${pendingList.length} ሰው ፍቃድ እየጠበቀ ነው`}</p>` : ''}
      <button type="button" class="s" id="logoutBtn">${tr('logout')}</button>
    </div>
    ${canManageRoles() && pendingList.length ? `<h3>${lang === 'en' ? 'Pending Approval' : 'ፍቃድ የሚጠብቁ'} (${pendingList.length})</h3>${pendingList.map(memberCard).join('')}` : ''}
    ${canManageRoles() && activeList.length ? `<h3>${lang === 'en' ? 'Team Members' : 'የቡድን አባላት'} (${activeList.length})</h3>${activeList.map(memberCard).join('')}` : ''}`;
}

function renderMore() {
  const pendingCount = (db.pendingSync || []).length;
  return `
    <div class="card">
      <h2>1. ${lang === 'en' ? 'Account & Language' : 'አካውንት እና ቋንቋ'}</h2>
      ${profile ? `<p><span class="badge">${profile.role === 'owner' ? tr('ownerRole') : tr('workerRole')}</span> ${esc(profile.name || profile.email || '')}</p>` : `<p class="badge gold">Local Mode</p>`}
      <div class="r">
        <button type="button" class="s" data-lang-toggle>${lang === 'am' ? 'Switch to English' : 'ወደ አማርኛ ቀይር'}</button>
        <button type="button" class="s" data-sync-now>${lang === 'en' ? 'Sync Now' : 'አሁን አመሳስል'}${pendingCount ? ` (${pendingCount})` : ''}</button>
      </div>
      <button type="button" class="s" style="margin-top:6px" data-theme-toggle>${lang === 'en' ? 'Toggle Light / Dark Mode' : '🌙 / ☀️ ብሩህ እና ጨለማ ሞድ ቀይር'}</button>
      ${HAS_SB && auth?.access_token ? `<button type="button" class="d" style="margin-top:6px" id="logoutBtn">${tr('logout')}</button>` : ''}
    </div>

    ${isOwner() ? `
    <div class="card">
      <h2>2. ${lang === 'en' ? 'Team & Role Permissions' : 'ቡድን እና የፍቃድ አስተዳደር'}</h2>
      ${HAS_SB ? `
        <p class="muted" style="margin-top:0">${lang === 'en' ? 'Approve new staff directly in Team and assign their role (Worker, Driver, Store, Manager, or Admin) — no OTP code needed.' : 'አዲስ ሰራተኛ ሲመዘገብ «ቡድን» ውስጥ ሚናውን (ሰራተኛ፣ ሹፌር፣ ስቶር፣ ማናጀር፣ አድሚን) መርጠው ፍቃድ ይስጡት — OTP አያስፈልግም።'}</p>
        <button type="button" data-tab="team">${lang === 'en' ? 'Open Team & Approvals' : 'ቡድን እና ፍቃዶችን ክፈት'}</button>
      ` : `<p class="muted">${lang === 'en' ? 'Available when connected to Supabase.' : 'ከSupabase ጋር ሲገናኝ ይሰራል።'}</p>`}
    </div>` : ''}

    <div class="card">
      <h2>3. ${tr('zonesTitle')}</h2>
      ${db.zones.map((z) => `<div class="r" style="margin-bottom:4px"><span>${esc(z.name)} — <strong>${fmt(z.price)} ${tr('birr')}</strong></span><button type="button" class="d" style="flex:0 0 auto;width:auto;padding:6px 10px" data-del-zone="${esc(z.id)}">×</button></div>`).join('')}
      <form id="zoneF" class="r" style="margin-top:8px">${field('zname', tr('zoneName'), 'text', '')}${field('zprice', tr('zonePrice'), 'number', '', 'required min="0"')}<button type="submit" style="flex:0 0 auto;width:auto">${tr('addZone')}</button></form>
    </div>

    <div class="card">
      <h2>4. ${tr('backup')}</h2>
      <p class="muted">${lang === 'en' ? 'Items' : 'እቃዎች'}: <strong>${db.items.length}</strong> · ${lang === 'en' ? 'Events' : 'ዝግጅቶች'}: <strong>${db.events.length}</strong> · ${lang === 'en' ? 'Payments' : 'ክፍያዎች'}: <strong>${(db.payments || []).length}</strong></p>
      <button type="button" data-export>${tr('exportBtn')}</button>
      <label>${tr('importHint')}</label>
      <input type="file" id="imp" accept=".json">
    </div>

    <div class="card">
      <h2>5. ${lang === 'en' ? 'About Das Decor' : 'ስለ Das Decor አፕሊኬሽን'}</h2>
      <p class="muted" style="margin-top:0">${lang === 'en'
        ? 'Das Decor helps event decoration businesses manage bookings, Ethiopian & Gregorian calendars, inventory, shortages, rentals, payments, checklists, and floor-plan designs — both online and offline.'
        : 'Das Decor ለዝግጅት ማስዋቢያ ድርጅቶች ቀጠሮዎችን፣ የኢትዮጵያና Gregorian ቀን መቁጠሪያን፣ እቃዎችን፣ የእቃ እጥረት ማስጠንቀቂያን፣ ኪራይን፣ ክፍያዎችን (ቀብድና ቀሪ)፣ የመጫኛ ቼክሊስት እና ዲዛይንን በቀላሉ (ኦንላይን እና ኦፍላይን) ለማስተዳደር የተሰራ አፕ ነው።'}</p>
      <ul style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--m)">
        <li><strong>${lang === 'en' ? 'Owner:' : 'ባለቤት (Owner):'}</strong> ${lang === 'en' ? 'Full access to pricing, profit, payments, rentals, team codes, and settings.' : 'ዋጋ፣ ትርፍ፣ ቀብድ/ክፍያ፣ ኪራይ፣ የሰራተኛ ኮድ እና ቅንብሮችን ሙሉ በሙሉ ያስተዳድራል።'}</li>
        <li><strong>${lang === 'en' ? 'Worker:' : 'ሰራተኛ (Worker):'}</strong> ${lang === 'en' ? 'Sees confirmed events, checklist, and rented item names/quantities only — zero prices or profit.' : 'የተረጋገጡ ዝግጅቶችን፣ ቼክሊስት እና የተከራዩ እቃዎችን ስም/ብዛት ብቻ ያያል (ዋጋና ትርፍ በፍጹም አያይም)።'}</li>
      </ul>
    </div>`;
}

function render() {
  document.documentElement.lang = lang;
  $('#subTitle').textContent = tr('sub');
  $('#langBtn').textContent = lang === 'am' ? 'EN' : 'አማ';
  updateSyncBadge();
  if (HAS_SB && !auth?.access_token) { $('#n').innerHTML = ''; renderAuthScreen(); return; }
  if (HAS_SB && auth?.access_token && !profile) { $('#n').innerHTML = ''; $('#m').innerHTML = renderTeam(); return; }
  renderNav();
  const m = $('#m');
  if (activeChecklistEventId) m.innerHTML = renderChecklist(activeChecklistEventId);
  else if (activePaymentsEventId) m.innerHTML = renderPayments(activePaymentsEventId);
  else if (tab === 'events') m.innerHTML = renderEvents();
  else if (tab === 'cal') m.innerHTML = renderCalendar();
  else if (tab === 'items') m.innerHTML = renderItems();
  else if (tab === 'rent') m.innerHTML = renderRentals();
  else if (tab === 'design') { m.innerHTML = renderDesign(); drawFloorPlan(); }
  else if (tab === 'team') m.innerHTML = renderTeam();
  else m.innerHTML = renderMore();
}

function openEventForm(e = null) {
  const ev = e || { id: '', type: 'wedding', client: '', phone: '', channel: 'telegram', venue: '', address: '', date: calSelected || new Date().toISOString().slice(0, 10), start: '09:00', end: '17:00', transport: 0, labor: 0, discount: 0, qty: {} };
  $('#m').innerHTML = `
    <div class="card">
      <h2>${ev.id ? tr('edit') : tr('newEvent')}</h2>
      <form id="eventF" data-id="${esc(ev.id)}">
        <div class="r">
          <div><label>${tr('eventType')}</label><select name="type">${EVENT_TYPES.map(([k, am, en]) => `<option value="${k}" ${ev.type === k ? 'selected' : ''}>${lang === 'en' ? en : am}</option>`).join('')}</select></div>
          <div><label>${tr('channel')}</label><select name="channel">${CHANNELS.map(([k, am, en]) => `<option value="${k}" ${ev.channel === k ? 'selected' : ''}>${lang === 'en' ? en : am}</option>`).join('')}</select></div>
        </div>
        <label>${tr('client')}</label>${field('client', tr('client'), 'text', ev.client)}
        <label>${tr('phone')}</label>${field('phone', tr('phone'), 'tel', ev.phone, '')}
        <label>${tr('venue')}</label>${field('venue', tr('venue'), 'text', ev.venue)}
        <label>${tr('address')}</label>${field('address', tr('address'), 'text', ev.address, '')}
        <label>${tr('date')}</label>${field('date', tr('date'), 'date', ev.date, 'required data-price-input')}
        <div class="r">
          <div><label>${tr('start')}</label>${field('start', tr('start'), 'time', ev.start, 'required data-price-input')}</div>
          <div><label>${tr('end')}</label>${field('end', tr('end'), 'time', ev.end, 'required data-price-input')}</div>
        </div>
        <h3>${tr('selectItems')}</h3>
        ${db.items.length ? db.items.map((i) => `<div class="qty-row"><span>${esc(i.name)}<small>${lang === 'en' ? 'Price' : 'ዋጋ'}: ${fmt(i.price)} ${tr('birr')} · ${lang === 'en' ? 'In stock' : 'ያለን ብዛት'}: ${i.stock}</small></span><input name="q_${esc(i.id)}" type="number" min="0" value="${ev.qty?.[i.id] || ''}" placeholder="0" data-price-input></div>`).join('') : `<p class="muted">${tr('noItems')}</p>`}
        <h3>${tr('pricing')}</h3>
        <div class="zones">${db.zones.map((z) => `<button type="button" class="s" data-zone-price="${z.price}">${esc(z.name)}: ${fmt(z.price)}</button>`).join('')}</div>
        <div class="r">
          <div><label>${tr('transport')}</label>${field('transport', '0', 'number', ev.transport || '', 'min="0" data-price-input')}</div>
          <div><label>${tr('labor')}</label>${field('labor', '0', 'number', ev.labor || '', 'min="0" data-price-input')}</div>
        </div>
        <label>${tr('discount')}</label>${field('discount', '0', 'number', ev.discount || '', 'min="0" data-price-input')}
        <div class="total-box" id="pricePreview"></div>
        ${!ev.id ? `
        <div class="r">
          <div>
            <label>${lang === 'en' ? 'Payment status' : 'የክፍያ ሁኔታ'}</label>
            <select name="initPayType" data-price-input>
              <option value="none">${lang === 'en' ? 'Not paid' : 'አላስገቡም'}</option>
              <option value="deposit">${lang === 'en' ? 'Deposit (ቀብድ)' : 'ቀብድ'}</option>
              <option value="full">${lang === 'en' ? 'Full payment' : 'ሙሉ ክፍያ'}</option>
            </select>
          </div>
          <div>
            <label>${lang === 'en' ? 'Amount paid (birr)' : 'የገባው ብር'}</label>
            <input name="initPayAmount" type="number" min="0" placeholder="0" data-price-input>
          </div>
        </div>` : ''}
        <div id="liveWarn"></div>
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
  const f = $('#eventF'); const box = $('#pricePreview'); if (!f || !box) return;
  const fd = new FormData(f);
  const qty = {}; db.items.forEach((i) => { const q = num(fd.get('q_' + i.id)); if (q > 0) qty[i.id] = q; });
  const sub = calcItemsSubtotal(qty), trp = num(fd.get('transport')), lab = num(fd.get('labor')), dis = num(fd.get('discount'));
  const tot = Math.max(0, sub + trp + lab - dis);
  const pType = f.initPayType?.value || 'none';
  if (f.initPayAmount) {
    if (pType === 'none') f.initPayAmount.value = '';
    else if (pType === 'full') f.initPayAmount.value = String(tot);
  }
  const paidInit = f.initPayAmount ? (pType === 'none' ? 0 : Math.min(tot, Math.max(0, num(f.initPayAmount.value)))) : 0;
  const remInit = Math.max(0, tot - paidInit);
  const remLine = f.initPayType ? `<div style="margin-top:4px;font-weight:600">${lang === 'en' ? 'Paid' : 'የገባው'}: ${fmt(paidInit)} ${tr('birr')} · <span style="color:${remInit > 0 ? 'var(--w)' : 'var(--g)'}">${lang === 'en' ? 'Remaining' : 'ቀሪ ክፍያ'}: ${fmt(remInit)} ${tr('birr')}</span></div>` : '';
  box.innerHTML = `<div>${tr('itemsSubtotal')}: ${fmt(sub)} | ${tr('transport')}: +${fmt(trp)} | ${tr('labor')}: +${fmt(lab)} | ${tr('discount')}: -${fmt(dis)}</div><div class="big">${tr('total')}: ${fmt(tot)} ${tr('birr')}</div>${remLine}`;
  const tempEv = { id: f.dataset.id || '__tmp__', date: fd.get('date'), start: fd.get('start'), end: fd.get('end'), qty };
  const others = db.events.filter((x) => x.id !== f.dataset.id);
  $('#liveWarn').innerHTML = shortages(tempEv, [...others, tempEv]).map((s) => `<div class="w">⚠ ${esc(s)}</div>`).join('');
}

// Listeners
window.addEventListener('online', async () => { updateSyncBadge(); await flushSyncQueue(); await loadProfileAndData(); render(); });
window.addEventListener('offline', () => updateSyncBadge());

document.addEventListener('input', async (ev) => {
  const t = ev.target;
  if (t.matches('[data-price-input]')) updatePricePreview();
  else if (t.matches('[data-chk-num]')) {
    const k = chkKey(t.dataset.ev, t.dataset.it);
    db.checklist[k] = { ...(db.checklist[k] || { loaded: false, returned: false, damaged: 0, lost: 0, note: '', photo: '' }), [t.dataset.chkNum]: num(t.value) };
    queueSync('checklist_upsert', k, { event_id: t.dataset.ev, item_id: t.dataset.it, ...db.checklist[k] });
    await persist();
  } else if (t.matches('[data-chk-note]')) {
    const k = chkKey(t.dataset.ev, t.dataset.it);
    db.checklist[k] = { ...(db.checklist[k] || { loaded: false, returned: false, damaged: 0, lost: 0, note: '', photo: '' }), note: t.value };
    queueSync('checklist_upsert', k, { event_id: t.dataset.ev, item_id: t.dataset.it, ...db.checklist[k] });
    await persist();
  }
});

document.addEventListener('change', async (ev) => {
  const t = ev.target;
  if (t.matches('[data-chk-toggle]')) {
    const k = chkKey(t.dataset.ev, t.dataset.it);
    db.checklist[k] = { ...(db.checklist[k] || { loaded: false, returned: false, damaged: 0, lost: 0, note: '', photo: '' }), [t.dataset.chkToggle]: t.checked };
    queueSync('checklist_upsert', k, { event_id: t.dataset.ev, item_id: t.dataset.it, ...db.checklist[k] });
    await persist(); render(); flushSyncQueue();
  } else if (t.matches('[data-chk-photo]') && t.files?.[0]) {
    const photo = await compressPhoto(t.files[0]);
    const k = chkKey(t.dataset.ev, t.dataset.it);
    db.checklist[k] = { ...(db.checklist[k] || { loaded: false, returned: false, damaged: 0, lost: 0, note: '', photo: '' }), photo };
    queueSync('checklist_upsert', k, { event_id: t.dataset.ev, item_id: t.dataset.it, ...db.checklist[k] });
    await persist(); toast('✓'); render(); flushSyncQueue();
  } else if (t.matches('[data-rout-ret]')) {
    const r = db.rentalsOut.find((x) => x.id === t.dataset.routRet);
    if (r) { r.returned = t.checked; queueSync('rentout_upsert', r.id, r); await persist(); flushSyncQueue(); }
  } else if (t.id === 'itemPhoto' && t.files?.[0]) { pendingPhoto = await compressPhoto(t.files[0]); toast('✓'); }
  else if (t.id === 'roomPhotoInp' && t.files?.[0]) { designState.photo = await compressPhoto(t.files[0]); toast('✓'); render(); }
  else if (t.id === 'imp' && t.files?.[0]) {
    try {
      const parsed = JSON.parse(await t.files[0].text());
      if (!Array.isArray(parsed.items) || !Array.isArray(parsed.events)) throw new Error('bad');
      db = {
        items: parsed.items, events: parsed.events, checklist: parsed.checklist || {},
        payments: parsed.payments || [], rentalsIn: parsed.rentalsIn || [], rentalsOut: parsed.rentalsOut || [],
        timeLogs: parsed.timeLogs || [],
        zones: Array.isArray(parsed.zones) && parsed.zones.length ? parsed.zones : [...DEFAULT_ZONES],
        pendingSync: db.pendingSync || []
      };
      await persist(); toast(tr('restored')); tab = 'events'; render();
    } catch (_) { alert(tr('badFile')); }
  }
});

document.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const f = ev.target, d = Object.fromEntries(new FormData(f));

  if (f.id === 'authF') {
    try { const data = await sbFetch('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: d.email.trim(), password: d.password }) }); saveAuth(data); await loadProfileAndData(); render(); } catch (e) { alert(e.message); }
  } else if (f.id === 'bizF') {
    try {
      const biz = await sbFetch('/rest/v1/businesses', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ name: d.bizName.trim(), owner_id: auth.user.id }) });
      await sbFetch('/rest/v1/profiles', { method: 'POST', body: JSON.stringify({ id: auth.user.id, email: auth.user.email, name: auth.user.email, role: 'owner', status: 'approved', business_id: biz[0].id }) });
      tab = 'events'; await loadProfileAndData(); render();
    } catch (e) { alert(e.message); }
  } else if (f.id === 'zoneF') { db.zones.push({ id: uid(), name: d.zname.trim(), price: num(d.zprice) }); await persist(); render(); }
  else if (f.id === 'itemF') {
    const id = f.dataset.id || uid(), prev = getItem(id);
    const obj = { id, name: d.name.trim(), category: d.category || 'other', stock: num(d.stock), price: num(d.price), notes: (d.notes || '').trim(), photo: pendingPhoto || prev?.photo || '' };
    const idx = db.items.findIndex((i) => i.id === id);
    if (idx < 0) db.items.push(obj); else db.items[idx] = obj;
    pendingPhoto = ''; editingItemId = ''; queueSync('item_upsert', id, obj); await persist(); toast(tr('saved')); render(); flushSyncQueue();
  } else if (f.id === 'eventF') {
    const id = f.dataset.id || uid(), qty = {};
    db.items.forEach((i) => { const q = num(d['q_' + i.id]); if (q > 0) qty[i.id] = q; });
    const prevEv = db.events.find((x) => x.id === id);
    const obj = { id, type: d.type || 'wedding', client: d.client.trim(), phone: (d.phone || '').trim(), phone2: (d.phone2 || '').trim(), confirmed: d.confirmed === 'on', channel: d.channel || 'telegram', venue: d.venue.trim(), address: (d.address || '').trim(), date: d.date, start: d.start, end: d.end, transport: num(d.transport), labor: num(d.labor), discount: num(d.discount), qty, design_png: d.design_png !== undefined ? d.design_png : (prevEv?.design_png || '') };
    const idx = db.events.findIndex((e) => e.id === id);
    if (idx < 0) db.events.push(obj); else db.events[idx] = obj;
    queueSync('event_upsert', id, obj);
    if (!prevEv && d.initPayType && d.initPayType !== 'none') {
      const evTot = calcTotal(obj);
      const amt = d.initPayType === 'full' ? evTot : num(d.initPayAmount);
      if (amt > 0) {
        const pid = uid();
        const payObj = { id: pid, event_id: id, amount: amt, paid_date: d.date || new Date().toISOString().slice(0, 10), note: d.initPayType === 'full' ? (lang === 'en' ? 'Full payment' : 'ሙሉ ክፍያ') : (lang === 'en' ? 'Deposit' : 'ቀብድ') };
        db.payments.push(payObj);
        queueSync('payment_upsert', pid, payObj);
      }
    }
    await persist(); toast(tr('saved')); tab = 'events'; render(); flushSyncQueue();
  } else if (f.id === 'payF') {
    const id = f.dataset.id || uid();
    const obj = { id, event_id: f.dataset.ev, amount: num(d.amount), paid_date: d.paid_date, note: (d.note || '').trim() };
    const idx = db.payments.findIndex((p) => p.id === id);
    if (idx < 0) db.payments.push(obj); else db.payments[idx] = obj;
    editingPayId = '';
    queueSync('payment_upsert', id, obj); await persist(); toast(tr('saved')); render(); flushSyncQueue();
  } else if (f.id === 'rentInF') {
    const id = f.dataset.id || uid();
    const obj = { id, event_id: d.event_id, item_name: d.item_name.trim(), quantity: num(d.quantity), supplier_name: (d.supplier_name || '').trim(), supplier_phone: (d.supplier_phone || '').trim(), cost: num(d.cost) };
    const idx = db.rentalsIn.findIndex((r) => r.id === id);
    if (idx < 0) db.rentalsIn.push(obj); else db.rentalsIn[idx] = obj;
    editingRentInId = '';
    queueSync('rentin_upsert', id, obj); await persist(); toast(tr('saved')); render(); flushSyncQueue();
  } else if (f.id === 'rentOutF') {
    const id = f.dataset.id || uid();
    const prev = db.rentalsOut.find((r) => r.id === id);
    const obj = { id, item_id: d.item_id, quantity: num(d.quantity), renter_name: d.renter_name.trim(), renter_phone: (d.renter_phone || '').trim(), price: num(d.price), start_date: d.start_date, end_date: d.end_date, returned: prev ? Boolean(prev.returned) : false };
    const idx = db.rentalsOut.findIndex((r) => r.id === id);
    if (idx < 0) db.rentalsOut.push(obj); else db.rentalsOut[idx] = obj;
    editingRentOutId = '';
    queueSync('rentout_upsert', id, obj); await persist(); toast(tr('saved')); render(); flushSyncQueue();
  } else if (f.id === 'designF') {
    designState.L = num(d.L) || 12; designState.W = num(d.W) || 8; designState.H = num(d.H) || 3.5;
    designState.style = d.style || 'wedding';
    designState.plan = computeRoomLayout(designState.L, designState.W, designState.H, designState.style);
    if (!designState.targetEventId && db.events[0]) designState.targetEventId = db.events[0].id;
    render();
  } else if (f.id === 'timeF') {
    const obj = { id: uid(), event_id: f.dataset.ev, event_type: f.dataset.type, actual_minutes: num(d.actual_minutes) };
    db.timeLogs.push(obj); queueSync('timelog_insert', obj.id, obj); await persist(); toast(tr('saved')); render(); flushSyncQueue();
  }
});

document.addEventListener('click', async (ev) => {
  const b = ev.target.closest('button'); if (!b) return;
  const d = b.dataset;

  if (b.id === 'langBtn' || 'langToggle' in d) { lang = lang === 'am' ? 'en' : 'am'; localStorage.setItem(LANG_KEY, lang); render(); }
  else if ('syncNow' in d) { if (!navigator.onLine) return toast(tr('offline')); await flushSyncQueue(); try { await loadProfileAndData(); toast(tr('syncNow')); } catch (e) { console.warn(e); } render(); }
  else if (b.id === 'syncBtn') {
    if (!navigator.onLine) return toast(tr('offline'));
    await flushSyncQueue(); try { await loadProfileAndData(); toast(tr('syncNow')); } catch (e) { console.warn(e); } render();
  } else if (b.id === 'signupBtn') {
    const fd = Object.fromEntries(new FormData($('#authF')));
    try { await sbFetch('/auth/v1/signup', { method: 'POST', body: JSON.stringify({ email: fd.email.trim(), password: fd.password, data: { name: fd.name || '' } }) }); toast('Account created!'); } catch (e) { alert(e.message); }
  } else if (b.id === 'logoutBtn') { saveAuth(null); profile = null; render(); }
 else if (d.approve) { try { const sel = document.querySelector(`[data-role-select="${d.approve}"]`); const role = sel?.value || 'worker'; await sbFetch(`/rest/v1/profiles?id=eq.${d.approve}`, { method: 'PATCH', body: JSON.stringify({ status: 'approved', role }) }); toast(lang === 'en' ? 'Approved!' : 'ፍቃድ ተሰጥቷል!'); await loadProfileAndData(); render(); } catch (e) { alert(e.message); } }
  else if (d.setRole) { try { const sel = document.querySelector(`[data-role-select="${d.setRole}"]`); const role = sel?.value || 'worker'; await sbFetch(`/rest/v1/profiles?id=eq.${d.setRole}`, { method: 'PATCH', body: JSON.stringify({ role, status: 'approved' }) }); toast(lang === 'en' ? 'Role updated!' : 'ሚና ተቀይሯል!'); await loadProfileAndData(); render(); } catch (e) { alert(e.message); } }
  else if (ev.target.closest('#reqAccessBtn')) { try { await sbFetch('/rest/v1/rpc/request_team_access', { method: 'POST', body: JSON.stringify({ p_name: auth?.user?.user_metadata?.name || auth?.user?.email || '' }) }); await loadProfileAndData(); render(); } catch (e) { alert(e.message); } }
  else if (ev.target.closest('#refreshStatusBtn')) { try { await loadProfileAndData(); render(); toast(profile?.status === 'approved' ? (lang === 'en' ? 'Approved!' : 'ፍቃድ ተሰጥቶዎታል!') : (lang === 'en' ? 'Still pending' : 'ገና በመጠባበቅ ላይ ነው')); } catch (e) { alert(e.message); } }
  else if (d.suspend) { try { await sbFetch(`/rest/v1/profiles?id=eq.${d.suspend}`, { method: 'PATCH', body: JSON.stringify({ status: 'suspended' }) }); await loadProfileAndData(); render(); } catch (e) { alert(e.message); } }
  else if (d.tab) { tab = d.tab; activeChecklistEventId = ''; activePaymentsEventId = ''; editingItemId = ''; editingPayId = ''; editingRentInId = ''; editingRentOutId = ''; pendingPhoto = ''; render(); }
  else if (d.rentMode) { rentMode = d.rentMode; editingRentInId = ''; editingRentOutId = ''; render(); }
  else if (d.calMode) { calMode = d.calMode; localStorage.setItem('dasdecor_calmode', calMode); const [ey, em] = _isoToEthParts(calSelected); ethCalY = ey; ethCalM = em; render(); }
  else if (d.calPrev !== undefined) {
    if (calMode === 'eth') { ethCalM--; if (ethCalM < 1) { ethCalM = 13; ethCalY--; } }
    else { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } }
    render();
  }
  else if (d.calNext !== undefined) {
    if (calMode === 'eth') { ethCalM++; if (ethCalM > 13) { ethCalM = 1; ethCalY++; } }
    else { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } }
    render();
  }
  else if (d.calToday !== undefined) { const now = new Date(); calYear = now.getFullYear(); calMonth = now.getMonth(); calSelected = now.toISOString().slice(0, 10); [ethCalY, ethCalM] = _isoToEthParts(calSelected); render(); }
  else if (d.calDay) { calSelected = d.calDay; render(); }
  else if (d.chk) { activeChecklistEventId = d.chk; activePaymentsEventId = ''; render(); }
  else if ('chkBack' in d) { activeChecklistEventId = ''; render(); }
  else if (d.pay) { activePaymentsEventId = d.pay; activeChecklistEventId = ''; render(); }
  else if ('payBack' in d) { activePaymentsEventId = ''; editingPayId = ''; render(); }
  else if (d.editPay) { editingPayId = d.editPay; render(); scrollTo(0, 0); }
  else if ('cancelPay' in d) { editingPayId = ''; render(); }
  else if (d.editRin) { editingRentInId = d.editRin; render(); scrollTo(0, 0); }
  else if ('cancelRin' in d) { editingRentInId = ''; render(); }
  else if (d.editRout) { editingRentOutId = d.editRout; render(); scrollTo(0, 0); }
  else if ('cancelRout' in d) { editingRentOutId = ''; render(); }
  else if (d.delPay) { if (confirm(tr('confirmDel'))) { if (editingPayId === d.delPay) editingPayId = ''; db.payments = db.payments.filter((p) => p.id !== d.delPay); queueSync('payment_delete', d.delPay, null); await persist(); render(); flushSyncQueue(); } }
  else if (d.delRin) { if (confirm(tr('confirmDel'))) { if (editingRentInId === d.delRin) editingRentInId = ''; db.rentalsIn = db.rentalsIn.filter((r) => r.id !== d.delRin); queueSync('rentin_delete', d.delRin, null); await persist(); render(); flushSyncQueue(); } }
  else if (d.delRout) { if (confirm(tr('confirmDel'))) { if (editingRentOutId === d.delRout) editingRentOutId = ''; db.rentalsOut = db.rentalsOut.filter((r) => r.id !== d.delRout); queueSync('rentout_delete', d.delRout, null); await persist(); render(); flushSyncQueue(); } }
  else if ('new' in d) openEventForm();
  else if (d.open) openEventForm(db.events.find((e) => e.id === d.open));
  else if ('cancelEv' in d) render();
  else if (d.delEv) { if (confirm(tr('confirmDel'))) { db.events = db.events.filter((e) => e.id !== d.delEv); queueSync('event_delete', d.delEv, null); await persist(); render(); flushSyncQueue(); } }
  else if (d.editItem) { editingItemId = d.editItem; pendingPhoto = ''; render(); scrollTo(0, 0); }
  else if ('cancelItem' in d) { editingItemId = ''; pendingPhoto = ''; render(); }
  else if (d.delItem) { if (confirm(tr('confirmDel'))) { db.items = db.items.filter((i) => i.id !== d.delItem); db.events.forEach((e) => { if (e.qty) delete e.qty[d.delItem]; }); queueSync('item_delete', d.delItem, null); editingItemId = ''; await persist(); render(); flushSyncQueue(); } }
  else if (d.zonePrice !== undefined) { const inp = $('#eventF input[name="transport"]'); if (inp) { inp.value = d.zonePrice; updatePricePreview(); } }
  else if (d.delZone) { db.zones = db.zones.filter((z) => z.id !== d.delZone); await persist(); render(); }
  else if (d.crew) { const e = db.events.find((x) => x.id === d.crew); if (e) shareText(crewText(e)); }
  else if (d.quoteImg) { const e = db.events.find((x) => x.id === d.quoteImg); if (e) shareQuoteImage(e); }
  else if (b.id === 'applyDesignBtn' && designState.plan) {
    const evId = $('#applyEventSel')?.value;
    const evObj = db.events.find((x) => x.id === evId);
    if (evObj) {
      evObj.qty = { ...(evObj.qty || {}) };
      Object.entries(designState.plan.qtyMap).forEach(([id, q]) => { evObj.qty[id] = q; });
      queueSync('event_upsert', evObj.id, evObj);
      await persist(); toast(tr('saved')); flushSyncQueue(); tab = 'events'; render();
    }
  } else if (b.id === 'shareDesignBtn') {
    const c = $('#designCanvas');
    if (c) c.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], 'das-decor-room-plan.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Das Decor Room Plan' }); return; } catch (_) {}
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); toast(tr('saved'));
    }, 'image/png');
  }
  else if ('export' in d) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }));
    a.download = 'das-decor-backup.json';
    a.click();
  }
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

(async () => {
  const saved = await idbGet(STORE_KEY) || await idbGet('dasdecor_v4') || await idbGet('dasdecor_v3');
  if (saved && Array.isArray(saved.items) && Array.isArray(saved.events)) {
    db = {
      items: saved.items, events: saved.events, checklist: saved.checklist || {},
      payments: saved.payments || [], rentalsIn: saved.rentalsIn || [], rentalsOut: saved.rentalsOut || [],
      timeLogs: saved.timeLogs || [],
      zones: Array.isArray(saved.zones) && saved.zones.length ? saved.zones : [...DEFAULT_ZONES],
      pendingSync: Array.isArray(saved.pendingSync) ? saved.pendingSync : []
    };
  }
  render();
  if (HAS_SB && auth?.access_token && navigator.onLine) {
    try { await loadProfileAndData(); render(); } catch (e) { console.warn(e); }
  }
})();


function applyTheme(t) {
  const mode = t === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', mode);
  try { localStorage.setItem('das_theme', mode); } catch (_) {}
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = mode === 'dark' ? '☀️' : '🌙';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', mode === 'dark' ? '#0c1510' : '#0f4428');
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}
document.addEventListener('click', (ev) => {
  if (ev.target.closest('#themeBtn') || ev.target.closest('[data-theme-toggle]')) toggleTheme();
});
applyTheme(localStorage.getItem('das_theme') || 'light');
