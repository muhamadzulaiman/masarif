/* Menghubungkan paparan ini dengan Google Sheet melalui Apps Script. Tiada data disimpan di GitHub. */
(function () {
  var ALAMAT = 'https://script.google.com/macros/s/AKfycbyub2Lt7URyHrvitHLArRYxYAn-0S41UdvtWRpk8LncAKUurPl6AwDa9PgakebDCYPN/exec';
  window.google = { script: { get run() {
    var ok, gagal;
    var p = new Proxy({}, { get: function (_, nama) {
      if (nama === 'withSuccessHandler') return function (f) { ok = f; return p; };
      if (nama === 'withFailureHandler') return function (f) { gagal = f; return p; };
      return function () {
        var henti = new AbortController(), masa = setTimeout(function () { henti.abort(); }, 45000);
        fetch(ALAMAT, { method: 'POST', credentials: 'omit', signal: henti.signal, body: JSON.stringify({ f: nama, a: [].slice.call(arguments) }) })
          .then(function (r) { if (!r.ok) throw new Error('network'); return r.json(); })
          .then(function (r) { return r; }, function () { return { e: 'network' }; })
          .then(function (r) { clearTimeout(masa); if ('e' in r) { if (gagal) gagal(new Error(r.e)); } else if (ok) ok(r.v); });
      };
    } });
    return p;
  } } };
  if ('serviceWorker' in navigator) addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
