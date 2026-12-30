// Extensions: second phone, confirmation, item photos, Ethiopian date picker, worker codes
const ETH_MONTHS = ['መስከረም','ጥቅምት','ኅዳር','ታኅሣሥ','ጥር','የካቲት','መጋቢት','ሚያዝያ','ግንቦት','ሰኔ','ሐምሌ','ነሐሴ','ጳጉሜን'];
const EPOCH = 1723856, UNIX = 2440588;
const ethToIso = (y, m, d) => new Date((EPOCH + 365 * y + Math.floor(y / 4) + 30 * m + d - 31 - UNIX) * 864e5).toISOString().slice(0, 10);
function isoToEth(iso) {
  const j = Math.floor(Date.parse(iso) / 864e5) + UNIX, r = (j - EPOCH) % 1461, n = (r % 365) + 365 * Math.floor(r / 1460);
  return [4 * Math.floor((j - EPOCH) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460), Math.floor(n / 30) + 1, (n % 30) + 1];
}
function addEthPicker(input) {
  if (!input) return;
  const [y, m, d] = isoToEth(input.value || new Date().toISOString().slice(0, 10));
  const opts = (list, sel) => list.map(([v, t]) => `<option value="${v}" ${v === sel ? 'selected' : ''}>${t}</option>`).join('');
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, a + i]);
  input.insertAdjacentHTML('afterend', `<div class="r eth"><select>${opts(range(1, 30), d)}</select><select>${opts(ETH_MONTHS.map((t, i) => [i + 1, t]), m)}</select><select>${opts(range(y - 1, y + 3), y)}</select></div>`);
  const box = input.nextElementSibling, [sd, sm, sy] = box.children;
  box.onchange = (ev) => {
    ev.stopPropagation();
    const last = +sm.value === 13 ? (+sy.value % 4 === 3 ? 6 : 5) : 30;
    if (+sd.value > last) sd.value = last;
    input.value = ethToIso(+sy.value, +sm.value, +sd.value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  input.addEventListener('change', () => { const [a, b, c] = isoToEth(input.value); sy.value = a; sm.value = b; sd.value = c; });
}

const baseForm = openEventForm;
openEventForm = function (e = null) {
  baseForm(e);
  const f = $('#eventF');
  f.phone.insertAdjacentHTML('afterend', `<label>ተጨማሪ ስልክ (አማራጭ)</label><input name="phone2" type="tel" value="${esc(e?.phone2)}">`);
  addEthPicker(f.date);
  db.items.forEach((i) => { if (i.photo) f['q_' + i.id]?.parentElement.insertAdjacentHTML('afterbegin', `<img class="thumb" src="${esc(i.photo)}" alt="">`); });
  f.querySelector('[type=submit]').insertAdjacentHTML('beforebegin', `<label class="chk-toggle"><input type="checkbox" name="confirmed" ${e?.confirmed ? 'checked' : ''}> ተስማምተናል (ለሰራተኞች ይታይ)</label>`);
};

const baseCard = eventCardHTML;
eventCardHTML = function (e) {
  const rented = db.rented ? db.rented.filter((r) => r.event_id === e.id) : [];
  const extra = (e.phone2 && isOwner() ? `<div class="muted">${esc(e.phone2)}</div>` : '') +
    (rented.length ? `<div class="muted">የተከራዩ፦ ${rented.map((r) => `${esc(r.item_name)} × ${r.quantity}`).join('፣ ')}</div>` : '') +
    (isOwner() && !e.confirmed ? '<div class="info">ገና ያልተረጋገጠ</div>' : '');
  return baseCard(e).replace(/<\/div>\s*$/, extra + '</div>');
};

const baseRender = render;
render = function () {
  baseRender();
  const m = $('#m');
  if (HAS_SB && auth?.access_token && (!profile || profile.status !== 'approved')) {
    m.insertAdjacentHTML('beforeend', '<div class="card"><label>ባለቤቱ የሰጠህ ባለ 6 አሃዝ ኮድ</label><input id="wcode" inputmode="numeric" maxlength="6"><button type="button" id="redeemBtn">ግባ</button></div>');
  } else if (HAS_SB && tab === ownerSettingsTab() && isOwner()) {
    m.insertAdjacentHTML('afterbegin', '<div class="card"><button type="button" id="codeBtn">ለሰራተኛ ኮድ አውጣ</button><h2 id="codeOut"></h2></div>');
  }
  m.querySelectorAll('[data-cal-day]').forEach((b) => b.insertAdjacentHTML('beforeend', `<small>${isoToEth(b.dataset.calDay)[2]}</small>`));
};
function ownerSettingsTab() { return [...document.querySelectorAll('#n [data-tab]')].pop()?.dataset.tab; }

async function loadRented() {
  if (!HAS_SB || !navigator.onLine || !profile || isOwner() || profile.status !== 'approved') return;
  try { db.rented = await sbFetch('/rest/v1/rpc/worker_rentals', { method: 'POST', body: '{}' }); await persist(); render(); } catch (err) { console.warn(err); }
}
setTimeout(loadRented, 2500);
window.addEventListener('online', () => setTimeout(loadRented, 2500));

document.addEventListener('click', async (ev) => {
  const id = ev.target.closest('button')?.id;
  try {
    if (id === 'codeBtn') {
      const code = await sbFetch('/rest/v1/rpc/create_worker_code', { method: 'POST', body: '{}' });
      $('#codeOut').textContent = `${code} (ለ5 ደቂቃ፣ አንድ ጊዜ ብቻ)`;
    } else if (id === 'redeemBtn') {
      const ok = await sbFetch('/rest/v1/rpc/redeem_worker_code', { method: 'POST', body: JSON.stringify({ p_code: $('#wcode').value.trim() }) });
      if (!ok) return toast('ኮዱ ትክክል አይደለም ወይም ጊዜው አልፏል');
      await loadProfileAndData(); render(); loadRented();
    }
  } catch (err) { alert(err.message); }
});

// Design -> new event form, pre-filled (capture phase so the old handler does not run)
document.addEventListener('click', (ev) => {
  if (ev.target.id !== 'applyDesignBtn' || !designState.plan) return;
  ev.stopImmediatePropagation();
  tab = 'events'; render();
  openEventForm();
  Object.entries(designState.plan.qtyMap).forEach(([id, q]) => { const inp = $('#eventF')['q_' + id]; if (inp) inp.value = q; });
  updatePricePreview();
}, true);
render();
