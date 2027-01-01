// SERVICE WORKER: un pequeño programa que el navegador ejecuta aparte de la página.
// Guarda una copia de los archivos de la app para poder abrirla sin conexión.
//
// Estrategia "primero la red": si hay internet se descarga la versión más reciente (y se guarda
// una copia); si no hay, se usa la última copia guardada. Así los cambios se ven en cuanto se
// suben, sin quedarse con versiones viejas. Las llamadas a Firebase (datos y acceso) no pasan
// por aquí: van directas a internet.
const CACHE = "japones-v33";
// Lista de dibujos del vocabulario: se lee de iconos.js (importScripts carga un script dentro del service worker)
let iconos = [];
try { importScripts("datos/iconos.js"); iconos = [...new Set(Object.values(ICONOS))].map((c) => `iconos/${c}.svg`); } catch (e) {}
const ARCHIVOS = ["./", "index.html", "css/style.css", "js/app.js", "datos/ejemplos.js", "js/generador.js", "js/adjetivos.js", "datos/palabras.js", "datos/kanjis.js", "datos/palabras-kanji.js", "js/kanji-extendido.js", "js/practica.js", "js/calendario.js", "datos/teoria.js", "datos/resumenes.js", "js/resumenes.js", "datos/juegos.js", "js/juegos.js", "datos/iconos.js", "js/firebase-config.js",
  // Escritura a mano (KanjiCanvas). trazos-kanji.js pesa ~1,5 MB, pero así funciona también sin conexión
  "lib/kanji-canvas.js", "js/escritura.js", "js/ficha-kanji.js", "js/ficha-palabra.js", "datos/frases.js", "datos/diccionario.js", "datos/trazos/orden-trazos.js", "datos/trazos/trazos-kana.js", "datos/trazos/trazos-kanji.js"];

self.addEventListener("install", (evento) => {
  evento.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)
    // Después, los dibujos del vocabulario (iconos/). Si alguno falla no pasa nada: se guardará
    // la primera vez que se vea con internet.
    .then(() => Promise.all(iconos.map((url) => c.add(url).catch(() => {})))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (evento) => {
  // Borra copias de versiones anteriores del caché
  evento.waitUntil(
    caches.keys().then((nombres) => Promise.all(nombres.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;
  const url = new URL(evento.request.url);
  // Solo los archivos de la app y los scripts de Firebase (gstatic.com)
  if (url.origin !== self.location.origin && url.hostname !== "www.gstatic.com") return;
  evento.respondWith(
    fetch(evento.request)
      .then((respuesta) => {
        if (respuesta.ok || respuesta.type === "opaque") {
          const copia = respuesta.clone();
          caches.open(CACHE).then((c) => c.put(evento.request, copia)).catch(() => {});
        }
        return respuesta;
      })
      .catch(() => caches.match(evento.request)) // sin internet: la copia guardada
  );
});
