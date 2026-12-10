(function () {
  if (window.__bolsoApp_autofill_main) return;
  window.__bolsoApp_autofill_main = true;
// ---- shippop-alert.js
// owner 2026-12-10: auto-dismiss Shippop's ">5 parcels, use file upload" alert in MAIN world.
(function (w) {
  if (!w || w.__bolsoShippopAlert || typeof w.alert !== 'function') return;
  w.__bolsoShippopAlert = true;
  const orig = w.alert;
  w.alert = function (msg) {
    const s = String(msg);
    if (/มากกว่า\s*5/.test(s) && /(อัพโหลด|อัปโหลด)ด้วยไฟล์/.test(s)) {
      const c = w.console || (typeof console !== 'undefined' ? console : null);
      if (c && c.info) c.info('[Bolso] auto OK: ' + msg);
      return undefined;
    }
    return orig.apply(this || w, arguments);
  };
})(typeof window !== 'undefined' ? window : globalThis);

;
})();
