/* Service worker: tiene una copia di pagine e audio per usare le postazioni anche senza rete.
   Strategia "prima la rete": se c'è connessione scarica la versione aggiornata e la salva;
   se la rete manca usa la copia salvata. */
var CACHE = "postazioni-v10";
var BASE = ["./", "index.html", "intro.html", "ada.html", "volti.html", "introduzione.html", "pannelli.html", "lab-una-parola.html", "lab-quanto-tempo.html", "contenuti/ada.js", "img/ada-volto.jpg", "contenuti/radio.js", "contenuti/telefono.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE); }).catch(function () {}));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  if (req.headers.get("range")) return;          // le richieste parziali le gestisce il browser
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (m) { return m || (req.mode === "navigate" ? caches.match("index.html") : Response.error()); });
    })
  );
});
