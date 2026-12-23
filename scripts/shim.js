// The small part of the Chrome extension API (chrome.storage.local, storage.onChanged, runtime) that the
// Stock Mover and Order Autofill content scripts use, for the Android app. Each extension gets its own store,
// saved by the app (window.BolsoAndroid, see MainActivity) to a file, so it survives app restarts and isn't
// limited like localStorage. Outside the app (tests) it falls back to localStorage or memory.
(function () {
  if (window.BolsoShim) return;
  var host = window.BolsoAndroid || null;
  var sharedStore = host && typeof host.patch === 'function';
  // The app gives the store key to the top page only (MainActivity.inject); an iframe from another site that sees
  // window.BolsoAndroid has no key and is refused. Kept in this closure, removed from window.
  var key = window.__bolsoStoreKey || '';
  try { delete window.__bolsoStoreKey; } catch (e) { window.__bolsoStoreKey = undefined; }
  var caches = {};
  var timers = {};
  var pending = {};
  var seq = 0;

  function reply(id, json) {
    var fn = pending[id];
    if (!fn) return;
    delete pending[id];
    var data;
    try { data = typeof json === 'string' ? JSON.parse(json) : json; }
    catch (e) { data = { ok: false, error: 'อ่านข้อมูลจาก Shipnity ไม่ได้' }; }
    fn(data);
  }

  function load(ns) {
    if (sharedStore || !caches[ns]) {
      var raw = '{}';
      if (host) {
        try { raw = host.load(ns, key); } catch (e) { raw = null; }
        if (raw == null) throw new Error('อ่านข้อมูลที่บันทึกไว้ไม่ได้');
      } else if (window.localStorage) {
        try { raw = window.localStorage.getItem('bolsoext:' + ns) || '{}'; } catch (e) { raw = '{}'; }
      }
      var d = {};
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) d = parsed;
      } catch (e) {}
      caches[ns] = d;
    }
    return caches[ns];
  }
  function flush(ns) {
    clearTimeout(timers[ns]);
    timers[ns] = null;
    var s = JSON.stringify(caches[ns] || {});
    try {
      if (host) host.save(ns, s, key);
      else if (window.localStorage) window.localStorage.setItem('bolsoext:' + ns, s);
    } catch (e) {}
  }
  function save(ns, changes, clear, remove) {
    if (sharedStore) {
      var set = Object.create(null);
      for (var k in changes) if ('newValue' in changes[k]) set[k] = changes[k].newValue;
      if (host.patch(ns, JSON.stringify({ set: set, remove: remove || [], clear: !!clear }), key) === false) {
        throw new Error('บันทึกข้อมูลไม่สำเร็จ');
      }
      return;
    }
    clearTimeout(timers[ns]);
    timers[ns] = setTimeout(function () { flush(ns); }, 150);
  }
  // A write still waiting must not be lost when the page reloads (Stock Mover reloads after every move).
  function flushAll() { for (var ns in timers) if (timers[ns]) flush(ns); }
  if (window.addEventListener) {
    window.addEventListener('pagehide', flushAll);
    window.addEventListener('beforeunload', flushAll);
  }

  // chrome.storage hands out copies: changing a value read back must not change the store.
  function clone(v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }

  function make(ns, version) {
    var listeners = [];
    function fire(changes) {
      if (!Object.keys(changes).length) return;
      setTimeout(function () {
        listeners.slice().forEach(function (f) { try { f(changes, 'local'); } catch (e) { console.error(e); } });
      }, 0);
    }
    // Both styles work like in Chrome: a callback as last argument, or a promise.
    function api(fn) {
      return function () {
        var args = Array.prototype.slice.call(arguments);
        var cb = typeof args[args.length - 1] === 'function' ? args.pop() : null;
        var result;
        try { result = fn.apply(null, args); } catch (e) { if (cb) throw e; return Promise.reject(e); }
        if (cb) {
          if (result && typeof result.then === 'function') result.then(cb, function () { cb(undefined); });
          else setTimeout(function () { cb(result); }, 0);
          return undefined;
        }
        return Promise.resolve(result);
      };
    }
    function keyList(keys) { return typeof keys === 'string' ? [keys] : keys; }

    var local = {
      get: api(function (keys) {
        var d = load(ns);
        var out = {};
        var k;
        if (keys === null || keys === undefined) { for (k in d) out[k] = clone(d[k]); return out; }
        keys = keyList(keys);
        if (Array.isArray(keys)) { keys.forEach(function (key) { if (key in d) out[key] = clone(d[key]); }); return out; }
        for (k in keys) out[k] = k in d ? clone(d[k]) : keys[k];
        return out;
      }),
      set: api(function (obj) {
        var d = load(ns);
        var changes = {};
        var values = {};
        for (var k in obj) {
          var v = clone(obj[k]);
          if (v === undefined) continue;
          changes[k] = { oldValue: d[k], newValue: clone(v) };
          values[k] = v;
        }
        save(ns, changes);
        for (var k in values) d[k] = values[k];
        fire(changes);
      }),
      remove: api(function (keys) {
        var d = load(ns);
        var changes = {};
        keys = keyList(keys);
        keys.forEach(function (k) { if (k in d) { changes[k] = { oldValue: d[k] }; } });
        save(ns, changes, false, keys);
        keys.forEach(function (k) { delete d[k]; });
        fire(changes);
      }),
      clear: api(function () {
        var d = {};
        try { d = load(ns); } catch (e) {}
        var changes = {};
        for (var k in d) changes[k] = { oldValue: d[k] };
        save(ns, changes, true);
        caches[ns] = {};
        fire(changes);
      }),
    };
    function noop() {}
    // Cross-origin Shipnity order fetch for Shippop / iShip pages via the Java bridge (or test hook outside the app).
    function sendMessage(msg) {
      if (!msg || msg.type !== 'shipnityOrders') return undefined;
      var days = Number(msg.days) || 2;
      if (host && typeof host.shipnityOrders === 'function') {
        return new Promise(function (resolve, reject) {
          var id = 'cb' + (++seq);
          pending[id] = resolve;
          try { host.shipnityOrders(days, key, id); }
          catch (e) { delete pending[id]; reject(e); }
        });
      }
      if (typeof window.__bolsoTestOrders === 'function') {
        return Promise.resolve(window.__bolsoTestOrders(days));
      }
      return undefined;
    }
    return {
      storage: {
        local: local,
        onChanged: {
          addListener: function (f) { listeners.push(f); },
          removeListener: function (f) { listeners = listeners.filter(function (x) { return x !== f; }); },
        },
      },
      runtime: {
        id: 'bolso-app-' + ns,
        getManifest: function () { return { version: version, name: ns }; },
        getURL: function (p) { return p; },
        sendMessage: api(sendMessage),
        onMessage: { addListener: noop, removeListener: noop },
      },
    };
  }

  window.BolsoShim = { make: make, flushAll: flushAll, reply: reply };
})();
