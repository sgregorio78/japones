/* noticias.js = sección "Noticias": leer las noticias de NHK NEWS WEB EASY (やさしいことばニュース) dentro de la app.

   ¿Por qué hace falta un "marcador" (bookmarklet)?
   - Desde 2025, NHK solo enseña las noticias después de pulsar "確認して進む" (confirmar el uso de NHK ONE),
     y lo recuerda con unas cookies de TU navegador.
   - Además, los navegadores no dejan que una web (la nuestra, en GitHub Pages) lea los datos de otra (NHK).
     Es una protección llamada CORS.
   Solución gratis: un marcador del navegador que, al pulsarlo ESTANDO en la web de NHK Easy, lee desde allí las
   últimas noticias (con tus cookies) y abre nuestra app pasándole las noticias en el enlace (después de "#",
   una parte que no se envía a ningún servidor). La app las guarda en el navegador (localStorage).

   Partes: 1. Guardar y leer   2. Limpiar el HTML   3. El marcador (se ejecuta en NHK)
           4. Recibir las noticias   5. Pantallas (lista y lectura)
   Usa cosas de app.js: app, $, esc, config, guardarConfig, avisar y hablar. */
"use strict";

// ================= 1. GUARDAR Y LEER (localStorage) =================
// Cada noticia es { id, titulo, fecha, cuerpo, favorita }
//   id:      el de NHK, por ejemplo "20261218de93622" (sirve también para el enlace a la noticia original)
//   titulo y cuerpo: HTML con <ruby> (furigana), ya limpio (parte 2)
//   fecha:   "2026-12-18 20:05:00" (hora de Japón). Con este formato, ordenar como texto = ordenar por fecha
//   favorita: true si no quieres que se borre sola al descargar noticias nuevas
const CLAVE_NOTICIAS = "japones-noticias";
const CLAVE_NOTICIAS_BORRADAS = "japones-noticias-borradas"; // ids que borraste a mano (para no volver a bajarlas)

function cargarNoticias() {
  try { return JSON.parse(localStorage.getItem(CLAVE_NOTICIAS)) || []; } catch (e) { return []; }
}
function guardarNoticias(lista) {
  lista.sort((a, b) => b.fecha.localeCompare(a.fecha)); // la más nueva, la primera
  try { localStorage.setItem(CLAVE_NOTICIAS, JSON.stringify(lista)); }
  catch (e) { avisar("No se han podido guardar las noticias (¿el navegador no deja guardar datos?)."); }
}
function cargarBorradas() {
  try { return JSON.parse(localStorage.getItem(CLAVE_NOTICIAS_BORRADAS)) || []; } catch (e) { return []; }
}
function anotarBorrada(id) {
  // Solo se recuerdan las 100 últimas: NHK solo ofrece las 20 más recientes, así que basta y sobra
  const lista = [id, ...cargarBorradas().filter((x) => x !== id)].slice(0, 100);
  try { localStorage.setItem(CLAVE_NOTICIAS_BORRADAS, JSON.stringify(lista)); } catch (e) { /* sin almacenamiento */ }
}

// Mete las noticias recibidas respetando el máximo (config.noticias.maximo), que INCLUYE las favoritas:
// - Las favoritas no se tocan nunca.
// - Los huecos que quedan (máximo − favoritas) se llenan con las noticias más recientes (las que ya tenías
//   y las nuevas), así que las más antiguas que no son favoritas se borran solas.
// - Las que borraste a mano no vuelven.
// Devuelve { lleno: true } si ya hay tantas favoritas como el máximo (no cabe ninguna), o { nuevas, borradas }.
function combinarNoticias(recibidas) {
  const maximo = config.noticias.maximo;
  const guardadas = cargarNoticias();
  const favoritas = guardadas.filter((n) => n.favorita);
  if (favoritas.length >= maximo) return { lleno: true };

  const yaEstan = new Set(guardadas.map((n) => n.id));
  const borradas = new Set(cargarBorradas());
  const candidatas = guardadas.filter((n) => !n.favorita);
  for (const n of recibidas) {
    if (!yaEstan.has(n.id) && !borradas.has(n.id)) candidatas.push({ ...n, favorita: false });
  }
  candidatas.sort((a, b) => b.fecha.localeCompare(a.fecha));
  const quedan = candidatas.slice(0, maximo - favoritas.length); // solo caben las más recientes

  guardarNoticias([...favoritas, ...quedan]);
  return {
    nuevas: quedan.filter((n) => !yaEstan.has(n.id)).length,
    borradas: guardadas.filter((n) => !n.favorita && !quedan.includes(n)).length
  };
}

