// Extensions: second phone, confirmation, item photos, Ethiopian date picker, worker codes
const ETH_MONTHS_EXT = ['መስከረም','ጥቅምት','ኅዳር','ታኅሣሥ','ጥር','የካቲት','መጋቢት','ሚያዝያ','ግንቦት','ሰኔ','ሐምሌ','ነሐሴ','ጳጉሜን'];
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
  input.insertAdjacentHTML('afterend', `<div class="r eth"><select>${opts(range(1, 30), d)}</select><select>${opts(ETH_MONTHS_EXT.map((t, i) => [i + 1, t]), m)}</select><select>${opts(range(y - 1, y + 3), y)}</select></div>`);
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
  const dp = e?.design_png || '';
  f.insertAdjacentHTML('beforeend', `<input type="hidden" name="design_png" value="${esc(dp)}">`);
  if (dp) {
    f.querySelector('[type=submit]').insertAdjacentHTML('beforebegin', `<div id="evDesignBox" class="card" style="padding:8px"><div class="muted">የተያያዘ ዲዛይን (Floor Plan)</div><img class="room-preview" src="${dp}" alt="design"><button type="button" class="d" style="margin-top:4px" id="rmDesignBtn">ዲዛይኑን አንሳ</button></div>`);
  }
  f.querySelector('[type=submit]').insertAdjacentHTML('beforebegin', `<label class="chk-toggle"><input type="checkbox" name="confirmed" ${e?.confirmed ? 'checked' : ''}> ተስማምተናል (ለሰራተኞች ይታይ)</label>`);
};

const baseCard = eventCardHTML;
eventCardHTML = function (e) {
  const rented = db.rented ? db.rented.filter((r) => r.event_id === e.id) : [];
  const extra = (e.phone2 && isOwner() ? `<div class="phone-row"><span>${esc(e.phone2)} <small class="muted">· ${lang === 'en' ? '2nd phone' : 'ሁለተኛ ስልክ'}</small></span><span class="phone-actions"><a class="phone-btn" href="tel:${esc(e.phone2.replace(/\s+/g, ''))}">📞 ${lang === 'en' ? 'Call' : 'ደውል'}</a><a class="phone-btn sms" href="sms:${esc(e.phone2.replace(/\s+/g, ''))}">💬 SMS</a></span></div>` : '') +
    (rented.length ? `<div class="muted">የተከራዩ፦ ${rented.map((r) => `${esc(r.item_name)} × ${r.quantity}`).join('፣ ')}</div>` : '') +
    (isOwner() && !e.confirmed ? '<div class="info">ገና ያልተረጋገጠ</div>' : '') +
    (e.design_png ? `<div style="margin-top:6px"><img class="dmg-thumb" src="${e.design_png}" alt="design"><div><button type="button" class="s" style="width:auto;padding:5px 9px;font-size:12px" data-share-ev-design="${esc(e.id)}">ዲዛይን አጋራ (PNG)</button></div></div>` : '');
  return baseCard(e).replace(/<\/article>\s*$/, extra + '</article>');
};

const baseRender = render;
render = function () {
  baseRender();
  const m = $('#m');
  if (HAS_SB && auth?.access_token && (!profile || profile.status !== 'approved')) {
    m.insertAdjacentHTML('beforeend', '<div class="card"><label>ባለቤቱ የሰጠህ ባለ 6 አሃዝ ኮድ</label><input id="wcode" inputmode="numeric" maxlength="6"><button type="button" id="redeemBtn">ግባ</button></div>');

  }
};
function ownerSettingsTab() { return [...document.querySelectorAll('#n [data-tab]')].pop()?.dataset.tab; }

let _rentedLoading = false;
async function loadRented() {
  if (_rentedLoading || !HAS_SB || !navigator.onLine || !profile || isOwner() || profile.status !== 'approved') return;
  _rentedLoading = true;
  try { db.rented = await sbFetch('/rest/v1/rpc/worker_rentals', { method: 'POST', body: '{}' }); await persist(); render(); } catch (err) { console.warn(err); } finally { _rentedLoading = false; }
}
window.addEventListener('online', () => { if (profile && !isOwner()) loadRented(); });

document.addEventListener('click', async (ev) => {
  const id = ev.target.closest('button')?.id;
  try {
    const btn = ev.target.closest('button');
    if (btn?.id === 'rmDesignBtn') {
      const inp = $('#eventF input[name="design_png"]'); if (inp) inp.value = '';
      $('#evDesignBox')?.remove();
      return;
    } else if (btn?.dataset?.shareEvDesign) {
      const e = db.events.find((x) => x.id === btn.dataset.shareEvDesign);
      if (e?.design_png) {
        const res = await fetch(e.design_png);
        const blob = await res.blob();
        const file = new File([blob], `das-decor-design-${e.date || 'event'}.png`, { type: blob.type || 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file], title: 'Das Decor Design' }); return; } catch (_) {}
        }
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
      }
      return;
    }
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
  let designPng = '';
  try { const c = $('#designCanvas'); if (c) designPng = c.toDataURL('image/png'); } catch (_) {}
  tab = 'events'; render();
  openEventForm(designPng ? { id: '', type: 'wedding', client: '', phone: '', phone2: '', channel: 'telegram', venue: '', address: '', date: calSelected || new Date().toISOString().slice(0, 10), start: '09:00', end: '17:00', transport: 0, labor: 0, discount: 0, confirmed: false, qty: {}, design_png: designPng } : null);
  Object.entries(designState.plan.qtyMap).forEach(([id, q]) => { const inp = $('#eventF')['q_' + id]; if (inp) inp.value = q; });
  updatePricePreview();
}, true);
render();
