// The small part of the Chrome extension API (chrome.storage.local, storage.onChanged, runtime) that the
// Stock Mover and Restock Board content scripts use, for the Android app. Each extension gets its own store,
// saved by the app (window.BolsoAndroid, see MainActivity) to a file, so it survives app restarts and isn't
// limited like localStorage. Outside the app (tests) it falls back to localStorage or memory.
(function () {
  if (window.BolsoShim) return;
  var host = window.BolsoAndroid || null;
  var caches = {};
  var timers = {};

  function rawLoad(ns) {
    try {
      if (host) return host.load(ns) || '{}';
      if (window.localStorage) return window.localStorage.getItem('bolsoext:' + ns) || '{}';
    } catch (e) {}
    return '{}';
  }
  function load(ns) {
    if (!caches[ns]) {
      var d = {};
      try { d = JSON.parse(rawLoad(ns)) || {}; } catch (e) {}
      caches[ns] = d;
    }
    return caches[ns];
  }
  function flush(ns) {
    clearTimeout(timers[ns]);
    timers[ns] = null;
    var s = JSON.stringify(caches[ns] || {});
    try {
      if (host) host.save(ns, s);
      else if (window.localStorage) window.localStorage.setItem('bolsoext:' + ns, s);
    } catch (e) {}
  }
  function save(ns) {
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
        if (cb) { setTimeout(function () { cb(result); }, 0); return undefined; }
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
        for (var k in obj) {
          var v = clone(obj[k]);
          if (v === undefined) continue;
          changes[k] = { oldValue: d[k], newValue: clone(v) };
          d[k] = v;
        }
        save(ns);
        fire(changes);
      }),
      remove: api(function (keys) {
        var d = load(ns);
        var changes = {};
        keyList(keys).forEach(function (k) { if (k in d) { changes[k] = { oldValue: d[k] }; delete d[k]; } });
        save(ns);
        fire(changes);
      }),
      clear: api(function () {
        var d = load(ns);
        var changes = {};
        for (var k in d) changes[k] = { oldValue: d[k] };
        caches[ns] = {};
        save(ns);
        fire(changes);
      }),
    };
    function noop() {}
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
        // No background page in the app: badge / desktop notification messages have nowhere to go.
        sendMessage: api(noop),
        onMessage: { addListener: noop, removeListener: noop },
      },
    };
  }

  window.BolsoShim = { make: make, flushAll: flushAll };
})();