// Si bajas el máximo en Configuración, sobran noticias: se borran las más antiguas que no son favoritas
function recortarNoticias() {
  const lista = cargarNoticias();
  const favoritas = lista.filter((n) => n.favorita);
  const otras = lista.filter((n) => !n.favorita).slice(0, Math.max(0, config.noticias.maximo - favoritas.length));
  if (favoritas.length + otras.length < lista.length) guardarNoticias([...favoritas, ...otras]);
}

// ================= 2. LIMPIAR EL HTML =================
// El texto de NHK llega como HTML. Antes de meterlo en la página con innerHTML lo "limpiamos": solo se dejan
// las etiquetas de la lista (párrafos, furigana, saltos de línea) y se quitan todos los atributos.
// Así, aunque llegara algo raro (por ejemplo un <script>), no se ejecuta nada. Es una medida de seguridad.
const ETIQUETAS_NOTICIA = ["P", "RUBY", "RT", "RP", "BR", "SPAN", "B", "STRONG"];
// NHK colorea los nombres: colorN = personas, colorL = lugares, colorC = organizaciones. Esas clases se conservan.
const CLASES_NOTICIA = ["colorN", "colorL", "colorC"];

function limpiarHtmlNoticia(html) {
  // DOMParser convierte el texto en elementos sin ejecutar nada ni cargar imágenes
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const limpiar = (nodo) => {
    for (const hijo of [...nodo.childNodes]) {
      if (hijo.nodeType === Node.TEXT_NODE) continue; // el texto se queda tal cual
      if (hijo.nodeType !== Node.ELEMENT_NODE) { hijo.remove(); continue; } // comentarios, etc.
      if (["SCRIPT", "STYLE", "IMG", "IFRAME"].includes(hijo.tagName)) { hijo.remove(); continue; }
      limpiar(hijo); // primero se limpia lo de dentro
      if (!ETIQUETAS_NOTICIA.includes(hijo.tagName)) { hijo.replaceWith(...hijo.childNodes); continue; } // se queda el contenido
      const clase = CLASES_NOTICIA.find((c) => hijo.classList.contains(c));
      for (const atributo of [...hijo.attributes]) hijo.removeAttribute(atributo.name);
      if (clase) hijo.className = clase;
      else if (hijo.tagName === "SPAN") hijo.replaceWith(...hijo.childNodes); // un <span> sin color no aporta nada
    }
  };
  const raiz = doc.body.firstChild;
  limpiar(raiz);
  return raiz.innerHTML.replace(/\s*\n\s*/g, "").trim(); // fuera saltos de línea y espacios sobrantes
}

