(function () {
  if (window.__bolsoApp_mover_main) return;
  window.__bolsoApp_mover_main = true;
// ---- addstock-main.js
// Shipnity's own "+ เติมสต็อก" dialog (component AddStock) always starts on warehouse "bolso",
// so BFF stock ended up in the wrong warehouse. For a BFF product this switches it to
// "BOLSO OFFICIAL" as soon as the dialog opens (before anything is typed).
// Runs in the page's MAIN world because it needs the Vue component (element.__vue__).
(function () {
  if (window.top !== window) return;
  const OFFICIAL = 'BOLSO OFFICIAL';
  const BOLSO = 'bolso';
  const handled = []; // [{ vm, itemId }] AddStock components whose warehouse check succeeded for their current opening
  const failed = []; // [{ vm, itemId }] AddStock components whose lookup failed after retries (awaiting manual retry or close)
  const activeRuns = []; // [{ vm, itemId, token, timer }] in-flight lookups or scheduled automatic retries
  let runSeq = 0;

  const idOf = (vm) => (vm && (vm.itemId || vm.$parent?.product?.id)) || null;
  const hasState = (list, vm, id) => list.some((x) => x.vm === vm && (id === undefined || x.itemId === id));
  const setState = (list, vm, itemId) => {
    const cur = list.find((x) => x.vm === vm);
    if (cur) cur.itemId = itemId;
    else list.push({ vm, itemId });
  };
  const delState = (list, vm) => {
    for (let i = list.length - 1; i >= 0; i--) if (list[i].vm === vm) list.splice(i, 1);
  };
  const pruneState = (list) => {
    for (let i = list.length - 1; i >= 0; i--) {
      if (!list[i].vm.dialog || idOf(list[i].vm) !== list[i].itemId) list.splice(i, 1);
    }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  }
  function findRun(vm) {
    return activeRuns.find((r) => r.vm === vm) || null;
  }
  function clearRun(vm) {
    for (let i = activeRuns.length - 1; i >= 0; i--) {
      if (activeRuns[i].vm === vm) {
        if (activeRuns[i].timer != null && typeof clearTimeout === 'function') clearTimeout(activeRuns[i].timer);
        activeRuns.splice(i, 1);
      }
    }
  }

  function addStockVm(dialog) {
    let el = dialog;
    let vm = null;
    while (el && !vm) { vm = el.__vue__; el = el.parentElement; }
    while (vm && !(vm.$data && 'stockId' in vm.$data && 'srcSubproducts' in vm.$data)) vm = vm.$parent;
    return vm;
  }

  let csrf = null;
  async function getCsrf() {
    if (!csrf) {
      const r = await fetch('/get_csrf_token', { credentials: 'include' });
      if (!r.ok) throw new Error('CSRF HTTP ' + r.status);
      const j = await r.json();
      if (!j || !j.token) throw new Error('CSRF token missing');
      csrf = j.token;
    }
    return csrf;
  }
  async function gql(query, variables, retried) {
    const token = await getCsrf();
    const res = await fetch('/api/graphql', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token },
      body: JSON.stringify({ query, variables }),
    });
    if ((res.status === 401 || res.status === 403 || res.status === 422) && !retried) {
      csrf = null;
      return gql(query, variables, true);
    }
    if (!res.ok) throw new Error('Shipnity HTTP ' + res.status);
    const json = await res.json();
    if (json.errors && json.errors.length) throw new Error(json.errors[0].message);
    return json.data;
  }

  function note(dialog, html) {
    let el = dialog.querySelector('.bm-stocknote');
    if (!el) {
      el = document.createElement('div');
      el.className = 'bm-stocknote';
      const title = dialog.querySelector('.v-card__title') || dialog.querySelector('.v-card') || dialog;
      title.insertAdjacentElement(title.classList.contains('v-card__title') ? 'afterend' : 'afterbegin', el);
    }
    el.innerHTML = html;
    return el;
  }
  // bm-checked on the note = ยืนยัน will not be stopped by the warehouse guard. The photo-intake bot waits for it.
  function markChecked(dialog, ok) {
    const el = dialog.querySelector('.bm-stocknote');
    if (el) el.className = 'bm-stocknote' + (ok ? ' bm-checked' : '');
  }

  async function handle(vm, dialog, itemId, state) {
    const data = await gql('query($ids:[ID!]){productList(ids:$ids){nodes{code subproducts{productStocks{stockId stock{name}}}}}}', { ids: itemId });
    if (!vm.dialog || idOf(vm) !== itemId) return;
    const p = data && data.productList && data.productList.nodes && data.productList.nodes[0];
    if (!p) throw new Error('ไม่พบข้อมูลสินค้า');
    const m = String(p.code || '').toUpperCase().match(/^(BFF|BL)\d/);
    if (!m) return;
    const isBff = m[1] === 'BFF';
    const stocks = (p.subproducts[0] && p.subproducts[0].productStocks) || [];
    const id = (name) => (stocks.find((s) => s.stock && s.stock.name.trim().toLowerCase() === name.toLowerCase()) || {}).stockId;
    // BFF -> BOLSO OFFICIAL, BL -> bolso (owner's rule for both).
    const want = id(isBff ? OFFICIAL : BOLSO);
    const other = id(isBff ? BOLSO : OFFICIAL);
    if (!want) throw new Error('ไม่พบคลัง ' + (isBff ? OFFICIAL : BOLSO) + ' ในสินค้า');
    if (!vm.dialog) return;
    // Only switch from the other BL/BFF warehouse (or none); a different warehouse the user picked is left alone.
    if (String(vm.stockId) !== String(want)) {
      if (vm.stockId && String(vm.stockId) !== String(other)) return;
      vm.stockId = String(want);
    }
    const wantName = isBff ? OFFICIAL : BOLSO;
    if (state) { state.switched = true; state.code = p.code; state.wantName = wantName; }
    note(dialog, '✓ ' + esc(p.code) + ' → เลือกคลัง <b>' + esc(wantName) + '</b> ให้แล้ว (Bolso Stock Mover)');
    // A product not yet added to the warehouse (e.g. a new BFF) isn't listed there by Shipnity.
    // Asked directly (the same query the dialog runs): reading the dialog's own list raced with its reload.
    const inStock = async () => (await gql('query($ids:[ID!],$s:ID){productList(ids:$ids,stockId:$s){nodes{id}}}', { ids: itemId, s: String(want) })).productList.nodes.length > 0;
    if (vm.dialog && idOf(vm) === itemId && String(vm.stockId) === String(want) && !(await inStock())) {
      if (!vm.dialog || idOf(vm) !== itemId) return;
      const el = note(dialog, '⚠ ' + esc(p.code) + ' ยังไม่อยู่ในคลัง <b>' + esc(wantName) + '</b> — Shipnity เลยไม่ขึ้นรายการให้เติม '
        + '<button type="button" class="bm-stocknote-go">＋ เพิ่มเข้าคลัง ' + esc(wantName) + '</button>');
      const btn = el && el.querySelector('.bm-stocknote-go');
      if (btn) btn.addEventListener('click', async () => {
        btn.disabled = true;
        btn.textContent = 'กำลังเพิ่ม…';
        try {
          // Same mutation as Settings > คลังสินค้า > เพิ่มสินค้าในคลัง.
          const d = await gql('mutation($input:CreateStockProductInput!){createStockProduct(input:$input){stockProduct{id} errors}}', { input: { productId: itemId, stockId: String(want) } });
          const errs = d.createStockProduct.errors;
          if (errs && (Array.isArray(errs) ? errs.length : Object.keys(errs).length)) throw new Error(JSON.stringify(errs));
          if (!(await inStock())) throw new Error('ยังไม่เข้า');
          if (!vm.dialog || idOf(vm) !== itemId) return;
          // Reload the dialog's variant list for this warehouse.
          const q = vm.$apollo && vm.$apollo.queries && vm.$apollo.queries.srcSubproducts;
          if (q) await q.refetch();
          if (!vm.dialog || idOf(vm) !== itemId) return;
          note(dialog, '✓ เพิ่ม ' + esc(p.code) + ' เข้าคลัง <b>' + esc(wantName) + '</b> แล้ว — ใส่จำนวนได้เลย');
        } catch (e) {
          if (vm.dialog && idOf(vm) === itemId) {
            note(dialog, '✗ เพิ่มเข้าคลังไม่สำเร็จ (' + esc(String(e.message || e).slice(0, 120)) + ') — เพิ่มเองที่ ตั้งค่า › คลังสินค้า');
          }
        }
      });
    }
  }

  // 2026-11-21: only mark `handled` after the productList lookup/switch succeeds; retry transient failures
  // automatically and show a warning with manual retry so BFF stock is never silently added to the default warehouse.
  const RETRY_DELAYS = [600, 1500];
  function start(vm, dialog, attempt) {
    clearRun(vm);
    delState(failed, vm);
    const itemId = idOf(vm);
    if (!itemId) return;
    const token = ++runSeq;
    const entry = { vm, itemId, token, timer: null };
    activeRuns.push(entry);
    markChecked(dialog, false);
    const state = { switched: false };
    handle(vm, dialog, itemId, state).then(() => {
      if (findRun(vm) !== entry) return;
      clearRun(vm);
      if (vm.dialog && idOf(vm) === itemId) {
        setState(handled, vm, itemId);
        markChecked(dialog, true);
      }
    }, (e) => {
      if (findRun(vm) !== entry) return;
      if (!vm.dialog || idOf(vm) !== itemId) { clearRun(vm); return; }
      const msg = esc(String((e && e.message) || e).slice(0, 120));
      if (attempt < RETRY_DELAYS.length && typeof setTimeout === 'function') {
        if (!state.switched) {
          note(dialog, '⚠ เช็กคลังอัตโนมัติไม่สำเร็จ (' + msg + ') — กำลังลองใหม่… (ระวังคลังผิดก่อนกดยืนยัน)');
        }
        entry.timer = setTimeout(() => {
          if (findRun(vm) !== entry) return;
          clearRun(vm);
          if (vm.dialog && idOf(vm) === itemId && !hasState(handled, vm, itemId)) start(vm, dialog, attempt + 1);
        }, RETRY_DELAYS[attempt]);
        return;
      }
      clearRun(vm);
      if (state.switched) {
        // Warehouse already switched; only the secondary inStock check failed.
        setState(handled, vm, itemId);
        const el = note(dialog, '✓ ' + esc(state.code) + ' → เลือกคลัง <b>' + esc(state.wantName) + '</b> ให้แล้ว · ⚠ เช็กว่าสินค้าอยู่ในคลังไหมไม่สำเร็จ (' + msg + ') '
          + '<button type="button" class="bm-stocknote-go">ลองใหม่</button>');
        markChecked(dialog, true);
        const btn = el && el.querySelector('.bm-stocknote-go');
        if (btn) btn.addEventListener('click', () => { delState(handled, vm); start(vm, dialog, 0); });
        return;
      }
      setState(failed, vm, itemId);
      const el = note(dialog, '⚠ เช็กคลังอัตโนมัติไม่สำเร็จ (' + msg + ') — ตรวจคลังให้ถูกเองก่อนกดยืนยัน (BFF → ' + OFFICIAL + ', BL → ' + BOLSO + ') '
        + '<button type="button" class="bm-stocknote-go">ลองใหม่</button>');
      const btn = el && el.querySelector('.bm-stocknote-go');
      if (btn) btn.addEventListener('click', () => start(vm, dialog, 0));
    });
  }

  function scan() {
    pruneState(handled); // closed or switched itemId: handle again next time
    pruneState(failed);
    for (let i = activeRuns.length - 1; i >= 0; i--) {
      if (!activeRuns[i].vm.dialog || idOf(activeRuns[i].vm) !== activeRuns[i].itemId) clearRun(activeRuns[i].vm);
    }
    for (const dialog of document.querySelectorAll('.v-dialog--active')) {
      const vm = addStockVm(dialog);
      const itemId = idOf(vm);
      if (!vm || !vm.dialog || !itemId || hasState(handled, vm, itemId) || hasState(failed, vm, itemId) || findRun(vm)) continue;
      start(vm, dialog, 0);
    }
  }

  // Cost 0 warning: pressing ยืนยัน with a quantity but no cost asks first (300 variants had stock at
  // cost 0, which makes the profit report wrong). Runs before Shipnity's own click handler.
  window.addEventListener('click', (ev) => {
    const btn = ev.target.closest && ev.target.closest('.v-dialog--active button');
    if (!btn || !/ยืนยัน/.test(btn.textContent) || btn.disabled) return;
    const dialog = btn.closest('.v-dialog--active');
    const vm = addStockVm(dialog);
    if (!vm) return;
    const itemId = idOf(vm);
    // 2026-11-21: if the warehouse lookup failed or has not finished, warn before submitting so BFF stock
    // does not silently land in the default warehouse.
    if (itemId && !hasState(handled, vm, itemId) && typeof confirm === 'function'
      && !confirm('ยังเช็กคลังอัตโนมัติไม่สำเร็จ — ตรวจให้แน่ใจว่าเลือกคลังถูกแล้ว (BFF → ' + OFFICIAL + ', BL → ' + BOLSO + ')\nบันทึกต่อใช่ไหม?')) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      return;
    }
    const zero = [];
    for (const q of dialog.querySelectorAll('input[placeholder="จำนวน"]')) {
      if (!(Number(q.value) > 0)) continue;
      const row = q.closest('tr') || q.closest('.row') || q.parentElement.parentElement.parentElement;
      const c = row && row.querySelector('input[placeholder="ต้นทุนต่อหน่วย"]');
      if (c && !(Number(c.value) > 0)) {
        const name = (row.innerText || '').trim().split('\n')[0];
        zero.push(name && name !== 'main' ? name : 'สินค้านี้');
      }
    }
    if (zero.length && !confirm('ต้นทุนเป็น 0 / ว่าง: ' + zero.slice(0, 5).join(', ') + (zero.length > 5 ? ' …' : '')
      + '\nรายงานกำไรจะเพี้ยน — บันทึกต่อทั้งที่ต้นทุน 0 ใช่ไหม?')) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
  }, true);

  let queued = false;
  let hiddenTimer = null;
  const later = () => {
    // Chrome never runs requestAnimationFrame in a background tab (the photo-intake bot works in one).
    if (document.hidden) {
      if (!hiddenTimer) hiddenTimer = setTimeout(() => { hiddenTimer = null; scan(); }, 0);
      return;
    }
    if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scan(); }); }
  };
  // A frame requested just before the tab was hidden never comes: check again then.
  if (document.addEventListener) document.addEventListener('visibilitychange', later);
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
})();

;
// ---- codefill-main.js
// Sets หมวดหมู่ via Vuetify's v-autocomplete Vue instance (MAIN world for __vue__), without touching focus.
(function () {
  if (window.top !== window) return;
  document.addEventListener('bolso-codefill-category', (ev) => {
    try {
      if (!/^\/product\/p\/create\/?$/.test(location.pathname)) return;
      const name = ev && typeof ev.detail === 'string' ? ev.detail : '';
      if (!name) return;
      const label = [...document.querySelectorAll('main label')].find((l) => (l.textContent || '').trim() === 'หมวดหมู่');
      const box = label && label.parentElement && label.parentElement.parentElement;
      const auto = box && box.querySelector('.v-autocomplete');
      const vm = auto && auto.__vue__;
      if (!vm || !Array.isArray(vm.items) || typeof vm.selectItem !== 'function') return;
      const item = vm.items.find((i) => i && i.name === name);
      if (item) vm.selectItem(item);
    } catch (e) {}
  });
})();

;
})();