// ================= 3. EL MARCADOR (se ejecuta en la web de NHK, no en la app) =================
// Esta función NO se llama desde la app: se convierte en texto (enlaceMarcador) y se guarda como marcador.
// Al pulsar el marcador estando en NHK Easy, el navegador la ejecuta DENTRO de la página de NHK, con tus cookies.
// Por eso tiene que ser independiente: no puede usar nada de app.js. "APP" es la dirección de nuestra app.
async function recogerNoticiasNHK(APP) {
  "use strict";
  if (location.hostname !== "news.web.nhk") {
    if (confirm("日本語ノート: abre primero NHK やさしいことばニュース y vuelve a pulsar el marcador. ¿Abrirla ahora?")) {
      location.href = "https://news.web.nhk/news/easy/";
    }
    return;
  }
  // Cartelito para ver cómo va la descarga
  const cartel = document.createElement("div");
  cartel.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:99999;" +
    "background:#1f2a5a;color:#fff;padding:12px 18px;border-radius:8px;font:16px sans-serif;box-shadow:0 4px 12px #0005";
  document.body.append(cartel);
  try {
    cartel.textContent = "日本語ノート: buscando las noticias…";
    // top-list.json = la lista de las últimas noticias (unas 20). Normalmente bastan las cookies; si NHK pide
    // el "token" en la cabecera, se coge de la cookie z_at (la crea NHK al pulsar "確認して進む").
    let respuesta = await fetch("/news/easy/top-list.json", { credentials: "include" });
    if (respuesta.status === 401) {
      const token = (document.cookie.match(/(?:^|;\s*)z_at=([^;]+)/) || [])[1];
      if (token) respuesta = await fetch("/news/easy/top-list.json", { credentials: "include", headers: { Authorization: "Bearer " + token } });
    }
    if (!respuesta.ok) throw new Error("NHK no deja ver la lista (" + respuesta.status + "). Pulsa 確認して進む en la web de NHK y vuelve a probar.");
    const lista = (await respuesta.json())
      .sort((a, b) => String(b.news_prearranged_time).localeCompare(String(a.news_prearranged_time)))
      .slice(0, 20);
    const noticias = [];
    for (let i = 0; i < lista.length; i++) {
      const id = lista[i].news_id;
      cartel.textContent = `日本語ノート: descargando ${i + 1} de ${lista.length}…`;
      // La página de cada noticia trae el texto completo con furigana en #js-article-body
      const html = await (await fetch(`/news/easy/${id}/${id}.html`, { credentials: "include" })).text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const cuerpo = doc.querySelector("#js-article-body");
      const titulo = doc.querySelector(".article-title");
      if (!cuerpo) continue;
      noticias.push({ id, fecha: lista[i].news_prearranged_time,
        titulo: lista[i].title_with_ruby || (titulo ? titulo.innerHTML : lista[i].title), cuerpo: cuerpo.innerHTML });
    }
    if (!noticias.length) throw new Error("No se ha podido leer ninguna noticia. Pulsa 確認して進む en la web de NHK y vuelve a probar.");
    cartel.textContent = "日本語ノート: abriendo la app…";
    // Se comprime (gzip) y se pasa a base64 (solo letras y números) para que quepa en el enlace
    const comprimido = await new Response(new Blob([JSON.stringify(noticias)]).stream()
      .pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
    const bytes = new Uint8Array(comprimido);
    let binario = "";
    for (let i = 0; i < bytes.length; i++) binario += String.fromCharCode(bytes[i]);
    const datos = btoa(binario).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    location.href = APP + "#nhk=" + datos; // abre la app con las noticias después de "#"
  } catch (e) {
    cartel.remove();
    alert("日本語ノート: " + e.message);
  }
}

// Convierte la función de arriba en un enlace "javascript:..." que se puede guardar como marcador.
// La dirección de la app se saca de la página actual (funciona igual en GitHub Pages o en tu ordenador).
function enlaceMarcador() {
  const direccionApp = location.origin + location.pathname;
  const codigo = `(${recogerNoticiasNHK.toString()})(${JSON.stringify(direccionApp)})`;
  return "javascript:" + encodeURIComponent(codigo);
}

// ================= 4. RECIBIR LAS NOTICIAS =================
// Al abrir la app desde el marcador, la dirección termina en "#nhk=...". Se coge al cargar este archivo
// y se quita de la barra de direcciones (para que al recargar no se vuelvan a importar).
let noticiasRecibidas = null; // datos comprimidos pendientes de importar
if (location.hash.startsWith("#nhk=")) {
  noticiasRecibidas = location.hash.slice(5);
  history.replaceState(null, "", location.pathname + location.search);
}
// Sección con la que arranca la app (la usa app.js): si llegan noticias, la de Noticias
const seccionInicial = () => (noticiasRecibidas ? "noticias" : "test");

// Hace lo contrario que el marcador: base64 → bytes → descomprimir → JSON
async function descomprimirNoticias(datos) {
  const base64 = datos.replace(/-/g, "+").replace(/_/g, "/");
  const binario = atob(base64);
  const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0));
  const texto = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  return JSON.parse(texto);
}

// Importa las noticias pendientes (si las hay) y devuelve un mensaje para enseñar, o "" si no había nada
async function importarNoticiasRecibidas() {
  if (!noticiasRecibidas) return "";
  const datos = noticiasRecibidas;
  noticiasRecibidas = null; // solo una vez
  let recibidas;
  try {
    recibidas = (await descomprimirNoticias(datos))
      .filter((n) => n && /^[\w-]+$/.test(n.id) && typeof n.cuerpo === "string") // solo lo que tenga buena pinta
      .map((n) => ({ id: n.id, fecha: String(n.fecha || ""), titulo: limpiarHtmlNoticia(String(n.titulo || "")),
        cuerpo: limpiarHtmlNoticia(n.cuerpo) }));
  } catch (e) {
    console.error(e);
    return "No se han podido leer las noticias recibidas. Vuelve a pulsar el marcador en la web de NHK.";
  }
  const r = combinarNoticias(recibidas);
  if (r.lleno) {
    return `Ya tienes ${config.noticias.maximo} noticias favoritas (el máximo), así que no se puede descargar ninguna más.
      Quita la ★ a alguna o sube el máximo en Configuración.`;
  }
  if (!r.nuevas) return "No hay noticias nuevas: ya tenías las más recientes.";
  return `${r.nuevas === 1 ? "1 noticia nueva" : r.nuevas + " noticias nuevas"}` +
    (r.borradas ? ` (se ${r.borradas === 1 ? "ha borrado 1 antigua" : "han borrado " + r.borradas + " antiguas"} que no era${r.borradas === 1 ? "" : "n"} favorita${r.borradas === 1 ? "" : "s"}).` : ".");
}

// ================= 5. PANTALLAS =================
// "2026-12-18 20:05:00" → "18/12/2026 20:05"
function fechaNoticia(f) {
  const m = String(f).match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2})/);
  return m ? `${+m[3]}/${+m[2]}/${m[1]} ${m[4]}` : f;
}
// Texto sin furigana (para leerlo en voz alta): se quitan los <rt>
function textoSinFurigana(elemento) {
  const copia = elemento.cloneNode(true);
  copia.querySelectorAll("rt, rp").forEach((x) => x.remove());
  return copia.textContent.trim();
}

// Lista de noticias guardadas
async function verNoticias() {
  const mensaje = await importarNoticiasRecibidas();
  recortarNoticias();
  const lista = cargarNoticias();
  const maximo = config.noticias.maximo;
  const favoritas = lista.filter((n) => n.favorita).length;
  const lleno = favoritas >= maximo;

  app.innerHTML = `
    <h2>Noticias <small class="aviso">NHK やさしいことばニュース</small></h2>
    ${mensaje ? `<p class="noticias-mensaje">${esc(mensaje)}</p>` : ""}
    <p class="aviso">Guardadas: <b>${lista.length} de ${maximo}</b> (★ ${favoritas} favorita${favoritas === 1 ? "" : "s"}).
      El máximo se cambia en Configuración.</p>
    ${lleno ? `<p class="noticias-mensaje">Todas las noticias guardadas son favoritas: no puedes descargar más
      hasta que quites alguna ★ o subas el máximo.</p>` : ""}
    <ul class="noticias-lista">
      ${lista.map((n) => `<li>
        <button class="noticia-abrir" data-id="${esc(n.id)}"><span class="noticia-titulo">${n.titulo}</span>
          <small class="aviso">${esc(fechaNoticia(n.fecha))}</small></button>
        <button class="noticia-fav ${n.favorita ? "activa" : ""}" data-id="${esc(n.id)}" aria-pressed="${n.favorita}"
          title="${n.favorita ? "Quitar de favoritas" : "Favorita: no se borrará sola"}">${n.favorita ? "★" : "☆"}</button>
        <button class="noticia-borrar" data-id="${esc(n.id)}" title="Borrar esta noticia">🗑</button>
      </li>`).join("")}
    </ul>
    ${lista.length ? "" : `<p class="aviso">Todavía no hay noticias. Sigue los pasos de abajo para descargarlas.</p>`}
    <details class="noticias-ayuda" ${lista.length ? "" : "open"}>
      <summary>Cómo descargar las últimas noticias</summary>
      <p class="aviso">Hazlo en tu navegador de siempre (Chrome, Edge, Safari...) con la app abierta desde GitHub Pages.
        El navegador que va dentro de la app de Claude no tiene marcadores, así que ahí no funciona.</p>
      <ol>
        <li>Guarda este botón como marcador (solo hace falta una vez):
          <p class="fila"><a class="marcador-nhk" id="marcador-nhk" href="#">📰 Noticias → 日本語ノート</a>
            <button id="copiar-marcador">Copiar el código</button></p>
          <ul>
            <li><b>Ordenador:</b> arrastra el botón 📰 a la barra de marcadores (Ctrl+Mayús+B la muestra).</li>
            <li><b>Móvil:</b> pulsa "Copiar el código". Guarda cualquier página como marcador, edítalo, ponle de nombre
              <b>noticias</b> y pega el código en lugar de la dirección (URL).</li>
          </ul></li>
        <li>Abre <a href="https://news.web.nhk/news/easy/" target="_blank" rel="noopener">NHK やさしいことばニュース</a>
          (la primera vez, pulsa 確認して進む).</li>
        <li>Pulsa el marcador (en el móvil: escribe <b>noticias</b> en la barra de direcciones y elige el marcador).
          Se descargan las últimas y se abre esta pantalla con ellas.</li>
      </ol>
      <p class="aviso">Las noticias se guardan solo en este navegador, así que se pueden leer sin conexión.
        Las favoritas (★) no se borran solas; las demás dejan sitio a las nuevas. Si borras una a mano, no vuelve a bajarse.</p>
    </details>`;

  // El marcador: su dirección es el código (no se puede abrir desde aquí, solo guardar)
  const marcador = $("#marcador-nhk");
  marcador.href = enlaceMarcador();
  marcador.onclick = (e) => { e.preventDefault(); avisar("Este botón no se pulsa aquí: guárdalo como marcador y púlsalo en la web de NHK."); };
  $("#copiar-marcador").onclick = async () => {
    try { await navigator.clipboard.writeText(enlaceMarcador()); avisar("Código copiado. Pégalo como dirección de un marcador."); }
    catch (e) { prompt("Copia este código:", enlaceMarcador()); } // si el navegador no deja copiar
  };

  app.querySelectorAll(".noticia-abrir").forEach((b) => { b.onclick = () => verNoticia(b.dataset.id); });
  app.querySelectorAll(".noticia-fav").forEach((b) => { b.onclick = () => { cambiarFavorita(b.dataset.id); verNoticias(); }; });
  app.querySelectorAll(".noticia-borrar").forEach((b) => {
    b.onclick = () => { if (borrarNoticia(b.dataset.id)) verNoticias(); };
  });
}

function cambiarFavorita(id) {
  const lista = cargarNoticias();
  const n = lista.find((x) => x.id === id);
  if (n) { n.favorita = !n.favorita; guardarNoticias(lista); }
}
// Pide confirmación y borra. Devuelve true si se ha borrado.
function borrarNoticia(id) {
  const lista = cargarNoticias();
  const n = lista.find((x) => x.id === id);
  if (!n) return false;
  const aviso = n.favorita ? "Es una noticia favorita. ¿Seguro que quieres borrarla?" : "¿Borrar esta noticia?";
  if (!confirm(aviso)) return false;
  guardarNoticias(lista.filter((x) => x.id !== id));
  anotarBorrada(id);
  return true;
}

// Lectura de una noticia
function verNoticia(id) {
  const n = cargarNoticias().find((x) => x.id === id);
  if (!n) return verNoticias();
  app.innerHTML = `
    <div class="fila"><button id="volver">← Noticias</button>
      <button id="fav" class="noticia-fav ${n.favorita ? "activa" : ""}" aria-pressed="${n.favorita}">${n.favorita ? "★ Favorita" : "☆ Favorita"}</button>
      <button id="borrar">🗑 Borrar</button></div>
    <div class="fila noticia-controles">
      <label><input type="checkbox" id="furigana" ${config.noticias.furigana ? "checked" : ""}> Furigana</label>
      <button id="escuchar">🔊 Escuchar</button>
      <a href="https://news.web.nhk/news/easy/${esc(n.id)}/${esc(n.id)}.html" target="_blank" rel="noopener">Ver en NHK</a>
    </div>
    <article class="noticia ${config.noticias.furigana ? "" : "sin-furigana"}" lang="ja">
      <h2>${n.titulo}</h2>
      <p class="aviso">${esc(fechaNoticia(n.fecha))} (hora de Japón)</p>
      <div id="cuerpo">${n.cuerpo}</div>
    </article>
    <p class="aviso" id="pista-furigana">${config.noticias.furigana ? "" : "Toca una palabra con kanji para ver su lectura."}</p>`;

  const articulo = app.querySelector(".noticia");
  $("#volver").onclick = () => { speechSynthesis.cancel(); verNoticias(); };
  $("#fav").onclick = () => { cambiarFavorita(id); verNoticia(id); };
  $("#borrar").onclick = () => { if (borrarNoticia(id)) { speechSynthesis.cancel(); verNoticias(); } };

  // Furigana sí / no. Sin furigana, al tocar una palabra se ve su lectura (y al volver a tocar se oculta)
  $("#furigana").onchange = (e) => {
    config.noticias.furigana = e.target.checked;
    guardarConfig();
    articulo.classList.toggle("sin-furigana", !e.target.checked);
    $("#pista-furigana").textContent = e.target.checked ? "" : "Toca una palabra con kanji para ver su lectura.";
  };
  articulo.onclick = (e) => {
    const palabra = e.target.closest("ruby");
    if (palabra && articulo.classList.contains("sin-furigana")) palabra.classList.toggle("ver");
  };

  // Escuchar: se lee párrafo a párrafo (los textos muy largos se cortan en algunos navegadores).
  // El párrafo que se está leyendo se resalta. Al pulsar otra vez, se para.
  const parrafos = [...app.querySelectorAll("#cuerpo p")].filter((p) => textoSinFurigana(p));
  let leyendo = false;
  const parar = () => {
    leyendo = false;
    speechSynthesis.cancel();
    parrafos.forEach((p) => p.classList.remove("leyendo"));
    if (articulo.isConnected) $("#escuchar").textContent = "🔊 Escuchar";
  };
  const leer = (i) => {
    if (!articulo.isConnected) return parar(); // has cambiado de sección: se deja de leer
    parrafos.forEach((p, j) => p.classList.toggle("leyendo", i === j));
    if (!leyendo || i >= parrafos.length) return parar();
    hablar(textoSinFurigana(parrafos[i]), false, () => { if (leyendo) leer(i + 1); });
  };
  $("#escuchar").onclick = () => {
    if (leyendo) return parar();
    leyendo = true;
    $("#escuchar").textContent = "⏹ Parar";
    leer(0);
  };
}
