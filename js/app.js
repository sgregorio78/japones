/* JavaScript = la LÓGICA. Este archivo tiene 13 partes:
   1. Datos y configuración   2. Utilidades (y kanji)   3-6. Los 4 primeros tipos de ejercicio
   7. Ordenar   8. Kanji en frases   9. Adjetivos (frases, repaso y "Uno de cuatro")   10. Práctica (y voz)   10c. Traducir frases   11. Teoría   11b. Enlaces de interés   12. Configuración   13. Arranque, usuarios y menú */
"use strict"; // modo estricto: avisa de errores tontos

// ================= 1. DATOS =================
// Todos los ejercicios están en el archivo ejemplos.js (la lista EJEMPLOS), que se carga
// antes que este archivo (ver index.html). Para añadir, cambiar o borrar ejercicios,
// edita ejemplos.js y recarga la página: aquí no se guarda nada en el navegador.
const datos = EJEMPLOS;

// Adivina el tema de una tarjeta buscando su palabra en los ejercicios de unir.
// Si hay varias coincidencias (como かえる), elige la que tenga la misma traducción.
function temaDe(t) {
  const base = t.anverso.replace(/\s*\(.*\)\s*$/, ""); // quita "(animal)" y similares
  const candidatos = [];
  datos.unir.forEach((u) => u.pares.forEach((p) => {
    // p = [japonés, español, kanji, otras formas válidas]
    if (p[0] === base || (p[3] && p[3].includes(base))) candidatos.push({ tema: u.titulo, es: p[1] });
  }));
  const mejor = candidatos.find((c) => t.reverso.includes(c.es)) || candidatos[0];
  return mejor ? mejor.tema : "Sin tema";
}
// Si una tarjeta no tiene "tema" en ejemplos.js, se le asigna uno automáticamente
datos.tarjetas.forEach((t) => { if (!t.tema) t.tema = temaDe(t); });

// ----- Iconos del vocabulario (iconos.js + carpeta iconos/) -----
// Devuelve el HTML de la imagen de una palabra, o "" si no tiene icono.
// jp = palabra en japonés, es = su traducción. En ICONOS cada clave es "japonés|español".
function iconoDe(jp, es) {
  if (typeof ICONOS === "undefined") return ""; // si falta iconos.js, la app funciona igual, sin dibujos
  let codigo = ICONOS[jp + "|" + es]; // 1) búsqueda exacta (lo normal en las tarjetas)
  if (!codigo) {
    // 2) En el test la traducción puede ser más corta ("Pez" en vez de "Pescado, pez"):
    //    miramos las claves de esa palabra japonesa cuyo español contenga esa traducción.
    const claves = Object.keys(ICONOS).filter((k) => k.startsWith(jp + "|"));
    const parecidas = claves.filter((k) => k.toLowerCase().includes(es.toLowerCase()));
    // Solo lo usamos si no hay duda (はな puede ser "nariz" o "flor": cada una tiene el suyo)
    const posibles = new Set((parecidas.length ? parecidas : claves).map((k) => ICONOS[k]));
    if (posibles.size === 1) codigo = [...posibles][0];
  }
  // alt="" porque el dibujo es decorativo: la palabra ya está escrita al lado
  return codigo ? `<img class="icono" src="iconos/${codigo}.svg" alt="">` : "";
}
// Los ejercicios de ordenar de la Práctica (practica.js) usan el mismo motor que la pestaña "Ordenar"
datos.practicaOrdenar = PRACTICA.p5.items;
datos.practicaOrdenar2 = PRACTICA.p7.items;

// ----- Configuración -----
// Valores iniciales. Para añadir un ajuste nuevo: ponlo aquí, úsalo donde haga falta
// y añade su control en la sección 12 (verConfiguracion).
const CONFIG_INICIAL = {
  test: {
    // ¿Se ve solo la pregunta hasta pulsar "Mostrar respuestas"? Vale para TODOS los ejercicios de elegir
    // respuesta: Test, Kanji en frases, los Repasos y la Práctica (ver opcionesHtml, sección 2)
    ocultarRespuestas: false,
    repetirFallos: true, // ¿se repiten las preguntas falladas?
    minEspera: 2,        // mínimo de preguntas que pasan antes de repetirla
    maxEspera: 4         // máximo (se elige un número al azar entre los dos, ambos incluidos)
  },
  kanji: {
    hasta: 44             // se preguntan los kanji de la lista (kanjis.js) hasta este número
  },
  lecturas: {             // ejercicio "Kanji en frases"
    cantidad: 10,         // frases por ronda
    repetirFallos: true,  // mismos ajustes de repetición que el test
    minEspera: 2,
    maxEspera: 4
  },
  practica: {             // pestaña "Práctica"
    parte: "p1",          // última parte elegida
    entrada: "mano",      // en los ejercicios de escribir en japonés: "mano" (con el dedo) o "teclado"
    repetirFallos: true,
    minEspera: 2,
    maxEspera: 4
  },
  tarjetas: {
    leerAlAparecer: false // ¿se lee la palabra en voz alta al aparecer cada tarjeta?
  },
  voz: {                  // voz japonesa que lee en voz alta (sección 10)
    nombre: "",           // nombre de la voz elegida; "" = la mejor que haya en el dispositivo
    velocidad: 0.9        // 1 = velocidad normal
  },
  traducir: {             // ejercicio "Traducir frases" (sección 10c)
    direccion: "mezcla",  // mezcla, aEspanol (de japonés a español) o aJapones
    origen: "todas",      // todas, clase, kanji o kanjiHasta (las de kanji hasta el número configurado)
    cantidad: 10,         // frases por ronda
    furigana: true,       // ¿se ve la lectura de los kanji en la pregunta?
    repetirFallos: true,
    minEspera: 2,
    maxEspera: 4
  },
  adjetivos: {            // "Frases con adjetivos"
    tipo: "mezcla",       // último tipo elegido: mezcla, simples, union, sustantivo o clase
    cantidad: 10,         // frases por ronda (también en "Frases con nombres" y "Frases con verbos")
    // Adjetivos DESMARCADOS en la lista de Configuración (no salen en los ejercicios).
    // Se guardan los quitados, no los elegidos: así un adjetivo nuevo de ejemplos.js entra solo.
    // Cada uno se guarda como "japonés|español", por ejemplo "あつい|Grueso"
    excluidos: [],
    // ¿Ya se han dejado marcados solo los adjetivos vistos en clase (ADJETIVOS_CLASE, en teoria.js)?
    // Se hace una sola vez; después mandan las casillas que marques tú.
    claseAplicada: false
  },
  nombres: {              // grupo "Nombres" (palabras de palabras.js)
    tipo: "mezcla",       // último tipo de "Frases con nombres": mezcla, basicas, existencia o clase
    excluidos: []         // nombres DESMARCADOS en "Elegir nombres" ("japonés|español")
  },
  verbos: {               // grupo "Verbos"
    tipo: "mezcla",       // último tipo de "Frases con verbos": mezcla, accion, hora, existencia o clase
    excluidos: [],        // verbos DESMARCADOS en "Elegir verbos" ("diccionario|raíz", por ejemplo "きる|きり")
    masuCantidad: 10      // preguntas por ronda en "Forma -masu"
  },
  teoria: {               // pestaña "Teoría": últimos filtros elegidos
    cat: "todas",         // categoría (ver CATEGORIAS_TEORIA en teoria.js) o "todas"
    fecha: "todas",       // fecha de una clase ("2026-09-09") o "todas"
    vista: "apuntes",     // pestaña abierta: apuntes o resumenes
    resumen: "numeros"    // última sección de Resúmenes: numeros o contadores (resumenes.js)
  },
  juegos: {               // menú "Juegos" (juegos.js). Lo último elegido en los desplegables de cada juego
    cantidad: 10,         // preguntas por ronda
    entrada: "teclado",   // para contestar en hiragana: "teclado" (el japonés) o "mano" (con el dedo)
    nivelCifras: "999",   // Cifras en hiragana: 99, 999, 9999 o 999999
    modoLecturas: "ficha", // Un número, muchas lecturas: ficha, mezclado o todos
    modoReloj: "mezcla",  // El reloj: mezcla, leer o poner
    nivelReloj: "media",  // El reloj: punto, media, cinco o menos
    momentoReloj: "mezcla", // El reloj, momento del día: mezcla, partes (あさ, ひる, よる), ampm (ごぜん, ごご) o no
    tipoCestas: "grupos", // Las cestas: grupos, aruiru, adjetivos o verbos
    eto: ""               // La carrera del えと: tu animal
  },
  unoDeCuatro: {          // juego "Uno de cuatro"
    segundos: 5           // tiempo para contestar cada palabra
  },
  ordenarAleatorio: {
    cantidad: 15,         // cuántas frases se generan cada vez que se abre la pestaña
    categoria: "aleatorio" // último tipo de frase elegido (aleatorio, numeros, basica, existencia, enumeraciones)
  }
};
let config = cargarConfig();
// A diferencia de los ejercicios, la configuración sí se guarda en el navegador (localStorage)
function cargarConfig() {
  const c = structuredClone(CONFIG_INICIAL);
  try {
    const guardada = JSON.parse(localStorage.getItem("japones-config"));
    // Para cada bloque (test, lecturas...) lo guardado manda sobre lo inicial
    if (guardada) for (const clave in c) Object.assign(c[clave], guardada[clave]);
  } catch (e) { /* si no se puede leer, se usan los valores iniciales */ }
  return c;
}
function guardarConfig() {
  try { localStorage.setItem("japones-config", JSON.stringify(config)); } catch (e) { /* sin almacenamiento */ }
}

// ----- Progreso del usuario (se guarda en Firebase, ver la sección 13) -----
// progreso = { unir: { clave: "ok" | "mal" }, huecos: {...}, ordenar: {...} }
// Cada ejercicio se identifica por una clave sacada de su texto, no por su posición en la lista:
// así, aunque edites ejemplos.js, los resultados ya guardados siguen en su sitio.
let progreso = {};
const claveDe = (texto) => { // convierte un texto en una clave corta (hash djb2)
  let h = 5381;
  for (const c of texto) h = ((h << 5) + h + c.codePointAt(0)) | 0;
  return (h >>> 0).toString(36);
};
// Texto que identifica a cada ejercicio. El ordenar aleatorio no se guarda: sus frases cambian cada vez.
function textoClave(tipo, e) {
  return tipo === "unir" ? e.titulo : tipo === "huecos" ? e.frase : tipo === "ordenar" ? e.es : null;
}
function estadoGuardado(tipo, e) {
  const texto = textoClave(tipo, e);
  return texto && progreso[tipo] ? progreso[tipo][claveDe(texto)] : undefined;
}
// Tarjetas marcadas con ★ para repasarlas. También se guardan en Firebase: { clave: true | false }
let marcadas = {};
// Histórico de partidas de los juegos como "Uno de cuatro" (ver guardarPartida, sección 13).
// Es una lista de { fecha, juego, categoria, palabras, aciertos, fallos, fallosTiempo, segundos, segundosPorPalabra }
let historial = [];
// Calendario (calendario.js): lo practicado cada día y las entradas propias. También se guardan en Firebase.
let actividad = {};
let entradasCalendario = {};
const claveTarjeta = (t) => claveDe(t.anverso + "|" + t.reverso);
const estaMarcada = (t) => marcadas[claveTarjeta(t)] === true;

// ================= 2. UTILIDADES =================
const app = document.querySelector("#app");
const $ = (selector) => app.querySelector(selector); // atajo para buscar dentro de #app

// Evita que lo que escribes se interprete como HTML (seguridad básica)
function esc(t) {
  return String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// Baraja una lista (algoritmo Fisher-Yates) sin modificar la original
function mezclar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Número entero al azar entre min y max, ambos incluidos
function aleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
// ----- Categorías también en hiragana -----
// conHiragana("Lugares y edificios") → "Lugares (ところ) y edificios". Las palabras están en CATEGORIAS_HIRAGANA
// (palabras.js). Solo cambia lo que se VE: por dentro las categorías se siguen llamando igual, porque su nombre
// sirve para buscar las preguntas y para guardar tu progreso en Firebase.
function conHiragana(texto) {
  CATEGORIAS_HIRAGANA.forEach(([es, jp]) => {
    // \p{L} = cualquier letra: así "casa" no se encuentra dentro de otra palabra más larga (lleva dos barras
    // porque va dentro de un texto). "i" = da igual mayúscula o minúscula. $1 = la palabra encontrada
    texto = texto.replace(new RegExp(`(?<!\\p{L})(${es})(?!\\p{L})`, "iu"), `$1 (${jp})`);
  });
  return texto.replace(/\) \((\d+)\)$/, ") · $1"); // "(けいようし) (34)" → "(けいようし) · 34"
}
// ----- Opciones de respuesta (test, kanji en frases, repasos, práctica) -----
// Todos usan el mismo ajuste: config.test.ocultarRespuestas. Si está activado, primero solo se ve la
// pregunta y un botón "Mostrar respuestas"; así te obligas a pensar la respuesta antes de verlas.
// Devuelve el HTML del botón (si hace falta) y de los botones de respuesta (clase "op").
// Al final siempre hay un botón "No lo sé": como su texto nunca es la respuesta correcta, cada ejercicio
// lo trata como un fallo (se marca, se enseña la solución y la pregunta se repite si toca), sin tener que
// cambiar nada en ellos. Sirve para no contestar al azar cuando no lo sabes.
const NO_LO_SE = "No lo sé";
function opcionesHtml(opciones) {
  const ocultar = config.test.ocultarRespuestas;
  return `${ocultar ? `<button id="ver" class="ver-opciones">Mostrar respuestas</button>` : ""}
    <div class="opciones" ${ocultar ? "hidden" : ""}>${opciones.map((o) => `<button class="op">${esc(o)}</button>`).join("")}
      <button class="op no-lo-se">${NO_LO_SE}</button></div>`;
}
// Conecta el botón "Mostrar respuestas" (si lo hay): lo esconde y enseña las opciones
function conectarVerOpciones() {
  const ver = $("#ver");
  if (!ver) return;
  ver.onclick = () => { ver.hidden = true; $(".opciones").hidden = false; app.querySelector(".op").focus(); };
  ver.focus();
}
// Enseña una frase ya resuelta como en "Traducir frases": un recuadro por palabra, que abre su ficha.
// Se usa en todos los ejercicios con frases al mostrar la solución; en uno nuevo basta con llamarla.
//   caja: elemento donde se pone   jp: la frase en japonés (puede llevar los [corchetes] de los huecos),
//       o sus trozos si ya está separada (frasesTraducir)
//   es: su traducción, para elegir bien entre palabras que se escriben igual   verEs: enseñarla también
function ponerSolucion(caja, jp, es = "", verEs = false) {
  const trozos = typeof jp === "string" ? Palabras.separarLibre(jp, es) : jp;
  Palabras.fraseEnPantalla(Palabras.lectura(trozos)); // para que las fichas no la pongan de ejemplo
  caja.innerHTML = `${verEs && es ? `<p class="tr-solucion">${esc(es)}</p>` : ""}
    <div class="tr-palabras" lang="ja">${Palabras.html(trozos, { recuadros: true })}</div>
    ${trozos.some((t) => t.p) ? `<p class="prog">Toca una palabra para ver su ficha.</p>` : ""}
    <div class="fila"><button type="button" class="tr-oir" aria-label="Escuchar la frase" title="Escuchar">🔊</button>
      <button type="button" class="tr-lento" aria-label="Escuchar despacio" title="Escuchar despacio">🐢</button></div>`;
  caja.hidden = false;
  Palabras.enlazar(caja.querySelector(".tr-palabras"), trozos);
  caja.querySelector(".tr-oir").onclick = () => hablar(Palabras.paraVoz(trozos), false);
  caja.querySelector(".tr-lento").onclick = () => hablar(Palabras.paraVoz(trozos), true);
}
function vacio() {
  app.innerHTML = `<p class="aviso">Aún no hay ejercicios de este tipo. Añade alguno en el archivo ejemplos.js.</p>`;
}
// ----- Sesión de práctica (para los ejercicios de unir y de huecos) -----
// Al entrar en una sección se crea una "sesión": un orden aleatorio de los ejercicios y
// una anotación de cuáles has terminado y cómo ("ok" = todo bien, "mal" = con fallos).
// Al crearla se cargan los resultados guardados del usuario; cada resultado nuevo se guarda en Firebase.
const sesion = {};
function nuevaSesion(tipo) {
  const resultado = {};
  datos[tipo].forEach((e, i) => { const estado = estadoGuardado(tipo, e); if (estado) resultado[i] = estado; });
  sesion[tipo] = { orden: mezclar(datos[tipo].map((_, i) => i)), resultado };
}
const MARCAS = { ok: "✅ ", mal: "❌ " };

// Barra con botón anterior, desplegable y botón siguiente.
// "pos" es la posición dentro del orden aleatorio; "nombre" da el texto de cada opción.
function barraHtml(tipo, nombre, pos) {
  const s = sesion[tipo];
  const opciones = s.orden.map((idx, p) => {
    const estado = s.resultado[idx] || "";
    const texto = nombre(datos[tipo][idx], idx);
    return `<option value="${p}" class="${estado}" data-nombre="${esc(texto)}" ${p === pos ? "selected" : ""}>${MARCAS[estado] || ""}${esc(texto)}</option>`;
  }).join("");
  return `<div class="barra">
    <button id="prev" aria-label="Ejercicio anterior">←</button>
    <select id="sel" aria-label="Elegir ejercicio">${opciones}</select>
    <button id="next" aria-label="Ejercicio siguiente">→</button></div>`;
}
// Conecta la barra: "ver" es la función que dibuja un ejercicio a partir de su posición
function conectarBarra(tipo, pos, ver) {
  const n = sesion[tipo].orden.length;
  $("#sel").onchange = (e) => ver(Number(e.target.value));
  $("#prev").onclick = () => ver((pos - 1 + n) % n); // al llegar al principio, salta al final
  $("#next").onclick = () => ver((pos + 1) % n);     // al llegar al final, vuelve al principio
}
// Anota el resultado y actualiza la opción del desplegable sin recargar el ejercicio.
// "detalle" es opcional: { aciertos, fallos } dentro del ejercicio (lo usa Unir)
function anotarResultado(tipo, pos, estado, detalle) {
  const s = sesion[tipo];
  s.resultado[s.orden[pos]] = estado;
  guardarResultado(tipo, datos[tipo][s.orden[pos]], estado); // se guarda en Firebase
  registrarActividad(tipo.startsWith("practica") ? "practica" : tipo, estado === "ok", 1, detalle); // para el calendario
  const opcion = $("#sel").options[pos];
  opcion.className = estado;
  opcion.textContent = MARCAS[estado] + opcion.dataset.nombre;
}

// ----- Kanji: preguntas y tarjetas calculadas a partir de kanjis.js -----
// Solo se usan los kanji hasta el número elegido en Configuración (config.kanji.hasta).
const hiraAKata = (t) => t.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const kataAHira = (t) => t.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const kanjiActivos = () => KANJIS.slice(0, Math.min(config.kanji.hasta, KANJIS.length));
const lecturasOn = (x) => x.on.map(kataAHira);            // "スイ" -> "すい"
const lecturasKun = (x) => x.kun.map((l) => l.split("・")[0]); // "み・る" -> "み" (la raíz, sin la terminación)
const todasOn = new Set(KANJIS.flatMap(lecturasOn));
const todasKun = new Set(KANJIS.flatMap(lecturasKun));
const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)];
// Hasta "n" valores distintos de "candidatos" que no estén en "prohibidos" (en orden aleatorio)
const distractores = (candidatos, prohibidos, n = 3) =>
  mezclar([...new Set(candidatos)].filter((c) => !prohibidos.includes(c))).slice(0, n);

function preguntasKanji() {
  const ks = kanjiActivos();
  const pool = ks.length >= 6 ? ks : KANJIS; // si hay pocos kanji, los distractores salen de toda la lista
  const palabras = (t) => t.toLowerCase().split(/[,/\s]+/).filter(Boolean);
  const lista = [];
  ks.forEach((x) => {
    // Significados que no compartan ninguna palabra con el correcto (para que no haya dos respuestas posibles)
    const propias = palabras(x.es);
    const otros = pool.filter((y) => y !== x && !palabras(y.es).some((w) => propias.includes(w)));
    lista.push({ pregunta: `¿Qué significa ${x.k}?`, correcta: x.es,
      incorrectas: distractores(otros.map((y) => y.es), [x.es]), kanji: x, tema: "Kanji" });
    lista.push({ pregunta: `¿Qué kanji (かんじ) significa «${x.es}»?`, correcta: x.k,
      incorrectas: distractores(otros.map((y) => y.k), [x.k]), kanji: x, tema: "Kanji" });
    if (x.on.length) lista.push(preguntaOnKun(x, "on", pool));
    if (x.kun.length) lista.push(preguntaOnKun(x, "kun", pool));
  });
  return lista;
}
// Pregunta por las lecturas de un kanji. tipo = "on" o "kun"; pool = kanji de los que salen las lecturas ajenas.
// Entre las opciones están TODAS las lecturas del kanji, las on y las kun, para que haya que distinguirlas.
// Todas se escriben igual, para que la escritura no delate cuáles son: en katakana si se pregunta por las on y
// en hiragana si se pregunta por las kun. Por lo mismo, van sin el "・". Por dentro se comparan en hiragana.
const lecturaSinPistas = (l) => kataAHira(l).replace("・", ""); // "スイ" -> "すい", "み・る" -> "みる"
function preguntaOnKun(x, tipo, pool) {
  const otroTipo = tipo === "on" ? "kun" : "on";
  const correctas = x[tipo].map(lecturaSinPistas);
  const propias = x[otroTipo].map(lecturaSinPistas); // lecturas del mismo kanji, pero del otro tipo
  // Lecturas de otros kanji que no se pueden usar, porque también valdrían para este: las suyas y sus raíces
  // ("み" de み・る)
  const prohibidas = [...correctas, ...propias, ...lecturasOn(x), ...lecturasKun(x)];
  const ajenas = (t) => distractores(pool.flatMap((y) => y[t])
    .filter((l) => !prohibidas.includes(kataAHira(l.split("・")[0]))).map(lecturaSinPistas), prohibidas, 4);
  // Las ajenas se cogen por turnos, una de cada tipo: así el tipo por sí solo tampoco da la respuesta
  const delTipo = ajenas(tipo), delOtro = ajenas(otroTipo);
  const turnos = [...new Set(delTipo.flatMap((l, n) => [l, delOtro[n]]).filter(Boolean))];
  // Mínimo de opciones: 4 si hay una sola respuesta y 6 si hay varias. Siempre hay al menos 2 ajenas.
  const minimo = correctas.length > 1 ? 6 : 4;
  const cuantas = Math.max(2, minimo - correctas.length - propias.length);
  const pregunta = correctas.length > 1 ? `¿Cuáles son las ${correctas.length} lecturas ${tipo}'yomi de ${x.k}?`
    : `¿Cuál es la lectura ${tipo}'yomi de ${x.k}?`;
  const escribir = (l) => (tipo === "on" ? hiraAKata(l) : l); // "ひ" -> "ヒ" si se pregunta por las on
  // "correctas" (una lista) avisa al test de que puede haber que marcar varias; "kanji" es para enseñar su ficha,
  // y "lecturas", para enseñar todas las del kanji al contestar
  return { pregunta, correctas: correctas.map(escribir), incorrectas: [...propias, ...turnos.slice(0, cuantas)].map(escribir),
    kanji: x, lecturas: true, tema: "Kanji" };
}
// ----- Grupos de palabras: todos los adjetivos, nombres o verbos juntos (test, tarjetas y unir) -----
// Se usan las palabras marcadas en Configuración ("Elegir adjetivos", "Elegir nombres", "Elegir verbos").
// Las listas están en la sección 9b (adjetivos) y 9d (nombres y verbos).
const NOMBRE_GRUPO_ADJ = "Todos los adjetivos";
// Grupos que salen en el test y en las tarjetas: [valor del desplegable, texto, función que da las palabras marcadas]
const GRUPOS_PALABRAS = [
  ["adjetivos", NOMBRE_GRUPO_ADJ, () => adjetivosActivos()],
  ["nombres", "Todos los nombres", () => palabrasActivas("nombres")],
  ["verbos", "Todos los verbos", () => palabrasActivas("verbos")]
];
const grupoPalabras = (valor) => GRUPOS_PALABRAS.find((g) => g[0] === valor);
// Preguntas de test: "¿Qué significa あおい?" y "¿Cómo se dice «Azul»?" de cada palabra.
// "activas" son las palabras marcadas, "todas" la lista entera (de ahí salen las respuestas erróneas).
function preguntasPalabras(activas, todas, tema) {
  const lista = [];
  activas.forEach((a) => {
    // Las respuestas erróneas no pueden ser válidas también (misma palabra o significado parecido)
    const propias = palabrasDe(a.es);
    const otros = todas.filter((o) => o.jp !== a.jp && o.es !== a.es && !palabrasDe(o.es).some((w) => propias.includes(w)));
    lista.push({ pregunta: `¿Qué significa ${a.jp}?`, correcta: a.es,
      incorrectas: distractores(otros.map((o) => o.es), [a.es]), tema });
    lista.push({ pregunta: `¿Cómo se dice «${a.es}»?`, correcta: a.jp,
      incorrectas: distractores(otros.map((o) => o.jp), [a.jp]), tema });
  });
  return lista;
}
// Preguntas de un grupo ("adjetivos", "nombres" o "verbos")
function preguntasDeGrupo(valor) {
  const [, titulo, activas] = grupoPalabras(valor);
  const todas = valor === "adjetivos" ? listaAdjetivos() : PALABRAS[valor].lista();
  return preguntasPalabras(activas(), todas, titulo);
}
// Tarjetas: si la palabra ya tiene tarjeta en ejemplos.js se usa esa (así conserva su ★ y su dibujo);
// si no, se crea una. Detrás: el significado y el dato extra (tipo de adjetivo, grupo y forma ます del verbo).
function tarjetasDeGrupo(valor) {
  const [, titulo, activas] = grupoPalabras(valor);
  return activas().map((a) => {
    const info = valor === "adjetivos" ? NOMBRE_TIPO_ADJ[a.tipo].toLowerCase() : a.info;
    return datos.tarjetas.find((t) => t.anverso === a.jp && t.reverso.toLowerCase().startsWith(a.es.toLowerCase()))
      || { anverso: a.jp, reverso: `${a.es}${info ? ` · ${info}` : ""}`, kanji: a.kanji, tema: titulo };
  });
}
// Unir: un ejercicio más, al final de la lista, con todos los adjetivos y otro con todos los verbos
// (los nombres son demasiados para unir). Se rehacen cada vez que se abre Unir, por si has cambiado los marcados.
function prepararUnirPalabras() {
  const sinViejos = datos.unir.filter((u) => !u.deGrupo);
  datos.unir.length = 0;
  datos.unir.push(...sinViejos);
  [["Todos los adjetivos", adjetivosActivos()], ["Todos los verbos", palabrasActivas("verbos")]].forEach(([titulo, lista]) => {
    // きる e いる son dos verbos cada uno: para distinguirlos se añade su forma ます ("きる (きります)")
    const repetida = (a) => lista.filter((b) => b.jp === a.jp).length > 1;
    const pares = lista.map((a) => [repetida(a) && a.raiz ? `${a.jp} (${a.raiz}ます)` : a.jp, a.es, a.kanji]);
    if (pares.length >= 2) datos.unir.push({ titulo: `${titulo} (${pares.length})`, pares, deGrupo: true });
  });
}

// Una tarjeta por kanji: delante el kanji; detrás el significado y las lecturas
const tarjetasKanji = () => kanjiActivos().map((x) => ({
  anverso: x.k,
  reverso: `${x.es}\nOn: ${x.on.join("、") || "—"}\nKun: ${x.kun.join("、") || "—"}`,
  tema: "Kanji"
}));

// ================= 3. TIPO 1: TEST (pregunta y varias respuestas) =================
// Si está activado en Configuración, una pregunta fallada se repite tras un número al azar
// de preguntas (entre el mínimo y el máximo configurados) y así hasta que la aciertes.
// Una pregunta tiene una respuesta ("correcta") o una lista de ellas ("correctas", en las lecturas de kanji).
// Con una sola, se contesta al tocarla; con varias, se marcan todas y se pulsa "Contestar".
// "grupo" puede ser "todo", "50", "100" (preguntas al azar), "kanji", "kanjiExtendido" o el nombre de un tema.
function verTest(grupo = "todo") {
  if (!datos.test.length) return vacio();
  const { repetirFallos, minEspera, maxEspera } = config.test; // ajustes de la sección Configuración
  const temas = listaDeTemas(datos.test);
  if (!["todo", "50", "100", "kanji", "kanjiExtendido"].includes(grupo) && !grupoPalabras(grupo) && !temas.includes(grupo)) grupo = "todo";
  const delTema = (q) => q.tema || "Sin tema";
  const baraja = mezclar(datos.test); // todas las preguntas, en orden aleatorio
  // Cola de preguntas del grupo elegido: aquí se van metiendo las falladas
  const deKanji = preguntasKanji(); // preguntas de kanji (hasta el número elegido en Configuración)
  // Kanji extendido: las de kanji y además las de palabras con esos kanji (kanji-extendido.js)
  // Todos los adjetivos, nombres o verbos marcados, juntos: { adjetivos: [...], nombres: [...], verbos: [...] }
  const dePalabras = Object.fromEntries(GRUPOS_PALABRAS.map(([valor]) => [valor, preguntasDeGrupo(valor)]));
  const lista = grupo === "kanji" ? mezclar(deKanji) : grupo === "kanjiExtendido" ? mezclar([...deKanji, ...KanjiExtendido.preguntas()])
    : dePalabras[grupo] ? mezclar(dePalabras[grupo]) : (grupo === "50" || grupo === "100") ? baraja.slice(0, Number(grupo))
    : grupo === "todo" ? baraja : baraja.filter((q) => delTema(q) === grupo);
  const total = lista.length; // se calcula ahora, antes de añadir repeticiones

  // Desplegable de grupos. Las opciones de 50 y 100 solo salen si hay más preguntas que eso.
  const opcion = (valor, texto) => `<option value="${esc(valor)}" ${valor === grupo ? "selected" : ""}>${esc(texto)}</option>`;
  const selector = () => `<select id="grupo" aria-label="Grupo de preguntas">
    ${opcion("todo", `Todas (${datos.test.length})`)}
    ${datos.test.length > 50 ? opcion("50", "50 preguntas al azar") : ""}
    ${datos.test.length > 100 ? opcion("100", "100 preguntas al azar") : ""}
    ${opcion("kanji", `${conHiragana("Kanji")}, hasta el ${config.kanji.hasta} · ${deKanji.length}`)}
    ${opcion("kanjiExtendido", `${conHiragana("Kanji")} extendido, hasta el ${config.kanji.hasta} · ${deKanji.length + KanjiExtendido.cuantas()}`)}
    ${GRUPOS_PALABRAS.map(([valor, texto]) => opcion(valor, `${conHiragana(texto)} · ${dePalabras[valor].length}`)).join("")}
    ${temas.map((t) => opcion(t, `${conHiragana(t)} · ${datos.test.filter((q) => delTema(q) === t).length}`)).join("")}</select>`;
  const conectarGrupo = () => { $("#grupo").onchange = (e) => verTest(e.target.value); }; // cambia de grupo y empieza de nuevo
  const vistas = new Set();          // preguntas que ya has contestado al menos una vez
  let i = 0, puntos = 0, repasos = 0; // posición actual, aciertos a la primera, repeticiones

  function mostrar() {
    // Si ya no quedan preguntas en la cola, enseñamos el resultado
    if (i >= lista.length) {
      app.innerHTML = `${selector()}<h2>Resultado</h2>
        <p class="grande">${puntos} / ${total}</p>
        <p class="aviso">Aciertos a la primera.${repetirFallos ? ` Veces que se ha repetido una pregunta por fallarla: ${repasos}.` : ""}</p>
        <button id="rep">Repetir test</button>`;
      conectarGrupo();
      $("#rep").onclick = () => verTest(grupo);
      return;
    }
    const p = lista[i];
    const esRepaso = vistas.has(p); // true si es una pregunta que ya habías fallado
    const correctas = p.correctas || [p.correcta]; // siempre una lista, aunque solo haya una
    const varias = correctas.length > 1;
    const opciones = mezclar([...correctas, ...p.incorrectas]); // "..." = desplegar la lista
    app.innerHTML = `
      ${selector()}
      <p class="prog">${esRepaso ? "Repaso de una pregunta fallada" : `Pregunta ${vistas.size + 1} de ${total}`}</p>
      <h2>${esc(p.pregunta)}</h2>
      ${varias ? `<p class="aviso">Hay ${correctas.length} respuestas correctas: márcalas todas y pulsa Contestar.</p>` : ""}
      ${opcionesHtml(opciones)}
      ${varias ? `<button id="contestar" class="contestar" disabled></button>` : ""}
      <p id="fb" class="fb"></p>
      <div id="solucion" class="solucion" hidden></div>
      <button id="sig" hidden>Siguiente</button>
      <button id="ficha" hidden>📖 Ficha del kanji</button>`;

    conectarGrupo();
    conectarVerOpciones(); // si está activado, primero solo la pregunta (botón "Mostrar respuestas")
    const botones = [...app.querySelectorAll(".op")];
    // Corrige la pregunta. "elegidos" son los botones marcados (uno solo, si solo hay una respuesta)
    const corregir = (elegidos) => {
      // Está bien si se han elegido todas las correctas y ninguna más
      const acierto = elegidos.length === correctas.length && elegidos.every((b) => correctas.includes(b.textContent));
      registrarActividad("test", acierto); // para el calendario
      // La puntuación solo cuenta el primer intento de cada pregunta
      if (!esRepaso) {
        vistas.add(p);
        if (acierto) puntos++;
      }
      // Bloqueamos todos los botones y coloreamos la solución (en rojo, lo elegido que no era)
      botones.forEach((b) => {
        b.disabled = true;
        if (correctas.includes(b.textContent)) b.classList.add("ok");
        else if (elegidos.includes(b)) b.classList.add("mal");
      });
      if (varias) {
        $("#contestar").hidden = true;
        // Correctas que no se habían marcado: se dice con palabras, no solo con el color
        if (!elegidos.some((b) => b.classList.contains("no-lo-se")))
          botones.filter((b) => b.classList.contains("ok") && !elegidos.includes(b)).forEach((b) => b.classList.add("faltaba"));
      }
      // Al contestar sale el dibujo de la palabra (si tiene). Se sacan el japonés y el español
      // de la pregunta: "¿Qué significa さかな?" → さかな / correcta; "¿Cómo se dice «gato»?" → correcta / gato
      const sig = p.pregunta.match(/¿Qué significa (.+)\?/), dice = p.pregunta.match(/«(.+)»/);
      const dibujo = p.palabra ? (SIN_DIBUJO.includes(p.palabra.k) ? "" : iconoDe(p.palabra.jp, p.palabra.es))
        : sig ? iconoDe(sig[1], p.correcta) : dice ? iconoDe(p.correcta, dice[1]) : "";
      if (dibujo) $("#fb").insertAdjacentHTML("beforebegin", `<p class="dibujo">${dibujo}</p>`);
      // Si se pregunta por una frase (lleva espacios: これは なんですか), se puede ver palabra a palabra
      const frase = sig ? sig[1] : dice ? p.correcta : "";
      if (frase.includes(" ")) ponerSolucion($("#solucion"), frase, sig ? p.correcta : dice[1]);
      if (acierto) {
        $("#fb").textContent = "¡Correcto!";
      } else {
        if (repetirFallos) {
          // Cuántas preguntas pasan antes de repetirla: es una sorpresa, no se le dice al usuario
          const espera = aleatorio(minEspera, maxEspera);
          // splice(posición, 0, p) mete p en la cola sin borrar nada
          // (si la posición pasa del final, la añade al final)
          lista.splice(i + 1 + espera, 0, p);
          repasos++;
        }
        $("#fb").textContent = `Incorrecto. Esta pregunta ${repetirFallos ? "se repetirá" : "no se repetirá"}.`;
      }
      // Lecturas de un kanji: se enseñan todas como en los apuntes (on en katakana, kun con su "・")
      if (p.lecturas) {
        const x = p.kanji;
        $("#solucion").innerHTML = `<span lang="ja">${esc(x.k)}</span>: ${esc(x.es)} · on ${esc(x.on.join("、") || "—")} · kun ${esc(x.kun.join("、") || "—")}`;
        $("#solucion").hidden = false;
      }
      // Kanji extendido: la palabra entera, con su lectura, y botón para oírla. Cada kanji se puede tocar para abrir su ficha
      if (p.palabra) {
        const w = p.palabra;
        $("#solucion").innerHTML = `<span lang="ja">${esc(w.k)}（${esc(w.jp)}）</span>: ${esc(w.es)}
          <button type="button" class="oir-palabra" aria-label="Escuchar la palabra" title="Escuchar">🔊</button>
          <p class="prog">Toca un kanji para ver su ficha.</p>`;
        $("#solucion").hidden = false;
        $("#solucion .oir-palabra").onclick = () => hablar(w.jp, false);
        FichaKanji.enlazar($("#solucion"));
      }
      // En todas las preguntas de kanji: botón para abrir su ficha (no sale antes, porque daría la respuesta)
      if (p.kanji) {
        $("#ficha").hidden = false;
        $("#ficha").onclick = () => FichaKanji.abrir(p.kanji.k);
      }
      $("#sig").hidden = false;
    };
    // Con varias respuestas, tocar una opción la marca o la desmarca, y el botón dice cuántas llevas.
    // Solo se puede contestar con el número justo marcado.
    const marcados = () => botones.filter((b) => b.classList.contains("marcada"));
    const contarMarcadas = () => {
      const n = marcados().length;
      $("#contestar").disabled = n !== correctas.length;
      $("#contestar").textContent = `Contestar (${n} de ${correctas.length})${n > correctas.length ? ": sobran" : ""}`;
    };
    botones.forEach((boton) => {
      // "No lo sé" contesta siempre al momento
      if (!varias || boton.classList.contains("no-lo-se")) {
        boton.onclick = () => { marcados().forEach((b) => b.classList.remove("marcada")); corregir([boton]); };
        return;
      }
      boton.setAttribute("aria-pressed", "false"); // para los lectores de pantalla: botón que se queda pulsado
      boton.onclick = () => {
        boton.setAttribute("aria-pressed", String(boton.classList.toggle("marcada")));
        contarMarcadas();
      };
    });
    if (varias) {
      contarMarcadas();
      $("#contestar").onclick = () => corregir(marcados());
      // Con "Mostrar respuestas" activado, el botón Contestar aparece junto con las opciones
      const ver = $("#ver");
      if (ver) { $("#contestar").hidden = true; ver.addEventListener("click", () => { $("#contestar").hidden = false; }); }
    }
    $("#sig").onclick = () => { i++; mostrar(); };
  }
  mostrar();
}

// ================= 4. TIPO 2: TARJETAS DE ESTUDIO =================
// Cada tarjeta tiene un "tema": los mismos nombres que los ejercicios de unir.
// Devuelve los temas que aparecen en una lista (tarjetas, preguntas...), en el orden
// de los ejercicios de unir. Sirve para las tarjetas y para el test.
function listaDeTemas(items) {
  const usados = new Set(items.map((t) => t.tema || "Sin tema"));
  const temas = datos.unir.map((u) => u.titulo).filter((t) => usados.has(t));
  usados.forEach((t) => { if (!temas.includes(t)) temas.push(t); }); // temas propios
  return temas;
}

function verTarjetas(tema = "todo") { // "todo", "marcadas" (las que tienen ★) o el nombre de un tema
  if (!datos.tarjetas.length) return vacio();
  const temas = listaDeTemas(datos.tarjetas);
  // Las marcas se guardan en Firebase: sin usuario o sin conexión no hay marcas ni grupo "Para repasar"
  const hayMarcas = puedeGuardar();
  if (tema === "marcadas" && !hayMarcas) tema = "todo";
  if (!["todo", "marcadas", "kanji"].includes(tema) && !grupoPalabras(tema) && !temas.includes(tema)) tema = "todo";
  const delTema = (t) => (t.tema || "Sin tema");
  const elegida = (t) => tema === "todo" || (tema === "marcadas" ? estaMarcada(t) : delTema(t) === tema);
  const deKanji = tarjetasKanji(); // una tarjeta por kanji, hasta el número elegido en Configuración
  // Todos los adjetivos, nombres o verbos marcados, juntos
  const dePalabras = Object.fromEntries(GRUPOS_PALABRAS.map(([valor]) => [valor, tarjetasDeGrupo(valor)]));
  const lista = tema === "kanji" ? mezclar(deKanji) : dePalabras[tema] ? mezclar(dePalabras[tema])
    : tema === "marcadas" ? mezclar([...datos.tarjetas, ...deKanji].filter(estaMarcada)) : mezclar(datos.tarjetas.filter(elegida));
  let i = 0, girada = false;
  const contadas = new Set(); // tarjetas ya anotadas en el calendario (cada una cuenta una vez, aunque vuelvas a ella)

  // Desplegable de grupos: se calcula cada vez para que el contador de marcadas esté al día
  const selector = () => {
    const opciones = temas.map((nombre) => {
      const cuantas = datos.tarjetas.filter((x) => delTema(x) === nombre).length;
      return `<option value="${esc(nombre)}" ${nombre === tema ? "selected" : ""}>${esc(conHiragana(nombre))} · ${cuantas}</option>`;
    }).join("");
    const nMarcadas = [...datos.tarjetas, ...deKanji].filter(estaMarcada).length;
    return `<select id="tema" aria-label="Tema de las tarjetas">
      <option value="todo" ${tema === "todo" ? "selected" : ""}>Todo (${datos.tarjetas.length})</option>
      ${hayMarcas ? `<option value="marcadas" ${tema === "marcadas" ? "selected" : ""}>★ Para repasar (${nMarcadas})</option>` : ""}
      <option value="kanji" ${tema === "kanji" ? "selected" : ""}>${conHiragana("Kanji")}, hasta el ${config.kanji.hasta} · ${deKanji.length}</option>
      ${GRUPOS_PALABRAS.map(([valor, texto]) =>
        `<option value="${valor}" ${tema === valor ? "selected" : ""}>${conHiragana(texto)} · ${dePalabras[valor].length}</option>`).join("")}
      ${opciones}</select>`;
  };
  if (!lista.length) { // por ejemplo, "Para repasar" cuando todavía no has marcado ninguna
    app.innerHTML = `${selector()}<p class="aviso">No hay tarjetas marcadas. Marca con ☆ las que quieras repasar y aparecerán aquí.</p>`;
    $("#tema").onchange = (e) => verTarjetas(e.target.value);
    return;
  }

  function mostrar(leer) { // leer = true cuando se llega a una tarjeta nueva (no al girarla)
    const t = lista[i];
    if (!contadas.has(t)) { contadas.add(t); registrarActividad("tarjetas"); }
    const marcada = estaMarcada(t);
    // Texto del lado que se está viendo, sin aclaraciones como "(animal)"
    const visible = (girada ? t.reverso : t.anverso).replace(/\s*\(.*\)\s*$/, "");
    // El botón de voz solo se activa si ese lado es solo japonés (hiragana, katakana o kanji)
    const sonido = "speechSynthesis" in window && /^[\u3040-\u30ff\u4e00-\u9fff\s、。]+$/.test(visible);
    // Botón "Ficha": en las tarjetas de kanji abre la del kanji (ficha-kanji.js); en las demás, la de la
    // palabra (ficha-palabra.js), si está en diccionario.js
    const esKanji = t.tema === "Kanji" && KANJIS.some((x) => x.k === t.anverso);
    const palabra = esKanji ? null : Palabras.deTarjeta(t);
    app.innerHTML = `
      ${selector()}
      <p class="prog">Tarjeta ${i + 1} de ${lista.length} · toca la tarjeta para girarla</p>
      <button class="tarjeta ${girada ? "reverso" : ""}">${girada ? iconoDe(t.anverso, t.reverso) : ""}${esc(girada ? t.reverso : t.anverso)}</button>
      <div class="fila">
        <button id="ant">← Anterior</button>
        <button id="oir" aria-label="Escuchar la palabra" title="Escuchar la palabra" ${sonido ? "" : 'style="visibility:hidden"'}>🔊</button>
        <button id="marca" aria-label="${marcada ? "Quitar de las tarjetas para repasar" : "Marcar para repasar"}"
          title="${marcada ? "Quitar de las tarjetas para repasar" : "Marcar para repasar"}" ${hayMarcas ? "" : "hidden"}>${marcada ? "★" : "☆"}</button>
        ${esKanji || palabra ? `<button id="ficha" title="Ver la ficha ${esKanji ? "del kanji" : "de la palabra"}">📖 Ficha</button>` : ""}
        <button id="sig">Siguiente →</button></div>`;
    $("#tema").onchange = (e) => verTarjetas(e.target.value); // cambia de grupo y vuelve a barajar
    if (esKanji) $("#ficha").onclick = () => FichaKanji.abrir(t.anverso);
    else if (palabra) $("#ficha").onclick = () => Palabras.abrir(palabra);
    $(".tarjeta").onclick = () => { girada = !girada; mostrar(); }; // clic = girar
    // El botón 🔊 está fuera de la tarjeta (un botón dentro de otro no es válido en HTML).
    // Si el lado visible no es japonés, el botón sigue ahí pero invisible, para que nada se mueva.
    $("#oir").onclick = () => hablar(visible, false);
    // ★ marca o desmarca la tarjeta (se guarda en Firebase) y se vuelve a dibujar la misma tarjeta
    $("#marca").onclick = () => { marcarTarjeta(t, !marcada); mostrar(); };
    // El operador % hace que al llegar al final vuelva al principio
    $("#ant").onclick = () => { i = (i - 1 + lista.length) % lista.length; girada = false; mostrar(true); };
    $("#sig").onclick = () => { i = (i + 1) % lista.length; girada = false; mostrar(true); };
    // Si está activado en Configuración, la palabra se lee sola al aparecer la tarjeta
    if (leer && sonido && config.tarjetas.leerAlAparecer) hablar(visible, false);
  }
  mostrar(true);
}

// ================= 5. TIPO 3: UNIR RESPUESTAS =================
// Duración de la animación en milisegundos (0 si el sistema pide "reducir movimiento")
const DURACION = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600;

// Baja palabras al "montón" de resueltas, con animación. Se usa la técnica FLIP:
//   F (First)  = anotar dónde está cada botón ANTES
//   L (Last)   = cambiar el orden real en el HTML y ver dónde queda DESPUÉS
//   I (Invert) = con transform, devolver cada botón visualmente a su sitio de antes
//   P (Play)   = quitar el transform con una transición: el botón se desliza a su nuevo sitio
// "movimientos" es una lista de [columna, [botones que bajan]]; "clase" es "ok" o "mal".
function bajarPalabras(movimientos, clase, alTerminar) {
  const todos = [...app.querySelectorAll(".item")];
  const antes = new Map(todos.map((b) => [b, b.getBoundingClientRect().top])); // F

  movimientos.forEach(([columna, botones]) => {
    // El montón de resueltas empieza en la primera ya resuelta (las nuevas van ENCIMA).
    // Si no hay ninguna (null), insertBefore coloca el botón al final.
    const primeraResuelta = columna.querySelector(".resuelto");
    botones.forEach((b) => {
      columna.insertBefore(b, primeraResuelta); // L
      b.disabled = true;
      b.classList.remove("sel");
      b.classList.add("resuelto", "moviendo", clase);
    });
  });

  todos.forEach((b) => { // I
    const desplazamiento = antes.get(b) - b.getBoundingClientRect().top;
    if (!desplazamiento) return;
    b.style.transition = "none";
    b.style.transform = `translateY(${desplazamiento}px)`;
  });
  void app.offsetHeight; // obliga al navegador a "fijar" la posición de partida
  todos.forEach((b) => { // P
    b.style.transition = `transform ${DURACION}ms ease`;
    b.style.transform = "";
  });

  // Cuando termina la animación: limpiar, mostrar las palabras que acaban de bajar y avisar
  setTimeout(() => {
    todos.forEach((b) => { b.style.transition = ""; b.classList.remove("moviendo"); });
    movimientos[0][1][0].scrollIntoView({ behavior: DURACION ? "smooth" : "auto", block: "center" });
    alTerminar();
  }, DURACION + 50);
}

function verUnir(pos = 0) {
  if (!datos.unir.length) return vacio();
  const ej = datos.unir[sesion.unir.orden[pos]];
  const total = ej.pares.length;
  // Cada elemento recuerda el número de su pareja (i): así sabemos si encajan
  const izq = ej.pares.map((p, i) => ({ t: p[0], i }));
  const der = mezclar(ej.pares.map((p, i) => ({ t: p[1], i })));
  const boton = (x, lado) => `<button class="item ${lado}" data-i="${x.i}">${esc(x.t)}</button>`;

  app.innerHTML = `
    ${barraHtml("unir", (e) => conHiragana(e.titulo), pos)}
    <h2>Une cada pareja</h2>
    <div class="marcador fila"><span id="marc">Aciertos: 0 de ${total}</span>
      <button id="rendirse">Ya no me sé más</button></div>
    <div class="columnas"><div id="col-izq">${izq.map((x) => boton(x, "izq")).join("")}</div>
    <div id="col-der">${der.map((x) => boton(x, "der")).join("")}</div></div>`;
  conectarBarra("unir", pos, verUnir);

  const colIzq = $("#col-izq"), colDer = $("#col-der"), marc = $("#marc"), rendirse = $("#rendirse");
  let elegido = null;   // botón de la izquierda seleccionado
  let ocupado = false;  // true mientras hay una animación en marcha (ignora clics)
  let aciertos = 0, resueltas = 0;

  function alTerminar() {
    ocupado = false;
    if (resueltas === total) {
      const fallos = total - aciertos; // parejas mal unidas y las que han quedado sin unir
      rendirse.hidden = true;
      marc.innerHTML = `¡Terminado! ✅ Aciertos: ${aciertos} · ❌ Fallos: ${fallos} <button id="rep">Repetir</button>`;
      marc.querySelector("#rep").onclick = () => verUnir(pos);
      anotarResultado("unir", pos, fallos ? "mal" : "ok", { aciertos, fallos });
    }
  }

  // "Ya no me sé más": las parejas que quedan sin unir bajan en rojo y cuentan como fallos
  rendirse.onclick = () => {
    if (ocupado || resueltas === total) return;
    ocupado = true;
    elegido = null;
    resueltas = total;
    const quedan = [...colIzq.querySelectorAll(".item:not(.resuelto)")];
    const parejas = quedan.map((b) => colDer.querySelector(`.der[data-i="${b.dataset.i}"]`)); // en el mismo orden: misma fila
    bajarPalabras([[colIzq, quedan], [colDer, parejas]], "mal", alTerminar);
  };

  app.querySelectorAll(".item").forEach((b) => {
    b.onclick = () => {
      if (ocupado || b.disabled) return;
      if (b.classList.contains("izq")) {
        app.querySelectorAll(".izq").forEach((x) => x.classList.remove("sel"));
        b.classList.add("sel");
        elegido = b;
        return;
      }
      if (!elegido) return; // hay que elegir primero una palabra de la izquierda
      ocupado = true;
      const a = elegido.dataset.i, c = b.dataset.i;
      if (a === c) { // acierto: bajan las dos palabras, en verde
        aciertos++; resueltas++;
        bajarPalabras([[colIzq, [elegido]], [colDer, [b]]], "ok", alTerminar);
      } else {       // fallo: bajan las dos elegidas y sus parejas verdaderas, en rojo
        resueltas += 2;
        const parejaDeLaIzq = colDer.querySelector(`.der[data-i="${a}"]`);
        const parejaDeLaDer = colIzq.querySelector(`.izq[data-i="${c}"]`);
        // Orden elegido para que cada pareja correcta quede en la misma fila
        bajarPalabras([[colIzq, [elegido, parejaDeLaDer]], [colDer, [parejaDeLaIzq, b]]], "mal", alTerminar);
      }
      elegido = null;
      marc.textContent = `Aciertos: ${aciertos} de ${total}`;
    };
  });
}

// ================= 6. TIPO 4: COMPLETAR HUECOS (arrastrar palabras) =================
// "tipo" es "huecos" (frases de ejemplos.js) o uno de los generados: "adjetivos" (adjetivos.js),
// "frasesNombres" o "frasesVerbos" (palabras.js). Los generados llevan arriba su cabecera (CABECERAS_HUECOS).
// Cualquier ejercicio de huecos nuevo debe usar esta función, para que funcione igual: "Comprobar" solo con todos
// los huecos rellenos, "No lo sé" (cuenta como fallo) y la solución con una ficha por palabra.
function verHuecos(pos = 0, tipo = "huecos") {
  if (!datos[tipo].length) return vacio();
  const ej = datos[tipo][sesion[tipo].orden[pos]];

  // split con paréntesis conserva los trozos "[...]": "私は[水]を" -> ["私は", "[水]", "を"]
  const trozos = ej.frase.split(/(\[.+?\])/);
  const respuestas = [];
  const fraseHtml = trozos.map((t) => {
    if (t.startsWith("[") && t.endsWith("]")) {
      const r = t.slice(1, -1);
      respuestas.push(r);
      return `<span class="hueco" data-resp="${esc(r)}"></span>`; // hueco vacío
    }
    return esc(t);
  }).join("");
  // Banco de palabras = respuestas correctas + distractores, mezcladas
  const palabras = mezclar([...respuestas, ...ej.extras]);

  const cabecera = CABECERAS_HUECOS[tipo]; // undefined en los huecos normales
  app.innerHTML = `
    ${cabecera ? cabecera.html() : ""}
    ${barraHtml(tipo, (e, i) => e.traduccion || "Ejercicio " + (i + 1), pos)}
    <h2>${cabecera ? cabecera.titulo : "Traduce la frase: arrastra cada palabra a su hueco"}</h2>
    <div class="frase">${fraseHtml}</div>
    <div class="banco">${palabras.map((p) => `<span class="palabra" draggable="true">${esc(p)}</span>`).join("")}</div>
    <div class="fila"><button id="comp" disabled title="Rellena todos los huecos para comprobar">Comprobar</button>
      <button id="no-se">${NO_LO_SE}</button><button id="reint">Reintentar</button></div>
    <p id="fb" class="fb" role="status"></p>
    <div id="solucion" class="solucion" hidden></div>`;
  conectarBarra(tipo, pos, (p) => verHuecos(p, tipo));
  if (cabecera) $("#tipo-frases").onchange = (e) => cabecera.abrir(e.target.value); // cambiar el tipo de frase

  const banco = $(".banco");
  let arrastrada = null; // palabra que se está arrastrando
  let elegida = null;    // palabra elegida con un clic (útil en el móvil, donde arrastrar falla)
  let terminado = false; // true cuando ya se ha enseñado la solución: no se mueve nada más

  // "Comprobar" solo se activa cuando no queda ningún hueco vacío. Se llama cada vez que se mueve una palabra.
  const revisar = () => { $("#comp").disabled = [...app.querySelectorAll(".hueco")].some((h) => !h.firstElementChild); };

  // Poner una palabra en un hueco; si ya había otra, vuelve al banco
  function colocar(hueco, palabra) {
    if (hueco.firstElementChild) banco.appendChild(hueco.firstElementChild);
    hueco.appendChild(palabra);
    palabra.classList.remove("sel");
    elegida = null;
    revisar();
  }

  app.querySelectorAll(".palabra").forEach((p) => {
    p.ondragstart = () => { arrastrada = p; };
    p.onclick = () => {
      if (terminado) return;
      if (p.parentElement !== banco) { banco.appendChild(p); revisar(); return; } // en un hueco: devolver
      if (elegida) elegida.classList.remove("sel");
      elegida = p; p.classList.add("sel");
    };
  });

  app.querySelectorAll(".hueco").forEach((h) => {
    // dragover debe cancelarse con preventDefault, si no el navegador no permite soltar
    h.ondragover = (e) => { e.preventDefault(); h.classList.add("sobre"); };
    h.ondragleave = () => h.classList.remove("sobre");
    h.ondrop = (e) => {
      e.preventDefault();
      h.classList.remove("sobre");
      if (arrastrada && !terminado) colocar(h, arrastrada);
    };
    h.onclick = () => { if (elegida && !terminado) colocar(h, elegida); }; // alternativa por clic
  });
  // Soltar en el banco también devuelve la palabra
  banco.ondragover = (e) => e.preventDefault();
  banco.ondrop = (e) => { e.preventDefault(); if (arrastrada && !terminado) { banco.appendChild(arrastrada); revisar(); } };

  // Corrige, enseña la solución y cierra el ejercicio. rendirse = true con "No lo sé": siempre cuenta como fallo
  function corregir(rendirse) {
    if (terminado) return;
    terminado = true;
    let bien = 0;
    app.querySelectorAll(".hueco").forEach((h) => {
      const ok = h.firstElementChild && h.firstElementChild.textContent === h.dataset.resp;
      h.classList.remove("ok", "mal");
      h.classList.add(ok ? "ok" : "mal");
      if (ok) bien++;
    });
    app.querySelectorAll(".palabra").forEach((p) => { p.draggable = false; p.classList.remove("sel"); });
    $("#comp").hidden = $("#no-se").hidden = true;
    anotarResultado(tipo, pos, !rendirse && bien === respuestas.length ? "ok" : "mal");
    $("#fb").textContent = rendirse ? "Cuenta como fallo. Esta es la solución:"
      : bien === respuestas.length ? "¡Correcto!" : `${bien} de ${respuestas.length} huecos correctos. La solución es:`;
    ponerSolucion($("#solucion"), ej.frase, ej.traduccion);
    $("#solucion").scrollIntoView({ block: "nearest" });
  }
  $("#comp").onclick = () => corregir(false);
  $("#no-se").onclick = () => corregir(true);
  $("#reint").onclick = () => verHuecos(pos, tipo);
}

// ================= 7. ORDENAR (forma la frase en japonés con palabras sueltas) =================
// Cada ejercicio da una frase en español y un montón de palabras: las correctas más
// "intrusos" (palabras del mismo tipo que no hay que usar). Usa la misma sesión de práctica
// que unir y huecos: orden aleatorio, botones anterior/siguiente y marcas ✅ / ❌.
// Tipos de frase del ordenar aleatorio: [valor, texto]. El valor es el nombre de la categoría en generador.js
const CATEGORIAS_ALEATORIO = [
  ["aleatorio", "Aleatorio (todo mezclado)"], ["numeros", "Números (かず): precios, cuántos hay"],
  ["basica", "Estructura básica"], ["existencia", "Frases con aru / iru"], ["enumeraciones", "Frases con enumeraciones"]
];
const selectorCategoria = () => `<select id="categoria" aria-label="Tipo de frase">${CATEGORIAS_ALEATORIO.map(([valor, texto]) =>
  `<option value="${valor}" ${valor === config.ordenarAleatorio.categoria ? "selected" : ""}>${texto}</option>`).join("")}</select>`;
// Genera frases nuevas del tipo elegido y empieza. Se llama al abrir la pestaña y al cambiar el tipo.
function abrirOrdenarAleatorio(categoria = config.ordenarAleatorio.categoria) {
  config.ordenarAleatorio.categoria = categoria;
  guardarConfig(); // se recuerda el último tipo elegido
  datos.ordenarAleatorio = generarFrases(config.ordenarAleatorio.cantidad, categoria);
  nuevaSesion("ordenarAleatorio");
  verOrdenar(0, "ordenarAleatorio");
}

// "tipo" es "ordenar" (frases de ejemplos.js), "ordenarAleatorio" (frases generadas por generador.js)
// o "practicaOrdenar" / "practicaOrdenar2" (partes 5 y 7 de la Práctica, en practica.js).
// Si una frase tiene oculta: true, no se enseña su traducción hasta comprobar ("Ordena y traduce").
function verOrdenar(pos = 0, tipo = "ordenar") {
  if (!datos[tipo].length) return vacio();
  const ej = datos[tipo][sesion[tipo].orden[pos]];
  // Mezclamos correctas e intrusos en un solo grupo. Cada ficha recibe un id (su posición),
  // para distinguir fichas con el mismo texto y recordar cuáles se han elegido.
  const fichas = mezclar([...ej.frase, ...ej.intrusos].map((texto) => ({ texto })));
  fichas.forEach((f, id) => { f.id = id; });

  let elegidas = [];      // ids de las fichas elegidas, en el orden en que las elegiste
  let bloqueado = false;  // true después de comprobar
  let comprobado = false; // solo cuenta la primera comprobación de cada intento

  const cabecera = tipo === "ordenarAleatorio" ? selectorCategoria()
    : tipo === "practicaOrdenar" ? cabeceraPractica("p5") : tipo === "practicaOrdenar2" ? cabeceraPractica("p7") : "";
  app.innerHTML = `
    ${cabecera}
    ${barraHtml(tipo, (e, i) => e.oculta ? `Frase ${i + 1}` : e.es, pos)}
    <h2>${ej.oculta ? "Ordena las palabras para formar una frase" : esc(ej.es)}</h2>
    <p class="aviso">${ej.intrusos.length ? "Forma la frase en japonés. Sobran algunas palabras." : "Forma la frase en japonés usando todas las palabras."}</p>
    <div class="banco" id="banco"></div>
    <div class="frase-armada" id="armada" aria-live="polite"></div>
    <div class="fila"><button id="comp">Comprobar</button><button id="reiniciar">Empezar de nuevo</button></div>
    <p id="fb" class="fb"></p>
    <div id="solucion" class="solucion" hidden></div>`;
  conectarBarra(tipo, pos, (p) => verOrdenar(p, tipo));
  if (tipo === "ordenarAleatorio") $("#categoria").onchange = (e) => abrirOrdenarAleatorio(e.target.value);
  if (tipo.startsWith("practica")) conectarPractica();

  const ficha = (f) => `<button class="ficha" data-id="${f.id}">${esc(f.texto)}</button>`;
  // Dibuja las fichas que quedan en el banco y las que forman la frase
  function pintar() {
    $("#banco").innerHTML = fichas.filter((f) => !elegidas.includes(f.id)).map(ficha).join("");
    $("#armada").innerHTML = elegidas.map((id) => ficha(fichas[id])).join("");
    app.querySelectorAll(".ficha").forEach((b) => {
      b.disabled = bloqueado;
      b.onclick = () => {
        const id = Number(b.dataset.id);
        // Una ficha del banco pasa a la frase; una ficha de la frase vuelve al banco
        elegidas = elegidas.includes(id) ? elegidas.filter((x) => x !== id) : [...elegidas, id];
        pintar();
      };
    });
  }

  $("#comp").onclick = () => {
    if (bloqueado || !elegidas.length) return;
    bloqueado = true;
    // Se compara el texto completo: las palabras elegidas unidas contra la frase correcta
    // Vale la frase principal o cualquiera de las "otras" (por ejemplo, con el orden de dos palabras cambiado)
    const dicho = elegidas.map((id) => fichas[id].texto).join("");
    const valida = [ej.frase, ...(ej.otras || [])].find((f) => f.join("") === dicho);
    const acierto = !!valida;
    $("#armada").classList.add(acierto ? "ok" : "mal");
    const significado = ej.oculta ? ` Significa: ${ej.es}` : "";
    $("#fb").textContent = (acierto ? "¡Correcto!" : "Incorrecto. La frase era:") + significado;
    // La solución, palabra a palabra: tu frase si vale o, si no, la principal (ej.jp es la principal con la lectura de sus kanji)
    const buena = valida || ej.frase;
    ponerSolucion($("#solucion"), buena === ej.frase && ej.jp ? ej.jp : buena.join(" ") + (buena.at(-1) === "か" ? "？" : "。"), ej.es);
    if (!comprobado) {
      comprobado = true;
      anotarResultado(tipo, pos, acierto ? "ok" : "mal");
    }
    $("#comp").hidden = true;
    pintar(); // vuelve a dibujar para bloquear las fichas
  };
  $("#reiniciar").onclick = () => { // vuelve a empezar este mismo ejercicio
    elegidas = []; bloqueado = false; comprobado = false;
    $("#armada").classList.remove("ok", "mal");
    $("#fb").textContent = "";
    $("#solucion").hidden = true;
    $("#comp").hidden = false;
    pintar();
  };
  pintar();
}

// ================= 8. KANJI EN FRASES (elige cómo se lee el kanji en cada frase) =================
// Las frases salen de kanjis.js (FRASES_KANJI) y solo se usan las de los kanji hasta el número elegido en
// Configuración. Funciona como el test: respuestas de elección múltiple y repetición de las falladas.

// Prepara una pregunta con 4 lecturas (todas en hiragana, para que la letra no dé pistas)
function preguntaLectura(f) {
  const x = KANJIS.find((y) => y.k === f.k);
  const validas = [f.l, ...(f.a || [])]; // las lecturas válidas nunca salen como distractor
  let malas;
  if (f.w) {
    malas = f.w; // se pregunta por la palabra entera: los distractores están escritos en el dato
  } else {
    // 1.º las otras lecturas del mismo kanji (las de la lista y las de sus otras frases)
    const propias = [...lecturasOn(x), ...lecturasKun(x), ...FRASES_KANJI.filter((g) => g.k === f.k && !g.w).map((g) => g.l)];
    malas = distractores(propias, validas);
    if (malas.length < 3) {
      // 2.º lecturas de otros kanji, del mismo tipo (on o kun) y de longitud parecida
      const esOn = todasOn.has(f.l) && !todasKun.has(f.l), esKun = todasKun.has(f.l) && !todasOn.has(f.l);
      const ajenas = [...(esKun ? [] : todasOn), ...(esOn ? [] : todasKun)];
      const parecidas = ajenas.filter((l) => Math.abs(l.length - f.l.length) <= 1);
      const ya = [...validas, ...propias, ...malas];
      malas = [...malas, ...distractores(parecidas, ya, 3 - malas.length)];
      if (malas.length < 3) malas = [...malas, ...distractores(ajenas, [...ya, ...malas], 3 - malas.length)];
    }
  }
  return { f, correcta: f.l, incorrectas: malas };
}

function verLecturas() {
  const { cantidad, repetirFallos, minEspera, maxEspera } = config.lecturas;
  const hasta = Math.min(config.kanji.hasta, KANJIS.length);
  const permitidos = new Set(KANJIS.slice(0, hasta).map((x) => x.k));
  // Solo cuenta el kanji que se pregunta: la frase puede llevar otros kanji (más allá del límite o que ni estén
  // en la lista); esos salen siempre con furigana para que no estorben.
  const candidatas = FRASES_KANJI.filter((f) => permitidos.has(f.k));
  if (!candidatas.length) return vacio();
  const lista = mezclar(candidatas).slice(0, cantidad).map(preguntaLectura);
  const total = lista.length;
  const vistas = new Set(); // preguntas ya contestadas al menos una vez
  let i = 0, puntos = 0, repasos = 0;
  const info = `<p class="aviso">Kanji del 1 al ${hasta} (puedes cambiarlo en Configuración).</p>`;

  function mostrar() {
    if (i >= lista.length) {
      app.innerHTML = `${info}<h2>Resultado</h2><p class="grande">${puntos} / ${total}</p>
        <p class="aviso">Aciertos a la primera.${repetirFallos ? ` Veces que se ha repetido una pregunta por fallarla: ${repasos}.` : ""}</p>
        <button id="rep">Repetir con otras frases</button>`;
      $("#rep").onclick = () => verLecturas();
      return;
    }
    const p = lista[i];
    const esRepaso = vistas.has(p);
    // La frase lleva el kanji preguntado entre corchetes: se resalta con <mark>
    // Los demás kanji llevan su lectura así: 漢字{かんじ} -> <ruby>漢字<rt>かんじ</rt></ruby>
    const frase = esc(p.f.f)
      .replace(/([\u4e00-\u9fff\u3007]+)\{([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>")
      .replace(/\[([^\]]+)\]/, '<mark class="objetivo">$1</mark>');
    app.innerHTML = `
      ${info}
      <p class="prog">${esRepaso ? "Repaso de una pregunta fallada" : `Pregunta ${vistas.size + 1} de ${total}`}</p>
      <div class="frase-kanji" lang="ja">${frase}</div>
      <h2>${p.f.w ? "¿Cómo se lee la palabra marcada?" : `¿Cómo se lee ${esc(p.f.k)} en esta frase?`}</h2>
      ${opcionesHtml(mezclar([p.correcta, ...p.incorrectas]))}
      <p id="fb" class="fb"></p>
      <div id="solucion" class="solucion" hidden></div>
      <button id="sig" hidden>Siguiente</button>`;
    conectarVerOpciones(); // mismo ajuste que el test: "Mostrar respuestas"
    app.querySelectorAll(".op").forEach((boton) => {
      boton.onclick = () => {
        const acierto = boton.textContent === p.correcta;
        registrarActividad("lecturas", acierto); // para el calendario
        if (!esRepaso) { vistas.add(p); if (acierto) puntos++; } // la puntuación solo cuenta el primer intento
        app.querySelectorAll(".op").forEach((b) => { b.disabled = true; if (b.textContent === p.correcta) b.classList.add("ok"); });
        const x = KANJIS.find((y) => y.k === p.f.k);
        // Tras contestar se recuerda la ficha del kanji: sirve para repasar sus lecturas
        const ficha = `${x.k}: ${x.es} · on ${x.on.join("、") || "—"} · kun ${x.kun.join("、") || "—"}`;
        if (acierto) {
          $("#fb").textContent = `¡Correcto! ${ficha}`;
        } else {
          boton.classList.add("mal");
          if (repetirFallos) { // vuelve a salir tras un número de preguntas al azar
            lista.splice(i + 1 + aleatorio(minEspera, maxEspera), 0, p);
            repasos++;
          }
          $("#fb").textContent = `Incorrecto: aquí se lee «${p.correcta}». ${ficha}. Esta pregunta ${repetirFallos ? "se repetirá" : "no se repetirá"}.`;
        }
        $("#sig").hidden = false;
        // Ya contestada: los kanji de la frase y del mensaje abren su ficha (ficha-kanji.js)
        FichaKanji.enlazar($("#fb"));
        FichaKanji.enlazar(app.querySelector(".frase-kanji"));
        // Y la frase entera, palabra a palabra. Casi todas están también en frases.js;
        // en las demás se usa la traducción de kanjis.js y se pone la lectura al kanji preguntado: [空]く → 空{あ}く
        const igual = frasesTraducir().find((g) => g.k === p.f.k && limpiar(Palabras.texto(g.trozos)) === limpiar(p.f.f.replace(/\{[^}]+\}|[\[\]]/g, "")));
        if (igual) ponerSolucion($("#solucion"), igual.trozos, igual.es[0], true);
        else ponerSolucion($("#solucion"), p.f.f.replace(/\[([^\]]+)\]/, `$1{${p.f.l}}`), p.f.es, true);
      };
    });
    $("#sig").onclick = () => { i++; mostrar(); };
  }
  mostrar();
}

// ================= 8b. ESCRIBIR KANJI (repaso a mano) =================
// Sale solo el significado de un kanji y hay que escribirlo a mano en el recuadro. Después, hay que escribir
// sus lecturas con el teclado japonés: sale un hueco por cada lectura on y otro por cada lectura kun.
// Se preguntan todos los kanji hasta el número elegido en Configuración, en orden aleatorio y sin repetir.
// No se pasa al siguiente hasta escribir bien el kanji y sus lecturas (o pedir que se enseñen las lecturas).
// La puntuación cuenta, por separado, los kanji y las lecturas acertados al primer intento.
// Después de comprobar el kanji aparece "Orden de los trazos", que enseña la animación en una ventana (ficha-kanji.js).

// Para comparar lecturas: sin el punto que separa la terminación (み・る), sin espacios y todo en hiragana
const limpiarLectura = (t) => kataAHira(t.normalize("NFKC").replace(/[・.\s\-]/g, ""));
// Formas que valen para una lectura: on "スイ" → "すい"; kun "み・る" → "みる" o solo la raíz "み"
const formasLectura = (l) => [...new Set([limpiarLectura(l), limpiarLectura(l.split("・")[0])])];

function verEscribirKanji() {
  const lista = mezclar(kanjiActivos()); // cada kanji sale una sola vez
  const total = lista.length;
  if (!total) return vacio();
  let i = 0, aLaPrimera = 0, lecturasALaPrimera = 0;
  const info = `<p class="aviso">Kanji del 1 al ${total} (puedes cambiarlo en Configuración).</p>`;

  function mostrar() {
    if (i >= total) {
      app.innerHTML = `${info}<h2>Resultado</h2><p class="grande">${aLaPrimera} / ${total}</p>
        <p class="aviso">Kanji escritos bien al primer intento (sin fallar ni ver la pista).</p>
        <p class="grande">${lecturasALaPrimera} / ${total}</p>
        <p class="aviso">Kanji con todas las lecturas bien al primer intento.</p>
        <button id="rep">Repetir en otro orden</button>`;
      $("#rep").onclick = () => verEscribirKanji();
      return;
    }
    const x = lista[i];
    let fallado = false; // ¿ha fallado o ha visto la pista? Entonces ya no cuenta como acierto a la primera
    // Las lecturas no se ven hasta el final: así no dan pistas sobre el kanji
    app.innerHTML = `
      ${info}
      <p class="prog">Kanji ${i + 1} de ${total}</p>
      <h2 class="palabra-practica">${esc(x.es)}</h2>
      <div id="pizarra"></div>
      <div class="fila"><button id="comp">Comprobar</button><button id="pista">Ver el kanji</button>
        <button id="ver-trazos" hidden>✍️ Orden de los trazos</button></div>
      <p id="fb" class="fb"></p>
      <div id="zona-lecturas"></div>`;
    // "kanji" limita el reconocimiento a kanji (y hiragana), así acierta más
    const pizarra = Escritura.crear($("#pizarra"), { conjunto: "kanji" });

    $("#comp").onclick = () => {
      const dada = pizarra.valor().trim(); // si hay un dibujo sin confirmar, se toma la mejor sugerencia
      if (!dada) return;
      $("#ver-trazos").hidden = false; // tras comprobar (bien o mal) ya se puede ver el orden de los trazos
      if (dada === x.k) {
        if (!fallado) aLaPrimera++;
        registrarActividad("escribirKanji", !fallado); // para el calendario
        pizarra.bloquear();
        pizarra.marcar("ok");
        $("#fb").textContent = `¡Correcto! Es ${x.k}. Ahora escribe sus lecturas.`;
        $("#comp").hidden = $("#pista").hidden = true;
        pedirLecturas(x);
      } else {
        // Incorrecto: se avisa y se deja la pizarra limpia para volver a intentarlo
        fallado = true;
        pizarra.reiniciar();
        $("#fb").textContent = `❌ Has escrito «${dada}», pero no es ese. Inténtalo otra vez.`;
      }
    };
    // Pista: enseña el kanji, pero aun así hay que escribirlo para pasar al siguiente
    $("#pista").onclick = () => {
      fallado = true;
      $("#fb").innerHTML = `Es <span class="kanji-pista" lang="ja">${esc(x.k)}</span>. Ahora escríbelo tú.`;
    };
    // Orden de los trazos: si aún no lo ha escrito bien, verlo cuenta como pista (ya no es acierto a la primera)
    $("#ver-trazos").onclick = () => {
      if (!$("#comp").hidden) fallado = true;
      FichaKanji.trazos(x.k); // se abre en una ventana encima (se cierra con ✕, Esc o tocando fuera)
    };
  }

  // Segunda parte: un hueco por cada lectura. Las on se pueden escribir en katakana o en hiragana;
  // las kun, enteras (みる) o solo la raíz (み). El orden de los huecos de cada tipo da igual.
  function pedirLecturas(x) {
    let falladas = false; // ¿ha fallado alguna vez o ha pedido verlas?
    const huecos = (tipo, lecturas) => lecturas.length
      ? lecturas.map((_, n) => `<input class="entrada hueco-lectura" data-tipo="${tipo}" lang="ja" autocomplete="off"
          autocapitalize="off" spellcheck="false" aria-label="Lectura ${tipo} ${n + 1}" placeholder="${tipo} ${n + 1}">`).join("")
      : `<span class="prog">No tiene lecturas ${tipo}.</span>`;
    $("#zona-lecturas").innerHTML = `
      <div class="lecturas-escribir">
        <div class="fila-lecturas"><b>On</b> <span class="prog">(${x.on.length})</span> ${huecos("on", x.on)}</div>
        <div class="fila-lecturas"><b>Kun</b> <span class="prog">(${x.kun.length})</span> ${huecos("kun", x.kun)}</div>
      </div>
      <div id="aviso-teclado" class="aviso-teclado" role="status"></div>
      <div class="fila"><button id="comp-lect">Comprobar lecturas</button><button id="ver-lect">Ver las lecturas</button>
        <button id="sig" hidden>Siguiente</button></div>
      <p id="fb-lect" class="fb"></p>`;
    const casillas = [...app.querySelectorAll(".hueco-lectura")];
    // El romaji no vale (sección 10): solo kana, sin kanji
    const valeEscritura = vigilarJapones(casillas, $("#aviso-teclado"), "lectura");

    // Termina el kanji: enseña sus lecturas, deja abrir su ficha y pasa al botón Siguiente
    function terminar(mensaje) {
      casillas.forEach((c) => { c.readOnly = true; });
      $("#comp-lect").hidden = $("#ver-lect").hidden = true;
      $("#fb-lect").innerHTML = `${mensaje} <span lang="ja">${esc(x.k)}</span>: ${esc(x.es)} · on ${esc(x.on.join("、") || "—")} · kun ${esc(x.kun.join("、") || "—")}`;
      FichaKanji.enlazar($("#fb-lect")); // tocar el kanji abre su ficha
      $("#sig").hidden = false;
      $("#sig").focus();
    }

    function comprobarLecturas() {
      if (casillas.some((c) => !c.value.trim())) { $("#fb-lect").textContent = "Rellena todos los huecos."; return; }
      if (!valeEscritura()) return;
      let todas = true;
      ["on", "kun"].forEach((tipo) => {
        const pendientes = [...x[tipo]]; // lecturas que aún no ha escrito nadie (cada una vale para un solo hueco)
        casillas.filter((c) => c.dataset.tipo === tipo).forEach((c) => {
          const n = pendientes.findIndex((l) => formasLectura(l).includes(limpiarLectura(c.value)));
          const bien = n >= 0;
          if (bien) pendientes.splice(n, 1);
          c.classList.remove("ok", "mal");
          c.classList.add(bien ? "ok" : "mal");
          if (!bien) todas = false;
        });
      });
      if (todas) {
        if (!falladas) lecturasALaPrimera++;
        terminar("¡Lecturas correctas!");
      } else {
        falladas = true;
        $("#fb-lect").textContent = "❌ Hay lecturas que no son. Corrige las rojas y vuelve a comprobar.";
        const mal = casillas.find((c) => c.classList.contains("mal"));
        if (mal) mal.select();
      }
    }

    $("#comp-lect").onclick = comprobarLecturas;
    $("#ver-lect").onclick = () => { falladas = true; terminar("Las lecturas son:"); };
    $("#sig").onclick = () => { i++; mostrar(); };
    // Intro pasa al hueco siguiente; en el último, comprueba
    casillas.forEach((c, n) => {
      c.onkeydown = (e) => {
        if (e.key !== "Enter" || e.isComposing) return;
        e.preventDefault();
        if (n < casillas.length - 1) casillas[n + 1].focus(); else comprobarLecturas();
      };
    });
    if (casillas.length) casillas[0].focus();
    else terminar("Este kanji no tiene lecturas en la lista.");
  }
  mostrar();
}

// ================= 9. FRASES CON ADJETIVOS (completar frases con adjetivos en い y en な) =================
// Menú "Adjetivos" → "Frases con adjetivos". Los otros dos ejercicios del grupo están en 9b y 9c.
// Las frases se generan en adjetivos.js, con el mismo formato que los huecos, y se muestran con verHuecos.
// Hay que elegir el sustantivo, la raíz del adjetivo, su terminación (い, くない, かった...), la partícula y el verbo.
const TIPOS_ADJETIVO = [["mezcla", "Todo mezclado"], ["simples", "Frases sencillas (tiempo y negación)"],
  ["union", "Unir adjetivos (けいようし): くて / で"], ["sustantivo", "Antes de un sustantivo (い / な)"],
  ["clase", "Frases de clase (todas)"]];

// Desplegable de tipo + resumen de las reglas (de tus apuntes) que se puede abrir y cerrar
function cabeceraAdjetivos() {
  return `<select id="tipo-frases" aria-label="Tipo de frase">${TIPOS_ADJETIVO.map(([valor, texto]) =>
    `<option value="${valor}" ${valor === config.adjetivos.tipo ? "selected" : ""}>${texto}</option>`).join("")}</select>
    <details class="recordatorio"><summary>Recordatorio de reglas</summary>
      <p><b>Adjetivos en い:</b> se quita la い final y se añade la terminación. Después va siempre です (no cambia).</p>
      <table><tr><th></th><th>afirmativo</th><th>negativo</th></tr>
        <tr><th>presente</th><td>い</td><td>くない</td></tr>
        <tr><th>pasado</th><td>かった</td><td>くなかった</td></tr></table>
      <p>いい es especial: <i>よくない, よかった, よくなかった</i> (la primera い pasa a よ).</p>
      <p><b>Adjetivos en な:</b> no cambian: です / でした. Delante de un sustantivo llevan な.</p>
      <p><b>Unir dos adjetivos:</b> en い → くて; en な → で.</p>
      <p>Ojo: きれい y ゆうめい acaban en い, pero son adjetivos en な.</p>
    </details>`;
}
// Genera frases nuevas del tipo elegido y empieza. Se llama al abrir la pestaña y al cambiar el tipo.
function abrirAdjetivos(tipo = config.adjetivos.tipo) {
  config.adjetivos.tipo = tipo;
  guardarConfig(); // se recuerda el último tipo elegido
  // Solo con los adjetivos marcados en Configuración (por su escritura en japonés)
  const permitidos = new Set(adjetivosActivos().map((a) => a.jp));
  datos.adjetivos = generarAdjetivos(config.adjetivos.cantidad, tipo, permitidos);
  if (!datos.adjetivos.length) return pocosAdjetivos(1, "Ninguno de los adjetivos marcados se usa en estas frases.");
  nuevaSesion("adjetivos");
  verHuecos(0, "adjetivos");
}

// ================= 9b. REPASO DE ADJETIVOS (significado) =================
// Los adjetivos se sacan de las tarjetas de ejemplos.js: las de los temas "Adjetivos い: ..." y "Adjetivos な".
// Así, si añades un adjetivo a las tarjetas, sale también aquí y en "Uno de cuatro" sin tocar nada más.
// Se añaden también los adjetivos de "Frases con adjetivos" (adjetivos.js) que no estén en esos temas
// (los colores, まじめ...), para poder marcarlos o desmarcarlos en la misma lista.
// Cada adjetivo queda así: { jp: "おおきい", es: "Grande", kanji: "大きい", tipo: "i" }  (tipo "i" o "na")
function listaAdjetivos() {
  const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1); // "inteligente" → "Inteligente"
  const lista = datos.tarjetas.filter((t) => /^Adjetivos [いな]/.test(t.tema)).map((t) => ({
    jp: t.anverso,
    es: mayuscula(t.reverso.split(" · ")[0].trim()), // "Bueno · también: よい" → "Bueno"
    kanji: t.kanji || "",
    tipo: t.tema.startsWith("Adjetivos い") ? "i" : "na"
  }));
  // Adjetivos del generador de frases que faltan. Si tienen tarjeta en otro tema (あかい en "Colores"),
  // se usa su traducción y su kanji; si no, la traducción del generador.
  const vocabulario = typeof generarAdjetivos === "function" && generarAdjetivos.vocabulario;
  if (vocabulario) {
    [...vocabulario.ADJ_I, ...vocabulario.ADJ_NA].forEach((a) => {
      if (lista.some((x) => x.jp === a.jp)) return; // ya está
      const t = datos.tarjetas.find((x) => x.anverso === a.jp);
      lista.push({ jp: a.jp, es: mayuscula(t ? t.reverso : a.m), kanji: (t && t.kanji) || "", tipo: a.na ? "na" : "i" });
    });
  }
  // Adjetivos vistos en clase (teoria.js) que todavía no están en ninguna de las dos listas
  if (typeof ADJETIVOS_CLASE !== "undefined") {
    ["i", "na"].forEach((tipo) => ADJETIVOS_CLASE[tipo].forEach(([jp, es]) => {
      if (lista.some((x) => x.jp === jp)) return; // ya está
      lista.push({ jp, es: mayuscula(es), kanji: "", tipo });
    }));
  }
  return lista;
}
const NOMBRE_TIPO_ADJ = { i: "Adjetivo en い", na: "Adjetivo en な" };
// Clave de un adjetivo para la lista de elegidos ("あつい|Grueso"): con el español, porque あつい está dos veces
const claveAdjetivo = (a) => a.jp + "|" + a.es;
// ¿Se ha visto este adjetivo en clase? Se compara la palabra en japonés. あつい está dos veces en las
// tarjetas ("Grueso" y "Caliente"): en clase solo ha salido "caliente", así que se mira también el significado.
const PISTA_CLASE = { "あつい": "calient" };
function esAdjetivoDeClase(a) {
  if (typeof ADJETIVOS_CLASE === "undefined") return true; // sin teoria.js, todos cuentan como de clase
  const enClase = [...ADJETIVOS_CLASE.i, ...ADJETIVOS_CLASE.na].some(([jp]) => jp === a.jp);
  const pista = PISTA_CLASE[a.jp];
  return enClase && (!pista || a.es.toLowerCase().includes(pista));
}
// Deja marcados solo los adjetivos de clase (desmarca el resto) y lo guarda
function marcarSoloAdjetivosDeClase() {
  config.adjetivos.excluidos = listaAdjetivos().filter((a) => !esAdjetivoDeClase(a)).map(claveAdjetivo);
  config.adjetivos.claseAplicada = true;
  guardarConfig();
}
// La primera vez que se usa la lista, se marcan solo los de clase
function prepararAdjetivosDeClase() {
  if (!config.adjetivos.claseAplicada) marcarSoloAdjetivosDeClase();
}
// Solo los adjetivos marcados en Configuración ("Elegir adjetivos")
const adjetivosActivos = () => {
  prepararAdjetivosDeClase();
  return listaAdjetivos().filter((a) => !config.adjetivos.excluidos.includes(claveAdjetivo(a)));
};
// Aviso cuando hay muy pocos adjetivos marcados para jugar
function pocosAdjetivos(minimo, motivo = "") {
  app.innerHTML = `<p class="aviso">${motivo} Hay que marcar al menos ${minimo} ${minimo === 1 ? "adjetivo" : "adjetivos"} para este ejercicio.
    Elígelos en Configuración → Adjetivos → "Elegir adjetivos".</p>
    <button id="ir-elegir">Elegir adjetivos</button>`;
  $("#ir-elegir").onclick = verElegirAdjetivos;
}

// Pantalla con todos los adjetivos y una casilla en cada uno. Se abre desde Configuración.
// Cada cambio se guarda al momento (en el navegador, como el resto de la configuración).
function verElegirAdjetivos() {
  prepararAdjetivosDeClase();
  const todos = listaAdjetivos();
  const excluidos = new Set(config.adjetivos.excluidos); // Set = lista sin repetidos, rápida para buscar
  // Una casilla por adjetivo. data-clave guarda su clave para saber cuál se ha tocado.
  const casilla = (a) => `<label class="adj-elegir">
      <input type="checkbox" data-clave="${esc(claveAdjetivo(a))}" ${excluidos.has(claveAdjetivo(a)) ? "" : "checked"}>
      <span class="jp">${esc(a.jp)}${a.kanji ? ` <small>${esc(a.kanji)}</small>` : ""}</span><span class="es">${esc(a.es)}</span></label>`;
  const grupo = (tipo) => `<fieldset>
      <legend>${conHiragana(NOMBRE_TIPO_ADJ[tipo])}</legend>
      <div class="fila"><button class="todos" data-tipo="${tipo}" data-marcar="1">Marcar todos</button>
        <button class="todos secundario" data-tipo="${tipo}" data-marcar="">Desmarcar todos</button></div>
      <div class="lista-adj" data-tipo="${tipo}">${todos.filter((a) => a.tipo === tipo).map(casilla).join("")}</div>
    </fieldset>`;
  app.innerHTML = `<h2>Elegir adjetivos</h2>
    <p class="aviso">Solo los adjetivos marcados salen en los ejercicios de adjetivos: Frases con adjetivos, Repaso de adjetivos y Uno de cuatro (preguntas y respuestas).</p>
    <p class="marcador"><b id="cuantos-adj"></b> <button id="solo-clase">Solo los de clase</button>
      <button id="volver-config" class="secundario">Volver a Configuración</button></p>
    ${grupo("i")}${grupo("na")}`;

  // Lee todas las casillas y guarda las desmarcadas
  function guardar() {
    const cajas = [...app.querySelectorAll(".lista-adj input")];
    config.adjetivos.excluidos = cajas.filter((c) => !c.checked).map((c) => c.dataset.clave);
    guardarConfig();
    $("#cuantos-adj").textContent = `${cajas.filter((c) => c.checked).length} de ${cajas.length} adjetivos marcados`;
  }
  app.querySelectorAll(".lista-adj input").forEach((c) => { c.onchange = guardar; });
  app.querySelectorAll(".todos").forEach((b) => {
    b.onclick = () => {
      app.querySelectorAll(`.lista-adj[data-tipo="${b.dataset.tipo}"] input`).forEach((c) => { c.checked = !!b.dataset.marcar; });
      guardar();
    };
  });
  // Vuelve a dejar marcados solo los adjetivos vistos en clase y redibuja la lista
  $("#solo-clase").onclick = () => { marcarSoloAdjetivosDeClase(); verElegirAdjetivos(); };
  $("#volver-config").onclick = verConfiguracion;
  app.scrollIntoView(); // se viene del final de Configuración: subimos al principio de la lista
  guardar(); // pone el contador (y limpia claves de adjetivos que ya no existan)
}

// Palabras "importantes" de una traducción, para comparar significados: "Caliente (materia)" → ["caliente"]
const palabrasDe = (t) => t.toLowerCase().replace(/\(.*?\)/g, "").split(/[,/\s]+/).filter((w) => w.length > 2 && w !== "que");
// Las opciones de una pregunta: la respuesta correcta y hasta n-1 erróneas, mezcladas.
// "p" es la palabra preguntada y "lista" todas las palabras del juego ({ jp, es }).
// haciaJapones = true si las opciones van en japonés (la pregunta sale en español).
// Para que no haya dos respuestas válidas se descartan como erróneas:
//   - las que se escriben igual en japonés (あつい es "grueso" y también "caliente")
//   - las que comparten una palabra con el significado correcto ("Bonito" y "Bonito, mono")
function opcionesPalabra(p, lista, haciaJapones, n = 4) {
  const propias = palabrasDe(p.es);
  const validas = lista.filter((o) => o.jp !== p.jp && o.es !== p.es && !palabrasDe(o.es).some((w) => propias.includes(w)));
  const texto = (o) => (haciaJapones ? o.jp : o.es);
  return mezclar([texto(p), ...distractores(validas.map(texto), [texto(p)], n - 1)]);
}

// Repaso de adjetivos: usa el repaso general (verRepaso), con los adjetivos marcados en Configuración
function verRepasoAdjetivos() {
  const todos = adjetivosActivos();
  if (todos.length < 4) return pocosAdjetivos(4); // hacen falta 4 para tener 4 opciones
  // Tras contestar se recuerda si es en い o en な
  verRepaso(todos.map((a) => ({ ...a, info: NOMBRE_TIPO_ADJ[a.tipo].toLowerCase() })), "adjetivos", verRepasoAdjetivos);
}

// ----- Repaso general (adjetivos, nombres y verbos) -----
// Sale una palabra (en japonés o en español, al azar) y hay que elegir su significado entre 4 opciones.
// Salen todas en orden aleatorio y sin repetir, hasta el final o hasta pulsar "Finalizar".
// "todos" es la lista de palabras ({ jp, es, kanji?, info? }); "nombre" es "adjetivos", "nombres" o "verbos"
// (sale en los títulos) y "repetir" es la función que vuelve a empezar.
// Las respuestas se ocultan hasta pulsar "Mostrar respuestas" si está activado en Configuración (como en el test).
function verRepaso(todos, nombre, repetir) {
  const lista = mezclar(todos);
  let i = 0, contestadas = 0, aciertos = 0;

  function resultado() {
    app.innerHTML = `<h2>Repaso de ${nombre} · Resultado</h2>
      <p class="grande">${aciertos} / ${contestadas}</p>
      <p class="aviso">Aciertos de las palabras que has contestado.</p>
      <button id="rep">Volver a empezar</button>`;
    $("#rep").onclick = repetir;
  }

  function mostrar() {
    if (i >= lista.length) return resultado();
    const p = lista[i];
    const enJapones = Math.random() < 0.5; // true: sale en japonés y se pregunta el español; false: al revés
    const correcta = enJapones ? p.es : p.jp;
    app.innerHTML = `
      <p class="prog">Repaso de ${nombre} · ${i + 1} de ${lista.length}</p>
      <p class="palabra-central">${esc(enJapones ? p.jp : p.es)}</p>
      <h2>${enJapones ? "¿Qué significa?" : "¿Cómo se dice en japonés?"}</h2>
      ${opcionesHtml(opcionesPalabra(p, todos, !enJapones))}
      <p id="fb" class="fb"></p>
      <div class="fila"><button id="sig" hidden>Siguiente</button><button id="fin" class="secundario">Finalizar</button></div>`;
    conectarVerOpciones();
    app.querySelectorAll(".op").forEach((b) => {
      b.onclick = () => {
        const bien = b.textContent === correcta;
        contestadas++;
        if (bien) aciertos++;
        registrarActividad("repaso" + mayuscula(nombre), bien); // para el calendario
        app.querySelectorAll(".op").forEach((x) => { x.disabled = true; if (x.textContent === correcta) x.classList.add("ok"); });
        if (!bien) b.classList.add("mal");
        // La solución completa: palabra, kanji (si tiene), significado y dato extra (tipo de adjetivo, grupo del verbo...)
        const solucion = `${p.jp}${p.kanji ? ` (${p.kanji})` : ""} = ${p.es}${p.info ? ` · ${p.info}` : ""}`;
        $("#fb").textContent = (bien ? "¡Correcto! " : "Solución: ") + solucion;
        const dibujo = iconoDe(p.jp, p.es);
        if (dibujo) $("#fb").insertAdjacentHTML("beforebegin", `<p class="dibujo">${dibujo}</p>`);
        $("#sig").hidden = false;
        $("#sig").focus();
      };
    });
    $("#sig").onclick = () => { i++; mostrar(); };
    $("#fin").onclick = resultado;
  }
  mostrar();
}

// ================= 9c. UNO DE CUATRO (juego con gestos y tiempo) =================
// Sale una palabra en el centro y cuatro traducciones alrededor (arriba, abajo, izquierda y derecha).
// Se contesta deslizando el dedo (o el ratón) desde la palabra hacia la respuesta. También se puede
// tocar la respuesta o usar las flechas del teclado. Hay un tiempo por palabra (Configuración):
// si se acaba, cuenta como fallo y pasa a la siguiente.
// Está hecho para cualquier tipo de palabra: "items" es una lista de { jp, es, kanji? }.
// "categoria" se guarda en el histórico (por ejemplo "adjetivos") y "titulo" es lo que se ve.
const DIRECCIONES = ["arriba", "izquierda", "derecha", "abajo"];
const TECLAS_DIRECCION = { ArrowUp: "arriba", ArrowLeft: "izquierda", ArrowRight: "derecha", ArrowDown: "abajo" };

// Pantalla de inicio: explicación, botón para empezar y las últimas partidas
function verUnoDeCuatro(items, categoria, titulo) {
  if (items.length < 2) return vacio();
  app.innerHTML = `<h2>Uno de cuatro · ${esc(conHiragana(titulo))}</h2>
    <p>Sale una palabra en el centro y cuatro traducciones alrededor. <b>Desliza el dedo desde la palabra
      hacia la respuesta</b> (arriba, abajo, izquierda o derecha). También puedes tocarla o usar las flechas del teclado.</p>
    <p class="aviso">${items.length} palabras, sin repetir · ${config.unoDeCuatro.segundos} segundos por palabra
      (se cambia en Configuración). Si se acaba el tiempo, cuenta como fallo.</p>
    <button id="empezar" class="principal">Empezar</button>
    ${tablaHistorial("unoDeCuatro", categoria)}`;
  $("#empezar").onclick = () => partidaUnoDeCuatro(items, categoria, titulo);
  $("#empezar").focus();
}

function partidaUnoDeCuatro(items, categoria, titulo) {
  const segundos = config.unoDeCuatro.segundos;
  const lista = mezclar(items); // todas las palabras, una vez cada una
  const inicio = Date.now();
  let i = 0, aciertos = 0, fallos = 0, fallosTiempo = 0;
  let correcta = null;   // dirección de la respuesta correcta de la palabra actual
  let bloqueada = true;  // true mientras se enseña la solución (no se puede contestar)
  let animacion = null;  // id de requestAnimationFrame del contador de tiempo
  let limite = 0;        // momento (en ms) en que se acaba el tiempo de la palabra actual

  app.innerHTML = `
    <div class="uc-marcador">
      <span title="Aciertos">✅ <b id="uc-ok">0</b></span>
      <span title="Fallos (incluidos los de tiempo)">❌ <b id="uc-mal">0</b></span>
      <span id="uc-quedan" class="aviso"></span>
      <button id="uc-fin" class="secundario">Finalizar</button>
    </div>
    <div class="uc-tiempo" aria-hidden="true"><div id="uc-barra"></div></div>
    <div class="uc-tablero" id="uc-tablero">
      ${DIRECCIONES.map((d) => `<button class="uc-op" data-dir="${d}"></button>`).join("")}
      <div class="uc-centro" id="uc-centro"><span id="uc-palabra"></span><small id="uc-segundos"></small></div>
    </div>
    <p id="fb" class="fb" role="status"></p>`;
  const tablero = $("#uc-tablero"), centro = $("#uc-centro");
  // En el móvil el menú ocupa mucho: desplazamos la página para que el juego se vea entero
  $(".uc-marcador").scrollIntoView({ block: "start" });
  const boton = (dir) => tablero.querySelector(`[data-dir="${dir}"]`);

  // ---- Siguiente palabra ----
  function siguiente() {
    if (i >= lista.length) return terminar();
    const p = lista[i];
    const enJapones = Math.random() < 0.5; // la palabra del centro sale en japonés o en español
    const opciones = opcionesPalabra(p, items, !enJapones);
    const textoCorrecto = enJapones ? p.es : p.jp;
    DIRECCIONES.forEach((d, n) => {
      const b = boton(d);
      b.className = "uc-op";
      b.textContent = opciones[n] || "";
      b.disabled = !opciones[n]; // si hubiera menos de 4 opciones, el hueco queda vacío
      if (opciones[n] === textoCorrecto) correcta = d;
    });
    $("#uc-palabra").textContent = enJapones ? p.jp : p.es;
    $("#uc-quedan").textContent = `${i + 1} de ${lista.length}`;
    $("#fb").textContent = "";
    centro.className = "uc-centro";
    centro.style.transform = "";
    bloqueada = false;
    limite = performance.now() + segundos * 1000;
    animacion = requestAnimationFrame(reloj);
  }

  // ---- Contador de tiempo: se repite unas 60 veces por segundo mientras se espera la respuesta ----
  function reloj(ahora) {
    if (!tablero.isConnected) return salir(); // se ha cambiado de sección: se para todo
    const resta = Math.max(0, limite - ahora);
    $("#uc-barra").style.width = `${(resta / (segundos * 1000)) * 100}%`;
    $("#uc-segundos").textContent = `${Math.ceil(resta / 1000)} s`;
    if (resta === 0) return responder(null); // se acabó el tiempo
    animacion = requestAnimationFrame(reloj);
  }

  // ---- Contestar: dir es "arriba", "abajo"... o null si se acabó el tiempo ----
  function responder(dir) {
    if (bloqueada) return;
    bloqueada = true;
    cancelAnimationFrame(animacion);
    registrarActividad("unoDeCuatro" + mayuscula(categoria), dir === correcta); // para el calendario
    boton(correcta).classList.add("ok");
    if (dir === correcta) {
      aciertos++;
      centro.classList.add("ok");
      $("#fb").textContent = "¡Correcto!";
    } else {
      fallos++;
      centro.classList.add("mal");
      if (dir) {
        boton(dir).classList.add("mal");
        $("#fb").textContent = "Fallo.";
      } else {
        fallosTiempo++;
        $("#fb").textContent = "¡Se acabó el tiempo!";
      }
    }
    $("#uc-ok").textContent = aciertos;
    $("#uc-mal").textContent = fallos;
    centro.style.transform = "";
    // Una pausa para ver la solución (más larga si has fallado) y a por la siguiente
    setTimeout(() => { if (tablero.isConnected) { i++; siguiente(); } }, dir === correcta ? 500 : 1300);
  }

  // ---- Gesto: arrastrar desde la palabra central ----
  // Pointer Events sirven a la vez para el dedo, el ratón y el lápiz.
  let origen = null; // punto donde empezó el gesto
  const direccionDe = (dx, dy) => (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "derecha" : "izquierda") : (dy > 0 ? "abajo" : "arriba"));
  const MINIMO = 40; // píxeles que hay que deslizar para que cuente como respuesta
  centro.addEventListener("pointerdown", (e) => {
    if (bloqueada) return;
    origen = { x: e.clientX, y: e.clientY };
    centro.setPointerCapture(e.pointerId); // seguimos el dedo aunque salga de la palabra
  });
  centro.addEventListener("pointermove", (e) => {
    if (!origen || bloqueada) return;
    const dx = e.clientX - origen.x, dy = e.clientY - origen.y;
    centro.style.transform = `translate(${dx * 0.6}px, ${dy * 0.6}px)`; // la palabra sigue al dedo (un poco menos)
    const dir = Math.hypot(dx, dy) >= MINIMO ? direccionDe(dx, dy) : null;
    DIRECCIONES.forEach((d) => boton(d).classList.toggle("apuntada", d === dir)); // resalta a dónde vas
  });
  const soltar = (e) => {
    if (!origen) return;
    const dx = e.clientX - origen.x, dy = e.clientY - origen.y;
    origen = null;
    DIRECCIONES.forEach((d) => boton(d).classList.remove("apuntada"));
    if (e.type === "pointerup" && Math.hypot(dx, dy) >= MINIMO) responder(direccionDe(dx, dy));
    else centro.style.transform = ""; // gesto demasiado corto: la palabra vuelve a su sitio
  };
  centro.addEventListener("pointerup", soltar);
  centro.addEventListener("pointercancel", soltar);
  // Tocar o hacer clic en una respuesta también vale
  tablero.querySelectorAll(".uc-op").forEach((b) => { b.onclick = () => responder(b.dataset.dir); });
  // Flechas del teclado
  function tecla(e) {
    if (!tablero.isConnected) return salir();
    if (TECLAS_DIRECCION[e.key]) { e.preventDefault(); responder(TECLAS_DIRECCION[e.key]); }
  }
  document.addEventListener("keydown", tecla);
  function salir() { cancelAnimationFrame(animacion); document.removeEventListener("keydown", tecla); }

  // ---- Fin de la partida (no quedan palabras o se pulsa "Finalizar") ----
  function terminar() {
    salir();
    bloqueada = true;
    const partida = {
      fecha: new Date().toISOString(),  // fecha y hora (en formato estándar; se muestra en hora local)
      juego: "unoDeCuatro",
      categoria,                        // "adjetivos" (más adelante, otros tipos de palabra)
      palabras: aciertos + fallos,      // palabras jugadas (la que estaba en pantalla al finalizar no cuenta)
      aciertos,
      fallos,                           // todos los fallos, incluidos los de tiempo
      fallosTiempo,                     // de ellos, cuántos por acabarse el tiempo
      segundos: Math.round((Date.now() - inicio) / 1000), // tiempo total de la partida
      segundosPorPalabra: segundos
    };
    const guardada = partida.palabras > 0 && guardarPartida(partida);
    app.innerHTML = `<h2>Uno de cuatro · ${esc(conHiragana(titulo))} · Resultado</h2>
      <p class="grande">${aciertos} / ${partida.palabras}</p>
      <p>✅ Aciertos: ${aciertos} · ❌ Fallos: ${fallos} (⏱ por tiempo: ${fallosTiempo}) · Tiempo: ${formatoDuracion(partida.segundos)}</p>
      <p class="aviso">${guardada ? "Partida guardada en tu histórico." : partida.palabras ? "Sin sesión o sin conexión: esta partida no se guarda." : "No has jugado ninguna palabra."}</p>
      <button id="otra" class="principal">Jugar otra vez</button>
      ${tablaHistorial("unoDeCuatro", categoria)}`;
    $("#otra").onclick = () => partidaUnoDeCuatro(items, categoria, titulo);
  }
  $("#uc-fin").onclick = terminar;

  siguiente();
}

// ---- Histórico de partidas (lo usarán todos los juegos de este tipo) ----
// 75 → "1:15"
const formatoDuracion = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
// Tabla con las últimas partidas de un juego y categoría (las más recientes arriba)
function tablaHistorial(juego, categoria, cuantas = 10) {
  if (!usuario) return `<p class="aviso">Inicia sesión para guardar el histórico de tus partidas.</p>`;
  const mias = historial.filter((h) => h.juego === juego && h.categoria === categoria)
    .sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, cuantas);
  if (!mias.length) return `<p class="aviso">Aún no hay partidas guardadas.</p>`;
  const fecha = (iso) => new Date(iso).toLocaleString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  return `<h3>Últimas partidas</h3>
    <div class="tabla-desplazable"><table class="historial">
      <tr><th>Fecha</th><th>Palabras</th><th>✅</th><th>❌</th><th>⏱</th><th>Tiempo</th></tr>
      ${mias.map((h) => `<tr><td>${fecha(h.fecha)}</td><td>${h.palabras}</td><td>${h.aciertos}</td><td>${h.fallos}</td>
        <td>${h.fallosTiempo}</td><td>${formatoDuracion(h.segundos)}</td></tr>`).join("")}
    </table></div>
    <p class="aviso">❌ = todos los fallos · ⏱ = de ellos, por tiempo.</p>`;
}

// ================= 9d. NOMBRES Y VERBOS (como los adjetivos) =================
// Las palabras salen de palabras.js: NOMBRES_CLASE y VERBOS_CLASE (vistas en clase).
// Cada grupo del menú tiene: Frases con..., Repaso de..., Uno de cuatro (y los verbos, además, Forma -masu).
// En Configuración se eligen las palabras que salen ("Elegir nombres" / "Elegir verbos"): se guardan las
// desmarcadas en config.nombres.excluidos y config.verbos.excluidos.
const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// Kanji de una palabra, si tiene tarjeta en ejemplos.js con ese mismo anverso
const kanjiDeTarjeta = (jp) => { const t = datos.tarjetas.find((x) => x.anverso === jp); return (t && t.kanji) || ""; };
// Cada palabra queda así: { jp, es, grupo (para la lista de elegir), clave (para guardar), kanji, info? }
const PALABRAS = {
  nombres: {
    singular: "nombre", plural: "nombres",
    lista: () => NOMBRES_CLASE.flatMap(([grupo, palabras]) => palabras.map(([jp, es]) =>
      ({ jp, es: mayuscula(es), grupo, clave: jp + "|" + es, kanji: kanjiDeTarjeta(jp) })))
  },
  verbos: {
    singular: "verbo", plural: "verbos",
    // info = lo que se enseña después de contestar: "grupo 2 · たべます"
    lista: () => VERBOS_CLASE.map(([jp, raiz, es, g]) =>
      ({ jp, es: mayuscula(es), raiz, g, grupo: `Grupo ${g}`, clave: jp + "|" + raiz, kanji: kanjiDeTarjeta(jp), info: `grupo ${g} · ${raiz}ます` }))
  }
};
// Solo las palabras marcadas en Configuración
const palabrasActivas = (tipo) => PALABRAS[tipo].lista().filter((p) => !config[tipo].excluidos.includes(p.clave));

// Aviso cuando hay muy pocas palabras marcadas para jugar (como pocosAdjetivos)
function pocasPalabras(tipo, minimo, motivo = "") {
  const { singular, plural } = PALABRAS[tipo];
  app.innerHTML = `<p class="aviso">${motivo} Hay que marcar al menos ${minimo} ${minimo === 1 ? singular : plural} para este ejercicio.
    Elígelos en Configuración → "Elegir ${plural}".</p>
    <button id="ir-elegir">Elegir ${plural}</button>`;
  $("#ir-elegir").onclick = () => verElegirPalabras(tipo);
}

// Pantalla para marcar y desmarcar palabras, por grupos (como "Elegir adjetivos")
function verElegirPalabras(tipo) {
  const { plural } = PALABRAS[tipo];
  const todas = PALABRAS[tipo].lista();
  const excluidos = new Set(config[tipo].excluidos);
  const grupos = [...new Set(todas.map((p) => p.grupo))]; // en el orden de palabras.js
  const casilla = (p) => `<label class="adj-elegir">
      <input type="checkbox" data-clave="${esc(p.clave)}" ${excluidos.has(p.clave) ? "" : "checked"}>
      <span class="jp">${esc(p.jp)}${p.kanji ? ` <small>${esc(p.kanji)}</small>` : ""}</span><span class="es">${esc(p.es)}</span></label>`;
  // data-n = número del grupo, para saber qué casillas marcan sus botones
  const bloque = (g, n) => `<fieldset>
      <legend>${esc(conHiragana(g))}</legend>
      <div class="fila"><button class="todos" data-n="${n}" data-marcar="1">Marcar todos</button>
        <button class="todos secundario" data-n="${n}" data-marcar="">Desmarcar todos</button></div>
      <div class="lista-adj" data-n="${n}">${todas.filter((p) => p.grupo === g).map(casilla).join("")}</div>
    </fieldset>`;
  app.innerHTML = `<h2>Elegir ${plural}</h2>
    <p class="aviso">Todos los ${plural} de esta lista han salido en clase. Solo los marcados salen en los ejercicios de ${plural}
      (Frases, Repaso y Uno de cuatro${tipo === "verbos" ? ", Forma -masu y Unir" : ""}) y en el grupo "Todos los ${plural}" de Test y Tarjetas.</p>
    <p class="marcador"><b id="cuantos-pal"></b> <button id="marcar-todo">Marcar todos</button>
      <button id="volver-config" class="secundario">Volver a Configuración</button></p>
    ${grupos.map(bloque).join("")}`;

  function guardar() {
    const cajas = [...app.querySelectorAll(".lista-adj input")];
    config[tipo].excluidos = cajas.filter((c) => !c.checked).map((c) => c.dataset.clave);
    guardarConfig();
    $("#cuantos-pal").textContent = `${cajas.filter((c) => c.checked).length} de ${cajas.length} ${plural} marcados`;
  }
  app.querySelectorAll(".lista-adj input").forEach((c) => { c.onchange = guardar; });
  app.querySelectorAll(".todos").forEach((b) => {
    b.onclick = () => {
      app.querySelectorAll(`.lista-adj[data-n="${b.dataset.n}"] input`).forEach((c) => { c.checked = !!b.dataset.marcar; });
      guardar();
    };
  });
  $("#marcar-todo").onclick = () => { app.querySelectorAll(".lista-adj input").forEach((c) => { c.checked = true; }); guardar(); };
  $("#volver-config").onclick = verConfiguracion;
  app.scrollIntoView();
  guardar();
}

// ----- Frases con nombres y Frases con verbos (huecos generados por palabras.js) -----
const TIPOS_FRASES = {
  nombres: [["mezcla", "Todo mezclado"], ["basicas", "Esto es..., profesiones, de quién es, gustos"],
    ["existencia", "Hay... en... (あります / います)"], ["clase", "Frases de clase (todas)"]],
  verbos: [["mezcla", "Todo mezclado"], ["accion", "Verbo con su complemento (を, に, で, へ)"],
    ["hora", "A qué hora (に)"], ["existencia", "Hay / había (あります / います)"], ["clase", "Frases de clase (todas)"]]
};
// Resumen de reglas (de tus apuntes) que se puede abrir y cerrar encima de cada frase
const RECORDATORIOS = {
  nombres: `<p><b>は</b> marca el tema: わたし<b>は</b> がくせいです. <b>の</b> es "de": せんせい<b>の</b> ほん.</p>
    <p><b>Hay ... en ...:</b> lugar + <b>に</b> + cosa + <b>が</b> + あります (cosas) / います (personas y animales).</p>
    <p><b>と</b> une sustantivos ("y", lista cerrada); <b>や ... など</b>, lista abierta ("etc.").</p>
    <p>Ser: です / でした; negativo: ではありません.</p>`,
  verbos: `<table><tr><th></th><th>afirmativo</th><th>negativo</th></tr>
      <tr><th>presente</th><td>ます</td><td>ません</td></tr>
      <tr><th>pasado</th><td>ました</td><td>ませんでした</td></tr></table>
    <p>La raíz es la forma ます sin ます: G1 "u" → "i" (かう → かい); G2 quita る (たべる → たべ); する → し, くる → き.</p>
    <p><b>を</b> complemento directo (y "por" con caminar, pasear, cruzar); <b>へ / に</b> a dónde se va; <b>で</b> dónde se hace algo;
      <b>に</b> a qué hora.</p>`
};
const cabeceraFrases = (tipo) => `<select id="tipo-frases" aria-label="Tipo de frase">${TIPOS_FRASES[tipo].map(([valor, texto]) =>
    `<option value="${valor}" ${valor === config[tipo].tipo ? "selected" : ""}>${texto}</option>`).join("")}</select>
  <details class="recordatorio"><summary>Recordatorio de reglas</summary>${RECORDATORIOS[tipo]}</details>`;

// Genera frases nuevas del tipo elegido y empieza (al abrir la pestaña y al cambiar el tipo)
function abrirFrases(tipo, sub = config[tipo].tipo) {
  config[tipo].tipo = sub;
  guardarConfig();
  const permitidos = new Set(palabrasActivas(tipo).map((p) => (tipo === "verbos" ? p.clave : p.jp)));
  const generar = tipo === "verbos" ? generarVerbos : generarNombres;
  const clave = tipo === "verbos" ? "frasesVerbos" : "frasesNombres"; // nombre de la lista en "datos" y en la sesión
  datos[clave] = generar(config.adjetivos.cantidad, sub, permitidos);
  if (!datos[clave].length) return pocasPalabras(tipo, 1, `Ninguno de los ${PALABRAS[tipo].plural} marcados se usa en estas frases.`);
  nuevaSesion(clave);
  verHuecos(0, clave);
}

// Cabeceras de los huecos generados (las usa verHuecos): html de arriba, título y función para cambiar de tipo
const CABECERAS_HUECOS = {
  adjetivos: { html: cabeceraAdjetivos, titulo: "Completa la frase: elige cada palabra, también la terminación", abrir: abrirAdjetivos },
  frasesNombres: { html: () => cabeceraFrases("nombres"), titulo: "Completa la frase: elige cada nombre y cada partícula",
    abrir: (sub) => abrirFrases("nombres", sub) },
  frasesVerbos: { html: () => cabeceraFrases("verbos"), titulo: "Completa la frase: elige la raíz del verbo y su terminación",
    abrir: (sub) => abrirFrases("verbos", sub) }
};

// Repaso y Uno de cuatro de nombres y verbos: los mismos juegos que los de adjetivos
function verRepasoPalabras(tipo) {
  const todas = palabrasActivas(tipo);
  if (todas.length < 4) return pocasPalabras(tipo, 4);
  verRepaso(todas, PALABRAS[tipo].plural, () => verRepasoPalabras(tipo));
}
function verUnoDeCuatroPalabras(tipo) {
  const todas = palabrasActivas(tipo);
  if (todas.length < 4) return pocasPalabras(tipo, 4);
  verUnoDeCuatro(todas, tipo, mayuscula(PALABRAS[tipo].plural));
}

// ----- Forma -masu: escribir la forma ます de un verbo -----
// Sale un verbo en forma de diccionario (たべる) y una forma: presente o pasado, afirmativo o negativo.
// Se escribe la respuesta con el teclado japonés, en hiragana o con kanji (たべます o 食べます).
// Las falladas se repiten como en el test (mismos ajustes de Configuración → Test).
function verFormaMasu() {
  const verbos = palabrasActivas("verbos");
  if (!verbos.length) return pocasPalabras("verbos", 1);
  const { repetirFallos, minEspera, maxEspera } = config.test;
  // Preguntas: verbos al azar (si se piden más preguntas que verbos, se repiten) y una forma al azar
  const lista = [];
  while (lista.length < config.verbos.masuCantidad) {
    mezclar(verbos).forEach((v) => { if (lista.length < config.verbos.masuCantidad) lista.push({ v, forma: alAzar(FORMAS_MASU) }); });
  }
  const total = lista.length;
  const vistas = new Set();
  let i = 0, puntos = 0, repasos = 0;
  // Las cuatro formas de un verbo, para enseñarlas al contestar
  const tablaFormas = (v) => `<table class="tabla-masu"><tr><th></th><th>afirmativo</th><th>negativo</th></tr>
      <tr><th>presente</th><td>${v.raiz}ます</td><td>${v.raiz}ません</td></tr>
      <tr><th>pasado</th><td>${v.raiz}ました</td><td>${v.raiz}ませんでした</td></tr></table>`;
  // Cómo se forma, según el grupo (de tus apuntes)
  const regla = (v) => v.g === 1 ? `Grupo 1: la "u" final pasa a "i" (${v.jp} → ${v.raiz})`
    : v.g === 2 ? `Grupo 2: se quita el る (${v.jp} → ${v.raiz})` : `Grupo 3: する → し, くる → き (${v.jp} → ${v.raiz})`;

  function mostrar() {
    if (i >= lista.length) {
      app.innerHTML = `<h2>Forma -masu · Resultado</h2><p class="grande">${puntos} / ${total}</p>
        <p class="aviso">Aciertos a la primera.${repetirFallos ? ` Veces que se ha repetido una pregunta por fallarla: ${repasos}.` : ""}</p>
        <button id="rep">Otra ronda</button>`;
      $("#rep").onclick = verFormaMasu;
      return;
    }
    const p = lista[i], { v, forma } = p;
    const esRepaso = vistas.has(p);
    const correcta = v.raiz + forma[0];
    app.innerHTML = `
      <p class="prog">${esRepaso ? "Repaso de una pregunta fallada" : `Pregunta ${vistas.size + 1} de ${total}`}</p>
      <p class="palabra-central" lang="ja">${esc(v.jp)}</p>
      <p class="aviso centrado">${esc(v.es)}</p>
      <h2>Escribe la forma ます en <b>${forma[1]}</b></h2>
      <input id="resp" class="entrada" autocomplete="off" autocapitalize="off" spellcheck="false"
        lang="ja" placeholder="Escribe en japonés" aria-label="Tu respuesta">
      <div id="aviso-teclado" class="aviso-teclado" role="status"></div>
      <div class="fila"><button id="comp">Comprobar</button><button id="sig" hidden>Siguiente</button></div>
      <p id="fb" class="fb"></p>`;
    const entrada = $("#resp");
    const valeEscritura = vigilarJapones([entrada], $("#aviso-teclado")); // el romaji no vale (sección 10)
    // La misma forma con kanji: también vale, y se enseña al contestar
    const conKanji = (KANJI_VERBOS[`${v.jp}|${v.raiz}`] || []).map((raiz) => raiz + forma[0]);
    let hecho = false;
    function comprobar() {
      const dada = entrada.value;
      if (!dada.trim() || !valeEscritura()) return;
      hecho = true;
      const acierto = [correcta, ...conKanji].some((x) => limpiar(x) === limpiar(dada));
      registrarActividad("formaMasu", acierto); // para el calendario
      if (!esRepaso) { vistas.add(p); if (acierto) puntos++; } // la puntuación solo cuenta el primer intento
      if (!acierto && repetirFallos) { lista.splice(i + 1 + aleatorio(minEspera, maxEspera), 0, p); repasos++; }
      entrada.readOnly = true;
      entrada.classList.add(acierto ? "ok" : "mal");
      $("#fb").innerHTML = `${acierto ? "¡Correcto!" : `Incorrecto: es <b lang="ja">${esc(correcta)}</b>${conKanji.length ? ` (<span lang="ja">${esc(conKanji[0])}</span>)` : ""}.
        ${repetirFallos ? "Esta pregunta se repetirá." : ""}`}<br>${esc(regla(v))}${tablaFormas(v)}`;
      $("#comp").hidden = true;
      $("#sig").hidden = false;
      $("#sig").focus();
    }
    const siguiente = () => { i++; mostrar(); };
    $("#comp").onclick = comprobar;
    $("#sig").onclick = siguiente;
    entrada.onkeydown = (e) => { if (esIntro(e)) { e.preventDefault(); if (!hecho) comprobar(); } }; // Intro comprueba
    entrada.focus();
  }
  mostrar();
}

// ================= 10. PRÁCTICA (ejercicios de la práctica evaluable), VOZ Y TECLADO JAPONÉS =================
// ----- VOZ: leer en japonés (síntesis de voz) -----
// Usa la síntesis de voz del navegador (Web Speech API): speechSynthesis lee un texto en voz alta.
// No hace falta instalar nada, pero cada dispositivo trae voces distintas, y algunas suenan raras
// (o ni siquiera son japonesas: si no hay voz japonesa, el navegador lee con la voz en español).
// Por eso la app busca la MEJOR voz japonesa que haya y la usa siempre. Las mejores son gratis:
//   - Microsoft Edge (Windows, Mac, Android): voces "Natural" en línea (Nanami, Keita...), muy naturales.
//   - Chrome: "Google 日本語".   - iPhone/Mac: Kyoko u O-ren (mejor si están en versión "mejorada").
// En Configuración → "Voz japonesa" puedes elegir otra voz y la velocidad, y probarla.
let vozJapones = null;           // la voz que se usará (un objeto SpeechSynthesisVoice) o null si no hay
let avisoSinVozDado = false;     // el aviso de "no hay voz japonesa" solo se da una vez
let rellenarVoces = null;        // Configuración pone aquí la función que rellena su lista de voces
// Todas las voces japonesas del dispositivo
const vocesJaponesas = () => ("speechSynthesis" in window ? speechSynthesis.getVoices() : [])
  .filter((v) => /^ja([-_]|$)/i.test(v.lang));
// Da puntos a una voz según su nombre: más puntos = suena más natural
function puntosVoz(v) {
  const n = v.name;
  let p = 0;
  if (/natural|neural/i.test(n)) p += 50;          // voces neuronales de Edge: las mejores
  if (/online/i.test(n)) p += 10;
  if (/google/i.test(n)) p += 40;                  // la de Chrome, también muy buena
  if (/premium|enhanced|mejorada|siri/i.test(n)) p += 35; // versiones de calidad de Apple
  if (/kyoko|o-ren|otoya|hattori/i.test(n)) p += 20;      // voces de Apple
  if (/nanami|keita|aoi|daichi|mayu|naoki|shiori/i.test(n)) p += 15; // voces "Natural" de Microsoft
  if (/haruka|ayumi|ichiro|sayaka/i.test(n)) p -= 10;     // voces antiguas de Windows (más robóticas)
  return p;
}
// Elige la voz: la que hayas escogido en Configuración o, si no, la que más puntos tenga
function elegirVoz() {
  const voces = vocesJaponesas();
  const escogida = voces.find((v) => v.name === config.voz.nombre);
  vozJapones = escogida || voces.sort((a, b) => puntosVoz(b) - puntosVoz(a))[0] || null;
  return vozJapones;
}
// Las voces se cargan poco a poco (sobre todo en Chrome): cuando llegan, se vuelve a elegir
if ("speechSynthesis" in window) {
  elegirVoz();
  speechSynthesis.addEventListener("voiceschanged", () => {
    elegirVoz();
    if (rellenarVoces) rellenarVoces(); // si Configuración está abierta, actualiza la lista
  });
}
// Lee un texto en japonés. lento = true lee más despacio (para repetir con calma).
// alTerminar (opcional) se ejecuta cuando acaba de hablar.
function hablar(texto, lento, alTerminar) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel(); // corta lo que estuviera sonando
  // Los corchetes de los ejercicios ([ねこ]) no se leen
  const limpio = String(texto).replace(/[\[\]{}]/g, "");
  if (!vozJapones) elegirVoz();
  if (!vozJapones && !avisoSinVozDado) {
    avisoSinVozDado = true;
    avisar("Tu dispositivo no tiene una voz japonesa instalada y puede sonar rara. Mira Configuración → Voz japonesa.");
  }
  const decir = (voz) => {
    const frase = new SpeechSynthesisUtterance(limpio);
    frase.lang = "ja-JP";
    if (voz) frase.voice = voz;
    frase.rate = config.voz.velocidad * (lento ? 0.7 : 1); // 1 = velocidad normal
    frase.onend = () => { if (alTerminar) alTerminar(); };
    // Las voces "en línea" (Natural, Google) necesitan internet: si fallan, se repite con una voz del dispositivo
    frase.onerror = (e) => {
      const local = vocesJaponesas().filter((v) => v.localService).sort((a, b) => puntosVoz(b) - puntosVoz(a))[0];
      if (voz && !voz.localService && e.error !== "interrupted" && e.error !== "canceled") decir(local || null);
    };
    speechSynthesis.speak(frase);
  };
  decir(vozJapones);
}
// Para comparar solo las letras: quita espacios y signos y unifica caracteres parecidos
const limpiar = (t) => t.normalize("NFKC").replace(/[\s、。,.!?！？・「」]/g, "");
// Katakana → hiragana (en Unicode están a 96 posiciones de distancia): así ラーメン = らーめん
const aHiragana = (t) => t.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
// Para comparar romaji: minúsculas y sin espacios, guiones ni apóstrofos
const limpiarRomaji = (t) => t.normalize("NFKC").toLowerCase().replace(/[\s'’\-]/g, "");

// ----- Escribir en japonés (el romaji no vale) -----
// En los ejercicios de escribir se usa el teclado japonés del móvil o del ordenador. Si la respuesta lleva letras
// latinas (romaji), no se corrige ni cuenta como fallo: sale un aviso y se puede cambiar.
// La única excepción es la parte 2 de la Práctica (hiragana → romaji).

// Cómo activar el teclado japonés. Sale en el aviso y en Configuración
const AYUDA_TECLADO = `<details class="aviso"><summary>Cómo activar el teclado japonés (gratis)</summary>
  <ul>
    <li><b>Android (Gboard):</b> abre el teclado → ⚙️ → Idiomas → Añadir teclado → Japonés, y elige QWERTY o 12 teclas.
      Para cambiar de idioma, toca 🌐 o mantén pulsada la barra espaciadora.</li>
    <li><b>iPhone:</b> Ajustes → General → Teclado → Teclados → Añadir nuevo teclado → Japonés, y elige Romaji (QWERTY) o Kana.
      Para cambiar de idioma, toca 🌐.</li>
    <li><b>Windows:</b> Configuración → Hora e idioma → Idioma y región → Agregar un idioma → Japonés.
      Para cambiar de idioma, pulsa Windows + Espacio. Junto al reloj tiene que verse あ; si pone A, tócala.</li>
  </ul>
  En QWERTY pulsas <b>k</b> y <b>a</b> y sale <span lang="ja">か</span>. La barra espaciadora o las sugerencias lo cambian a katakana o kanji,
  e Intro lo confirma. Para <span lang="ja">ん</span>, pulsa <b>n</b> dos veces.</details>`;

// Mira si un texto se puede dar por contestado. Devuelve "" si está bien o el aviso que hay que enseñar.
//   admite: "japones" (hiragana, katakana y kanji), "hiragana", "katakana" o "lectura" (kana, sin kanji ni cifras)
//   permitidas: letras latinas que sí lleva la solución, como la T de Tシャツ
// \p{Script=...} es una forma de decir "cualquier letra de este alfabeto" (Han son los kanji)
function problemaEscritura(texto, admite, permitidas = []) {
  const t = texto.normalize("NFKC"); // las letras anchas (ａｂｃ) pasan a normales
  const latinas = t.match(/\p{Script=Latin}+/gu) || [];
  if (latinas.some((l) => !permitidas.includes(l.toUpperCase()))) return "Escribe en japonés: el romaji no vale.";
  const kanji = /[\p{Script=Han}\d]/u.test(t);
  if (admite === "lectura" && kanji) return "Aquí se pregunta cómo se lee: escríbelo en hiragana, sin kanji ni cifras.";
  if (admite === "hiragana" && (kanji || /\p{Script=Katakana}/u.test(t))) return "Esta respuesta va solo en hiragana.";
  if (admite === "katakana" && (kanji || /\p{Script=Hiragana}/u.test(t))) return "Esta respuesta va solo en katakana.";
  return "";
}
// Vigila una o varias casillas y enseña el aviso en "caja" (un <div class="aviso-teclado" role="status">).
// Devuelve una función que dice si se puede corregir; hay que llamarla al pulsar "Comprobar".
function vigilarJapones(casillas, caja, admite = "japones", permitidas = []) {
  let actual = "";
  const revisar = () => {
    const mala = casillas.find((x) => problemaEscritura(x.value, admite, permitidas));
    const problema = mala ? problemaEscritura(mala.value, admite, permitidas) : "";
    if (problema !== actual) { // solo se vuelve a pintar si cambia, para no cerrar la ayuda mientras se lee
      actual = problema;
      caja.innerHTML = problema && `<p>${problema}</p>${problema.includes("romaji") ? AYUDA_TECLADO : ""}`;
    }
    return mala;
  };
  casillas.forEach((x) => {
    // isComposing: el teclado japonés está a medias (la k antes de か), así que todavía no se dice nada
    x.addEventListener("input", (e) => { if (!e.isComposing) revisar(); });
    x.addEventListener("compositionend", revisar);
  });
  return () => { const mala = revisar(); if (mala) mala.focus(); return !mala; };
}
// ¿Se ha pulsado Intro para contestar? No cuenta el Intro que confirma una palabra en el teclado japonés
// (isComposing; Safari no lo pone, pero da el código 229)
const esIntro = (e) => e.key === "Enter" && !e.isComposing && e.keyCode !== 229;

// Desplegable con las partes de la práctica; se conecta con conectarPractica()
const cabeceraPractica = (id) => `<select id="parte-practica" aria-label="Parte de la práctica">${PARTES_PRACTICA.map((p) =>
  `<option value="${p}" ${p === id ? "selected" : ""}>${esc(PRACTICA[p].titulo)}</option>`).join("")}</select>`;
const conectarPractica = () => { $("#parte-practica").onchange = (e) => abrirPractica(e.target.value); };

// Abre una parte. Las de ordenar usan verOrdenar; el resto, rondaPractica.
function abrirPractica(id = config.practica.parte) {
  if (!PARTES_PRACTICA.includes(id)) id = "p1";
  config.practica.parte = id;
  guardarConfig(); // se recuerda la última parte elegida
  if (PRACTICA[id].tipo === "ordenar") {
    const tipo = id === "p5" ? "practicaOrdenar" : "practicaOrdenar2";
    nuevaSesion(tipo);
    return verOrdenar(0, tipo);
  }
  rondaPractica(id);
}

// Ronda de preguntas de una parte (kana, romaji u opción). Igual que el test: las falladas se repiten
// tras un número de preguntas al azar, según Configuración.
function rondaPractica(id) {
  const parte = PRACTICA[id];
  const { repetirFallos, minEspera, maxEspera } = config.practica;
  const lista = mezclar(typeof parte.items === "function" ? parte.items() : parte.items);
  const total = lista.length;
  const vistas = new Set();
  let i = 0, puntos = 0, repasos = 0;
  const cabecera = `${cabeceraPractica(id)}${parte.ayuda ? `<p class="aviso">${esc(parte.ayuda)}</p>` : ""}`;

  function mostrar() {
    if (i >= lista.length) {
      app.innerHTML = `${cabecera}<h2>Resultado</h2><p class="grande">${puntos} / ${total}</p>
        <p class="aviso">Aciertos a la primera.${repetirFallos ? ` Veces que se ha repetido una pregunta por fallarla: ${repasos}.` : ""}</p>
        <button id="rep">Repetir</button>`;
      conectarPractica();
      $("#rep").onclick = () => rondaPractica(id);
      return;
    }
    const p = lista[i];
    const esRepaso = vistas.has(p);
    const progreso = `<p class="prog">${esRepaso ? "Repaso de una pregunta fallada" : `Pregunta ${vistas.size + 1} de ${total}`}</p>`;
    // Se anota el resultado (solo cuenta el primer intento) y, si falla, se vuelve a meter en la cola
    const resolver = (acierto) => {
      registrarActividad("practica", acierto); // para el calendario
      if (!esRepaso) { vistas.add(p); if (acierto) puntos++; }
      if (!acierto && repetirFallos) { lista.splice(i + 1 + aleatorio(minEspera, maxEspera), 0, p); repasos++; }
      return acierto ? "¡Correcto!" : `Incorrecto. Esta pregunta ${repetirFallos ? "se repetirá" : "no se repetirá"}.`;
    };

    if (parte.tipo === "opcion") {
      app.innerHTML = `${cabecera}${progreso}<h2>${esc(p.pregunta)}</h2>
        ${opcionesHtml(mezclar([p.correcta, ...p.incorrectas]))}
        <p id="fb" class="fb"></p><div id="solucion" class="solucion" hidden></div><button id="sig" hidden>Siguiente</button>`;
      conectarPractica();
      conectarVerOpciones(); // mismo ajuste que el test: "Mostrar respuestas"
      app.querySelectorAll(".op").forEach((boton) => {
        boton.onclick = () => {
          const acierto = boton.textContent === p.correcta;
          const mensaje = resolver(acierto);
          app.querySelectorAll(".op").forEach((b) => { b.disabled = true; if (b.textContent === p.correcta) b.classList.add("ok"); });
          if (!acierto) boton.classList.add("mal");
          $("#fb").textContent = mensaje;
          if (id === "p6") ponerSolucion($("#solucion"), p.jp || p.pregunta, p.correcta); // la única parte de opción con frases
          $("#sig").hidden = false;
        };
      });
      $("#sig").onclick = () => { i++; mostrar(); };
      return;
    }

    // Escribir la respuesta: "kana" (en japonés: hiragana, katakana o kanji) o "romaji" (kana -> romaji)
    const kana = parte.tipo === "kana";
    const aKanji = parte.destino === "kanji";
    // En los de escribir en japonés se puede contestar a mano (escritura.js) o con el teclado
    const aMano = kana && config.practica.entrada === "mano";
    const cambioModo = kana ? `<button id="modo" class="modo-entrada">${aMano ? "⌨️ Usar el teclado" : "✍️ Escribir a mano"}</button>` : "";
    app.innerHTML = `${cabecera}${progreso}
      <h2 class="palabra-practica" lang="${kana && !aKanji ? "en" : "ja"}">${esc(p.p)}</h2>
      ${aMano ? `<div id="pizarra"></div>` : `
      <input id="resp" class="entrada" autocomplete="off" autocapitalize="off" spellcheck="false"
        ${kana ? `lang="ja"` : ""} placeholder="Escribe en ${kana ? parte.destino : "romaji"}" aria-label="Tu respuesta">
      <div id="aviso-teclado" class="aviso-teclado" role="status"></div>`}
      <div class="fila"><button id="comp">Comprobar</button><button id="sig" hidden>Siguiente</button>${cambioModo}</div>
      <p id="fb" class="fb"></p>`;
    conectarPractica();
    const entrada = $("#resp");
    // Lo que se ha contestado, sea a mano o con el teclado
    const pizarra = aMano ? Escritura.crear($("#pizarra"), { conjunto: parte.destino }) : null;
    const respuesta = () => aMano ? pizarra.valor() : entrada.value;
    // Con el teclado, en las partes de escribir en japonés el romaji no vale
    const valeEscritura = kana && !aMano ? vigilarJapones([entrada], $("#aviso-teclado"), aKanji ? "japones" : parte.destino) : () => true;
    let hecho = false;
    function comprobar() {
      const dada = respuesta();
      if (!dada.trim() || !valeEscritura()) return;
      hecho = true;
      const validas = [p.r, ...(p.alt || [])];
      const acierto = kana ? validas.some((v) => limpiar(v) === limpiar(dada))
        : validas.some((v) => limpiarRomaji(v) === limpiarRomaji(dada));
      const mensaje = resolver(acierto);
      if (aMano) { pizarra.bloquear(); pizarra.marcar(acierto ? "ok" : "mal"); }
      else { entrada.readOnly = true; entrada.classList.add(acierto ? "ok" : "mal"); }
      $("#fb").textContent = `${mensaje} ${acierto ? "" : `Era: ${p.r}. `}${p.es ? `(${p.es})` : ""}`.trim();
      $("#comp").hidden = true;
      $("#sig").hidden = false;
      if ($("#modo")) $("#modo").hidden = true; // ya contestada: no se cambia de modo a mitad
    }
    const siguiente = () => { i++; mostrar(); };
    $("#comp").onclick = comprobar;
    $("#sig").onclick = siguiente;
    // Cambiar entre a mano y teclado: se recuerda en la configuración y se vuelve a pintar la misma pregunta
    if ($("#modo")) $("#modo").onclick = () => {
      config.practica.entrada = aMano ? "teclado" : "mano";
      guardarConfig();
      mostrar();
    };
    if (aMano) return; // a mano no hay campo de texto, así que no hace falta lo del Intro
    // Intro comprueba o pasa a la siguiente
    entrada.onkeydown = (e) => { if (esIntro(e)) { e.preventDefault(); hecho ? siguiente() : comprobar(); } };
    entrada.focus();
  }
  mostrar();
}

// ================= 10c. TRADUCIR FRASES (escribes la traducción y te corriges tú) =================
// Sale una frase en japonés o en español y escribes su traducción. Al comprobar se ve la solución y si
// coincide exactamente, pero decides tú si has acertado: una frase se puede traducir bien de muchas formas.
// En la solución, cada palabra japonesa es un recuadro que abre su ficha (ficha-palabra.js).
// Las frases están en frases.js y el significado de cada palabra en diccionario.js.
const DIRECCIONES_TRADUCIR = { mezcla: "Mezcladas", aEspanol: "De japonés a español", aJapones: "De español a japonés" };

// Todas las frases preparadas: { trozos, lectura, es: [traducciones], nota, k (kanji o ""), clase (true / false) }
// Se preparan la primera vez que hacen falta y se guardan, porque separarlas en palabras lleva un momento.
let frasesPreparadas = null;
function frasesTraducir() {
  if (!frasesPreparadas) {
    const preparar = (jp, es, extra) => {
      const trozos = Palabras.separar(jp);
      return { trozos, lectura: Palabras.lectura(trozos), es: es.split("|"), nota: "", k: "", clase: false, ...extra };
    };
    frasesPreparadas = [
      ...FRASES_DE_CLASE.map(([jp, es, nota = ""]) => preparar(jp, es, { nota, clase: true })),
      ...FRASES_DE_KANJI.map(([k, jp, es, opciones]) => preparar(jp, es, { k, ...opciones }))
    ];
  }
  return frasesPreparadas;
}
// Qué frases entran: [valor del desplegable, texto, condición]
const ORIGENES_TRADUCIR = [
  ["todas", () => "Todas", () => true],
  ["clase", () => "De clase", (f) => f.clase],
  ["kanji", () => "De kanji (かんじ), todas", (f) => f.k],
  ["kanjiHasta", () => `De kanji (かんじ), hasta el ${config.kanji.hasta}`, (f) => f.k && kanjiActivos().some((x) => x.k === f.k)]
];
const frasesDeOrigen = (valor) => frasesTraducir().filter((ORIGENES_TRADUCIR.find((o) => o[0] === valor) || ORIGENES_TRADUCIR[0])[2]);

// --- Comparar en español: no cuentan las mayúsculas, las tildes ni los signos, y da igual "7" que "siete" ---
const NUMEROS_ES = { dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, trece: 13,
  quince: 15, dieciseis: 16, diecinueve: 19, veinte: 20, veinticinco: 25, cincuenta: 50, ochenta: 80, cien: 100, mil: 1000 };
function normalizarEs(t) {
  return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") // separa las tildes de su letra y las quita
    .replace(/(\d)\.(\d{3})/g, "$1$2")                                   // 9.000 → 9000
    .replace(/[^a-z0-9+ ]/g, " ").trim().split(/\s+/).map((p) => NUMEROS_ES[p] || p).join(" ");
}
// Todas las formas de una traducción: con y sin lo que va entre paréntesis, y en masculino y en femenino ("profesor/a")
function variantesEs(es) {
  const conGenero = es.includes("/a")
    ? [es.replace(/\/a/g, ""), es.replace(/([\p{L}]+)\/a/gu, (_, p) => (p.endsWith("o") ? p.slice(0, -1) : p) + "a")] : [es];
  return conGenero.flatMap((t) => [t, t.replace(/\([^)]*\)/g, "")]).map(normalizarEs);
}
const coincideEs = (f, dada) => f.es.some((es) => variantesEs(es).includes(normalizarEs(dada)));

// --- La pantalla del ejercicio ---
function verTraducir() {
  const c = config.traducir;
  // Cada pregunta: la frase y hacia qué idioma se traduce (en "Mezcladas" se decide a cara o cruz)
  const lista = mezclar(frasesDeOrigen(c.origen)).slice(0, c.cantidad)
    .map((f) => ({ f, aJapones: c.direccion === "mezcla" ? Math.random() < 0.5 : c.direccion === "aJapones" }));
  const total = lista.length;
  const vistas = new Set(); // preguntas ya contestadas al menos una vez
  let i = 0, puntos = 0, repasos = 0;
  const cabecera = `<h2>Traducir frases</h2>
    <div class="filtros-traducir">
      <label>Traducir <select id="tr-direccion">${Object.entries(DIRECCIONES_TRADUCIR).map(([v, t]) =>
        `<option value="${v}" ${v === c.direccion ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      <label>Frases <select id="tr-origen">${ORIGENES_TRADUCIR.map(([v, t]) =>
        `<option value="${v}" ${v === c.origen ? "selected" : ""}>${esc(t())}: ${frasesDeOrigen(v).length}</option>`).join("")}</select></label>
    </div>`;
  // Al cambiar un desplegable se guarda la elección y empieza otra ronda
  function conectarCabecera() {
    $("#tr-direccion").onchange = (e) => { c.direccion = e.target.value; guardarConfig(); verTraducir(); };
    $("#tr-origen").onchange = (e) => { c.origen = e.target.value; guardarConfig(); verTraducir(); };
  }

  function mostrar() {
    if (i >= lista.length) {
      app.innerHTML = `${cabecera}<h3>Resultado</h3><p class="grande">${puntos} / ${total}</p>
        <p class="aviso">Aciertos a la primera.${c.repetirFallos ? ` Veces que se ha repetido una frase por fallarla: ${repasos}.` : ""}</p>
        <button id="rep">Otra ronda</button>`;
      conectarCabecera();
      $("#rep").onclick = verTraducir;
      return;
    }
    const p = lista[i], { f, aJapones } = p;
    const esRepaso = vistas.has(p);
    Palabras.fraseEnPantalla(f.lectura); // para que las fichas no la pongan de ejemplo
    const botonesVoz = `<button type="button" class="tr-oir" aria-label="Escuchar la frase" title="Escuchar">🔊</button>
      <button type="button" class="tr-lento" aria-label="Escuchar despacio" title="Escuchar despacio">🐢</button>`;
    app.innerHTML = `${cabecera}
      <p class="prog">${esRepaso ? "Repaso de una frase fallada" : `Frase ${vistas.size + 1} de ${total}`} · Tradúcela al ${aJapones ? "japonés" : "español"}</p>
      ${aJapones ? `<p class="frase-kanji">${esc(f.es[0])}</p>`
        : `<p class="frase-kanji ${c.furigana ? "" : "sin-furigana"}" lang="ja">${Palabras.html(f.trozos)}</p><div class="fila">${botonesVoz}</div>`}
      <textarea id="resp" class="entrada tr-entrada" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" ${aJapones ? `lang="ja"` : ""}
        placeholder="${aJapones ? "Escribe en japonés" : "En español"}" aria-label="Tu traducción"></textarea>
      <div id="aviso-teclado" class="aviso-teclado" role="status"></div>
      <div class="fila" id="tr-botones"><button id="comp" class="principal">Comprobar</button><button id="no-se" class="secundario">${NO_LO_SE}</button></div>
      <div id="resultado" hidden>
        <p id="fb" class="fb" role="status"></p>
        <p class="prog">Solución${aJapones ? "" : " (toca una palabra para ver su ficha)"}</p>
        ${aJapones ? "" : `<p class="tr-solucion">${esc(f.es[0])}</p>`}
        <div class="tr-palabras" lang="ja">${Palabras.html(f.trozos, { recuadros: true })}</div>
        ${aJapones ? `<p class="prog">Toca una palabra para ver su ficha.</p><div class="fila">${botonesVoz}</div>` : ""}
        ${f.nota ? `<p>${esc(f.nota)}</p>` : ""}
        ${f.es.length > 1 ? `<details class="recordatorio"><summary>Otras traducciones que valen</summary>
          <ul>${f.es.slice(1).map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>` : ""}
        <p class="tr-pregunta">¿Has acertado?</p>
        <div class="fila"><button id="bien">✅ He acertado</button><button id="mal">❌ He fallado</button></div>
      </div>`;
    conectarCabecera();
    Palabras.enlazar($(".tr-palabras"), f.trozos);
    app.querySelectorAll(".tr-oir").forEach((b) => { b.onclick = () => hablar(Palabras.paraVoz(f.trozos), false); });
    app.querySelectorAll(".tr-lento").forEach((b) => { b.onclick = () => hablar(Palabras.paraVoz(f.trozos), true); });

    const entrada = $("#resp");
    // Al japonés, el romaji no vale. Solo se admiten las letras que lleva la frase (la T de Tシャツ)
    const letras = Palabras.texto(f.trozos).normalize("NFKC").toUpperCase().match(/\p{Script=Latin}+/gu) || [];
    const valeEscritura = aJapones ? vigilarJapones([entrada], $("#aviso-teclado"), "japones", letras) : () => true;

    // Enseña la solución y dice si coincide. No puntúa: eso lo decides tú con los dos botones del final.
    function corregir(dada) {
      const exacta = !!dada && (aJapones ? Palabras.coincide(f.trozos, dada) : coincideEs(f, dada));
      entrada.readOnly = true;
      if (exacta) entrada.classList.add("ok");
      $("#fb").textContent = !dada ? "Esta es la solución." : exacta ? "Coincide exactamente." : "No coincide exactamente. Compárala y decide tú si la das por buena.";
      $("#fb").className = "fb " + (exacta ? "texto-ok" : "");
      $("#tr-botones").hidden = true;
      $("#aviso-teclado").hidden = true;
      $("#resultado").hidden = false;
      if (exacta) $("#bien").classList.add("principal"); // se destaca el botón más probable
      if (!dada) $("#mal").classList.add("principal");
      $("#resultado").scrollIntoView({ block: "nearest" });
    }
    // Apunta lo que has decidido y pasa a la siguiente
    function puntuar(acierto) {
      registrarActividad("traducir", acierto); // para el calendario
      if (!esRepaso) { vistas.add(p); if (acierto) puntos++; } // la puntuación solo cuenta el primer intento
      if (!acierto && c.repetirFallos) { lista.splice(i + 1 + aleatorio(c.minEspera, c.maxEspera), 0, p); repasos++; }
      i++;
      mostrar();
      window.scrollTo(0, 0);
    }
    $("#comp").onclick = () => { if (!entrada.value.trim()) entrada.focus(); else if (valeEscritura()) corregir(entrada.value.trim()); };
    $("#no-se").onclick = () => corregir("");
    $("#bien").onclick = () => puntuar(true);
    $("#mal").onclick = () => puntuar(false);
    entrada.onkeydown = (e) => { // Intro comprueba
      if (!esIntro(e)) return;
      e.preventDefault();
      if (!entrada.readOnly) $("#comp").click();
    };
    if (!esMovil()) entrada.focus(); // en el móvil no, para que el teclado no tape la frase
  }
  mostrar();
}

// ================= 11. TEORÍA (apuntes de clase) =================
// Los apuntes están en teoria.js (TEORIA): bloques en el orden de las clases, cada uno con su categoría.
// Arriba se elige qué ver: una categoría (hiragana, kanji, gramática...), una clase concreta o un texto a buscar.
// Los filtros de categoría y clase se recuerdan (config.teoria).
// Tiene dos pestañas: "Apuntes de clase" (esta sección) y "Resúmenes" (fichas de números y contadores, en resumenes.js).

// Convierte el Markdown sencillo de los apuntes en HTML: párrafos, listas (con niveles), tablas, **negrita** y *cursiva*.
function markdownAHtml(texto) {
  // Dentro de una línea: primero esc() (para que nada se lea como HTML) y después negritas y cursivas
  const enLinea = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
  const lineas = texto.split("\n");
  let html = "";
  let i = 0;
  while (i < lineas.length) {
    const linea = lineas[i];
    if (!linea.trim()) { i++; continue; } // línea vacía
    if (linea.trim().startsWith("|")) {
      // Tabla: todas las líneas seguidas que empiezan por |. La 1.ª es la cabecera y la 2.ª (|---|) se salta.
      const filas = [];
      while (i < lineas.length && lineas[i].trim().startsWith("|")) filas.push(lineas[i++].trim());
      const celdas = (fila) => fila.replace(/^\||\|$/g, "").split("|").map((c) => enLinea(c.trim()));
      const cuerpo = filas.slice(2).map((f) => `<tr>${celdas(f).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
      html += `<div class="tabla-scroll"><table><thead><tr>${celdas(filas[0]).map((c) => `<th>${c}</th>`).join("")}</tr></thead>
        <tbody>${cuerpo}</tbody></table></div>`;
      continue;
    }
    const punto = linea.match(/^(\s*)(- |\d+\. )(.*)$/); // "- texto", "  - texto" o "1. texto"
    if (punto) {
      // Lista: se abre una lista nueva (<ul> u <ol>) cada vez que se baja un nivel (2 espacios más)
      const abiertas = []; // pila con las listas abiertas: "ul" u "ol"
      while (i < lineas.length) {
        const p = lineas[i].match(/^(\s*)(- |\d+\. )(.*)$/);
        if (!p) break;
        const nivel = Math.floor(p[1].length / 2);
        const tipo = p[2] === "- " ? "ul" : "ol";
        while (abiertas.length > nivel + 1) html += `</li></${abiertas.pop()}>`;
        if (abiertas.length === nivel + 1) html += "</li>";
        else while (abiertas.length < nivel + 1) { abiertas.push(tipo); html += `<${tipo}>`; }
        html += `<li>${enLinea(p[3])}`;
        i++;
      }
      while (abiertas.length) html += `</li></${abiertas.pop()}>`;
      continue;
    }
    html += `<p>${enLinea(linea)}</p>`; // cualquier otra línea es un párrafo
    i++;
  }
  return html;
}

// "2026-09-09" → "9/9/2026"
const fechaCorta = (f) => { const [a, m, d] = f.split("-"); return `${+d}/${+m}/${a}`; };

// Título y pestañas, iguales en las dos vistas
const cabeceraTeoria = () => `<h2>Teoría</h2>
    <div class="pestanas">${[["apuntes", "Apuntes de clase"], ["resumenes", "Resúmenes"]].map(([v, nombre]) =>
      `<button type="button" data-vista="${v}" class="${config.teoria.vista === v ? "activo" : ""}" aria-pressed="${config.teoria.vista === v}">${nombre}</button>`).join("")}</div>`;
function conectarPestanasTeoria() {
  app.querySelectorAll("[data-vista]").forEach((b) => {
    b.onclick = () => { config.teoria.vista = b.dataset.vista; guardarConfig(); verTeoria(); };
  });
}

function verTeoria() {
  if (typeof TEORIA === "undefined") { // por si falta teoria.js en el servidor
    app.innerHTML = `<p class="aviso">No se encuentran los apuntes (teoria.js).</p>`;
    return;
  }
  registrarActividad("teoria"); // para el calendario
  if (config.teoria.vista === "resumenes") {
    app.innerHTML = cabeceraTeoria() + `<div id="resumenes"></div>`;
    conectarPestanasTeoria();
    Resumenes.ver($("#resumenes"));
    return;
  }
  const nombreCat = Object.fromEntries(CATEGORIAS_TEORIA); // { hiragana: "Hiragana", ... }
  const fechas = [...new Set(TEORIA.map((b) => b.fecha).filter(Boolean))]; // clases, sin repetir
  let buscar = ""; // el texto de búsqueda no se guarda: al volver a la pestaña empieza vacío

  // Botones de categoría (con cuántos bloques tiene cada una) y desplegable de clases
  const boton = (valor, texto, n) => `<button class="filtro-cat ${config.teoria.cat === valor ? "activo" : ""}" data-cat="${valor}">
      ${texto} <small>${n}</small></button>`;
  app.innerHTML = `${cabeceraTeoria()}
    <p class="aviso">Tus apuntes de clase, en el orden en que los tomaste. Filtra por tipo o por clase para repasar por separado.</p>
    <div class="filtros-teoria">
      ${boton("todas", "Todo", TEORIA.length)}
      ${CATEGORIAS_TEORIA.map(([c, nombre]) => boton(c, conHiragana(nombre), TEORIA.filter((b) => b.cat === c).length)).join("")}
      ${(typeof TEMAS_TEORIA === "undefined" ? [] : TEMAS_TEORIA).map(([c, nombre]) =>
        boton(c, "★ " + conHiragana(nombre), TEORIA.filter((b) => b.temas && b.temas.includes(c)).length)).join("")}
    </div>
    <div class="fila">
      <select id="teoria-clase" aria-label="Clase">
        <option value="todas">Todas las clases</option>
        ${fechas.map((f) => `<option value="${f}" ${config.teoria.fecha === f ? "selected" : ""}>Clase del ${fechaCorta(f)}</option>`).join("")}
      </select>
      <input type="search" id="teoria-buscar" placeholder="Buscar (p. ej. から, contadores...)" aria-label="Buscar en los apuntes">
    </div>
    <div class="fila"><button id="teoria-abrir" class="secundario">Abrir todo</button>
      <button id="teoria-cerrar" class="secundario">Cerrar todo</button> <span class="prog" id="teoria-cuantos"></span></div>
    <div id="teoria-lista"></div>`;

  // Dibuja los bloques que cumplen los filtros, agrupados por clase (con un título por cada clase)
  function dibujar() {
    const termino = buscar.trim().toLowerCase();
    // Un bloque pasa el filtro si es de esa categoría o si trata ese tema (los temas, como "Adjetivos",
    // reúnen bloques de varias categorías)
    const deFiltro = (b) => config.teoria.cat === "todas" || b.cat === config.teoria.cat || (b.temas || []).includes(config.teoria.cat);
    const bloques = TEORIA.filter((b) => deFiltro(b)
      && (config.teoria.fecha === "todas" || b.fecha === config.teoria.fecha)
      && (!termino || (b.titulo + " " + b.texto).toLowerCase().includes(termino)));
    // Se abren solos si hay pocos (una clase, una búsqueda...); si hay muchos, se ven solo los títulos
    const abiertos = bloques.length <= 8;
    let html = "", ultima = null;
    bloques.forEach((b) => {
      if (b.fecha !== ultima) { // cambia de clase: ponemos su título
        html += `<h3 class="teoria-clase">${b.fecha ? `Clase del ${fechaCorta(b.fecha)}` : "Sin fecha"}</h3>`;
        ultima = b.fecha;
      }
      html += `<details class="teoria-bloque" ${abiertos ? "open" : ""}>
          <summary>${esc(b.titulo)} <span class="etiqueta cat-${b.cat}">${nombreCat[b.cat]}</span></summary>
          <div class="teoria-texto">${markdownAHtml(b.texto)}</div>
        </details>`;
    });
    $("#teoria-lista").innerHTML = html || `<p class="aviso">No hay apuntes con estos filtros.</p>`;
    // Cada kanji de los apuntes se puede tocar para abrir su ficha (ficha-kanji.js)
    app.querySelectorAll(".teoria-texto").forEach((t) => FichaKanji.enlazar(t));
    $("#teoria-cuantos").textContent = `${bloques.length} ${bloques.length === 1 ? "bloque" : "bloques"}`;
  }

  conectarPestanasTeoria();
  app.querySelectorAll(".filtro-cat").forEach((b) => {
    b.onclick = () => {
      config.teoria.cat = b.dataset.cat;
      guardarConfig();
      app.querySelectorAll(".filtro-cat").forEach((x) => x.classList.toggle("activo", x === b));
      dibujar();
    };
  });
  $("#teoria-clase").onchange = (e) => { config.teoria.fecha = e.target.value; guardarConfig(); dibujar(); };
  $("#teoria-buscar").oninput = (e) => { buscar = e.target.value; dibujar(); };
  const abrirTodos = (abrir) => app.querySelectorAll(".teoria-bloque").forEach((d) => { d.open = abrir; });
  $("#teoria-abrir").onclick = () => abrirTodos(true);
  $("#teoria-cerrar").onclick = () => abrirTodos(false);
  dibujar();
}

// ================= 11b. ENLACES DE INTERÉS =================
// Webs útiles para practicar. La mayoría salen del curso de Moodle y de sus PDF.
// Para añadir una, copia un bloque { ... } de la lista y cambia sus datos: grupo (bajo qué título sale),
// nombre (lo que se ve), url (la dirección), texto (para qué sirve) y aviso (opcional: algo a tener en cuenta).
const ENLACES = [
  {
    grupo: "Cursos y lectura",
    nombre: "NHK やさしいことばニュース (NEWS WEB EASY)",
    url: "https://news.web.nhk/news/easy/",
    texto: "Noticias del día en japonés sencillo, con furigana en los kanji. Ideal para practicar lectura.",
    aviso: "La primera vez que entras, NHK pide confirmar el uso: pulsa el botón 「確認して進む / Continue」. " +
      "El otro botón, 「利用しない / Exit」, es para salir."
  },
  {
    grupo: "Cursos y lectura",
    nombre: "Irodori: nivel inicial (Starter)",
    url: "https://www.irodori.jpf.go.jp/en/starter/pdf.html",
    texto: "Libro gratuito de la Fundación Japón: 18 lecciones en PDF con sus audios.",
    aviso: "La página está en inglés y en japonés."
  },
  {
    grupo: "Cursos y lectura",
    nombre: "Marugoto: curso de japonés online",
    url: "https://www.marugoto-online.jp/info/esp/",
    texto: "Curso online de la Fundación Japón (niveles A1 y A2), explicado en español.",
    aviso: "Hay que registrarse en la plataforma Minato (el registro es gratis)."
  },
  {
    grupo: "Cursos y lectura",
    nombre: "El reto de Erin: autopresentación (lección 1)",
    url: "https://www.erin.jpf.go.jp/jp/lesson/01/basic/",
    texto: "Vídeo en el que Erin se presenta en clase, con guion en PDF (también en español), audio y manga."
  },
  {
    grupo: "Diccionarios y kanji",
    nombre: "Jisho: diccionario japonés-inglés",
    url: "https://jisho.org/",
    texto: "Busca palabras y kanji escribiendo en japonés, en romaji o en inglés."
  },
  {
    grupo: "Diccionarios y kanji",
    nombre: "Diccionario Rui: japonés-español",
    url: "http://www.nichiza.com/rui/rui.php",
    texto: "Diccionario en línea en español, con más de 62.000 palabras."
  },
  {
    grupo: "Diccionarios y kanji",
    nombre: "Kakijun: orden de los trazos",
    url: "https://kakijun.jp/",
    texto: "Animaciones con el orden de los trazos de kanji, hiragana y katakana. En japonés."
  },
  {
    grupo: "Fichas para imprimir",
    nombre: "Jakka: fichas de kana y kanji",
    url: "http://www.jakka.jp/",
    texto: "Fichas en PDF para practicar la escritura de hiragana, katakana y kanji. En japonés.",
    aviso: "Gratis para uso personal."
  },
  {
    grupo: "Fichas para imprimir",
    nombre: "ひよこドリル (Hiyoko Drill)",
    url: "https://hiyokodrill.com/",
    texto: "Fichas infantiles gratuitas: hiragana, katakana, números y más. En japonés."
  },
  {
    grupo: "Vídeos y canciones",
    nombre: "El kanji de 2026: el anuncio (FNN)",
    url: "https://www.youtube.com/watch?v=PRs3gGJT2FI",
    texto: "Vídeo del anuncio del kanji del año en el templo Kiyomizu de Kioto. En japonés."
  },
  {
    grupo: "Vídeos y canciones",
    nombre: "2026年の漢字: el kanji de 2026 (Kansai TV)",
    url: "https://www.youtube.com/watch?v=1fSkzAMsOZc",
    texto: "Noticia sobre el kanji del año, 嵐 (tormenta), y los que quedaron detrás. En japonés."
  },
  {
    grupo: "Vídeos y canciones",
    nombre: "Navidad en Japón: anuncio de KFC",
    url: "https://www.youtube.com/watch?v=qPed2CnLbos",
    texto: "En Japón es costumbre comer pollo frito en Navidad. En japonés."
  },
  {
    grupo: "Vídeos y canciones",
    nombre: "Navidad en Japón: anuncios X'mas Express",
    url: "https://www.youtube.com/watch?v=R0aGVYSE9X0",
    texto: "Anuncios navideños de los trenes JR Tōkai, con subtítulos en japonés."
  },
  {
    grupo: "Vídeos y canciones",
    nombre: "Navidad en Japón: iluminación de Tokio",
    url: "https://www.youtube.com/watch?v=mBVEdN4wQtI",
    texto: "Nueve sitios de Tokio famosos por sus luces de invierno. En japonés."
  },
  {
    grupo: "Vídeos y canciones",
    nombre: "Canción: さんぽ (Mi vecino Totoro)",
    url: "https://www.youtube.com/watch?v=KjqNqm23Ti0",
    texto: "Vídeo de la canción que vemos en clase."
  },
  {
    grupo: "Vídeos y canciones",
    nombre: "Canción: 上を向いて歩こう (Kyu Sakamoto)",
    url: "https://www.youtube.com/watch?v=ip2U3w6b9rU",
    texto: "Vídeo de la canción que vemos en clase, con la letra en pantalla."
  },
  {
    grupo: "Exámenes e información",
    nombre: "Fundación Japón, Madrid",
    url: "https://md.jpf.go.jp/es/",
    texto: "Actividades culturales, cine e información sobre Japón y el japonés. En español."
  },
  {
    grupo: "Exámenes e información",
    nombre: "NOKEN: examen oficial de japonés en España",
    url: "https://www.jlpt.es/Inicio.sca?id=1",
    texto: "Fechas, sedes y matrícula del examen de nivel (JLPT). En español."
  },
  {
    grupo: "Exámenes e información",
    nombre: "Cronómetro de 3 minutos",
    url: "https://chat.qwen.ai/s/deploy/t_67d2910b-5c89-48f5-9405-4bbf595ccc1e",
    texto: "Cuenta atrás de 3 minutos, por ejemplo para practicar la conversación."
  }
];

function verEnlaces() {
  // Nombres de los grupos sin repetir (un Set no admite repetidos), en el orden de la lista
  const grupos = [...new Set(ENLACES.map((e) => e.grupo))];
  app.innerHTML = `
    <h2>Enlaces de interés</h2>
    ${grupos.map((g) => `<h3>${esc(g)}</h3>
    <ul class="enlaces">
      ${ENLACES.filter((e) => e.grupo === g).map((e) => `<li>
        <a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.nombre)}</a>
        <p>${esc(e.texto)}</p>
        ${e.aviso ? `<p class="enlace-aviso">${esc(e.aviso)}</p>` : ""}
      </li>`).join("")}
    </ul>`).join("")}`;
  // target="_blank" abre el enlace en otra pestaña; rel="noopener" es por seguridad (la otra web no controla esta)
}

// ================= 12. CONFIGURACIÓN =================
// Cada cambio se guarda al momento (no hay botón "Guardar").
// Para un ajuste nuevo: añádelo a CONFIG_INICIAL (sección 1), úsalo donde haga falta
// y añade aquí su control.
function verConfiguracion() {
  // Bloque con los ajustes de repetición de un ejercicio. "clave" es el nombre en config.
  const bloque = (clave, titulo, singular, plural, extra = "") => {
    const c = config[clave];
    const desactivado = c.repetirFallos ? "" : "disabled";
    return `<fieldset>
      <legend>${titulo}</legend>${extra}
      <label class="ajuste"><span>Repetir las ${plural} que falle</span>
        <input type="checkbox" id="${clave}-repetir" ${c.repetirFallos ? "checked" : ""}></label>
      <label class="ajuste"><span>Mínimo de ${plural} de espera</span>
        <input type="number" id="${clave}-min" min="0" max="50" value="${c.minEspera}" ${desactivado}></label>
      <label class="ajuste"><span>Máximo de ${plural} de espera</span>
        <input type="number" id="${clave}-max" min="0" max="50" value="${c.maxEspera}" ${desactivado}></label>
      <p class="aviso">Al fallar, la ${singular} vuelve a salir tras un número de ${plural} elegido al azar
        entre el mínimo y el máximo (ambos incluidos). La app solo avisa de si se repetirá, no de cuándo.</p>
    </fieldset>`;
  };

  // Ocultar las respuestas hasta pulsar un botón. Está en el bloque del test, pero vale para todos los ejercicios
  // de elegir respuesta (ver opcionesHtml)
  const extraTest = `<label class="ajuste"><span>Mostrar primero solo la pregunta (las respuestas aparecen al pulsar un botón).
    Vale para todos los ejercicios de elegir respuesta: Test, Kanji en frases, Repasos y Práctica</span>
    <input type="checkbox" id="test-ocultar" ${config.test.ocultarRespuestas ? "checked" : ""}></label>`;

  // Ajustes de los adjetivos: frases por ronda (Frases con adjetivos) y segundos por palabra (Uno de cuatro)
  const extraAdjetivos = `<fieldset>
      <legend>${conHiragana("Adjetivos")}</legend>
      <label class="ajuste"><span>Frases con adjetivos, con nombres y con verbos: número de frases por ronda</span>
        <input type="number" id="adjetivos-cantidad" min="1" max="50" value="${config.adjetivos.cantidad}"></label>
      <label class="ajuste"><span>Uno de cuatro: segundos para contestar cada palabra (de 2 a 60)</span>
        <input type="number" id="uc-segundos-config" min="2" max="60" value="${config.unoDeCuatro.segundos}"></label>
      <div class="ajuste"><span>Adjetivos que salen en los ejercicios de adjetivos:
        <b>${adjetivosActivos().length} de ${listaAdjetivos().length}</b></span>
        <button id="elegir-adjetivos">Elegir adjetivos</button></div>
    </fieldset>`;
  // Nombres y verbos: cuántos están marcados y botón para elegirlos; preguntas de "Forma -masu"
  const extraPalabras = `<fieldset>
      <legend>Nombres y verbos</legend>
      ${["nombres", "verbos"].map((tipo) => `<div class="ajuste"><span>${mayuscula(PALABRAS[tipo].plural)} que salen en los ejercicios:
        <b>${palabrasActivas(tipo).length} de ${PALABRAS[tipo].lista().length}</b></span>
        <button id="elegir-${tipo}">Elegir ${PALABRAS[tipo].plural}</button></div>`).join("")}
      <label class="ajuste"><span>Forma -masu: preguntas por ronda</span>
        <input type="number" id="masu-cantidad" min="1" max="100" value="${config.verbos.masuCantidad}"></label>
    </fieldset>`;
  // Juegos: preguntas por ronda (lo demás se elige en cada juego)
  const extraJuegos = `<fieldset>
      <legend>Juegos</legend>
      <label class="ajuste"><span>Preguntas por ronda (Cifras, Lecturas, ¿Con qué lo cuento?, El reloj y Las cestas)</span>
        <input type="number" id="juegos-cantidad" min="3" max="50" value="${config.juegos.cantidad}"></label>
    </fieldset>`;
  // Ajuste de los kanji: hasta qué número de la lista se pregunta (test, tarjetas, kanji en frases y escribir kanji)
  const extraKanji = `<fieldset>
      <legend>Kanji</legend>
      <label class="ajuste"><span>Preguntar los kanji hasta el número (de 1 a ${KANJIS.length})</span>
        <input type="number" id="kanji-hasta" min="1" max="${KANJIS.length}" value="${config.kanji.hasta}"></label>
      <p class="aviso" id="kanji-info"></p>
    </fieldset>`;
  // Ajuste solo de "Kanji en frases": cuántas frases tiene cada ronda
  const extraLecturas = `<label class="ajuste"><span>Número de frases por ronda</span>
    <input type="number" id="lecturas-cantidad" min="1" max="50" value="${config.lecturas.cantidad}"></label>`;

  // Ajustes propios de "Traducir frases"
  const extraTraducir = `<label class="ajuste"><span>Número de frases por ronda</span>
      <input type="number" id="traducir-cantidad" min="1" max="50" value="${config.traducir.cantidad}"></label>
    <label class="ajuste"><span>Mostrar la lectura de los kanji (furigana) en la pregunta</span>
      <input type="checkbox" id="traducir-furigana" ${config.traducir.furigana ? "checked" : ""}></label>`;

  app.innerHTML = `
    <h2>Configuración</h2>
    ${bloque("test", "Test", "pregunta", "preguntas", extraTest)}
    ${extraKanji}
    ${bloque("lecturas", "Kanji en frases", "frase", "frases", extraLecturas)}
    ${bloque("traducir", "Traducir frases", "frase", "frases", extraTraducir)}
    ${bloque("practica", "Práctica", "pregunta", "preguntas")}
    ${extraAdjetivos}
    ${extraPalabras}${extraJuegos}
    <fieldset>
      <legend>Tarjetas</legend>
      <label class="ajuste"><span>Leer la palabra en voz alta al aparecer cada tarjeta</span>
        <input type="checkbox" id="tarjetas-leer" ${config.tarjetas.leerAlAparecer ? "checked" : ""}></label>
    </fieldset>
    <fieldset>
      <legend>Teclado japonés</legend>
      <p class="aviso">En los ejercicios de escribir en japonés no vale el romaji: hace falta el teclado japonés o, donde se pueda, escribir a mano.</p>
      ${AYUDA_TECLADO}
    </fieldset>
    <fieldset>
      <legend>Voz japonesa</legend>
      <label class="ajuste"><span>Voz que lee en japonés (tarjetas, frases y fichas)</span>
        <select id="voz-nombre"></select></label>
      <label class="ajuste"><span>Velocidad: <b id="voz-vel-num">${config.voz.velocidad}</b></span>
        <input type="range" id="voz-velocidad" min="0.5" max="1.3" step="0.1" value="${config.voz.velocidad}"></label>
      <div class="fila"><button id="voz-probar">🔊 Probar la voz</button></div>
      <p class="aviso" id="voz-info"></p>
      <details class="aviso"><summary>¿Suena rara o no suena en japonés? Cómo conseguir una voz mejor (gratis)</summary>
        <ul>
          <li><b>La más natural:</b> abre la app en <b>Microsoft Edge</b> (ordenador o Android) y elige una voz
            "Natural", como Nanami. Necesita internet; sin conexión se usa una voz del dispositivo.</li>
          <li><b>Chrome:</b> elige "Google 日本語".</li>
          <li><b>Windows:</b> Configuración → Hora e idioma → Voz → Agregar voces → Japonés.</li>
          <li><b>Android:</b> Ajustes → Accesibilidad → Texto a voz → Motor de Google → instala Japonés.</li>
          <li><b>iPhone:</b> Ajustes → Accesibilidad → Contenido leído → Voces → Japonés → descarga Kyoko u O-ren "mejorada".</li>
        </ul>Después de instalar una voz, cierra y vuelve a abrir el navegador.</details>
    </fieldset>
    <fieldset>
      <legend>Ordenar aleatorio</legend>
      <label class="ajuste"><span>Número de frases que se generan cada vez</span>
        <input type="number" id="aleatorio-cantidad" min="1" max="100" value="${config.ordenarAleatorio.cantidad}"></label>
    </fieldset>
    <fieldset>
      <legend>Mis datos</legend>
      <p class="aviso">${usuario ? `Usuario: ${esc(nombreUsuario())}. Se guardan los aciertos y fallos de Unir, Huecos y Ordenar, las tarjetas marcadas y el histórico de partidas de Uno de cuatro.`
        : "Sin conexión o sin usuario: no hay datos guardados."}</p>
      <div class="fila">
        <button id="borrar-progreso" ${puedeGuardar() ? "" : "disabled"}>Borrar mis aciertos y fallos</button>
        <button id="borrar-marcas" ${puedeGuardar() ? "" : "disabled"}>Quitar mis marcas de tarjetas</button>
      </div>
    </fieldset>
    <div class="fila"><button id="restaurar">Restaurar valores iniciales</button><span id="msg" class="fb"></span></div>
    <p class="aviso">Iconos del vocabulario: <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a>, licencia CC BY-SA 4.0.
      Orden de los trazos de los kanji: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> (Ulrich Apel), licencia CC BY-SA 3.0.</p>`;

  // Conecta los tres campos de un bloque con su parte de config
  function conectar(clave) {
    const c = config[clave];
    const repetir = $(`#${clave}-repetir`), min = $(`#${clave}-min`), max = $(`#${clave}-max`);
    function aplicar(cambiado) {
      // Lee los números, los limita a 0-50 y evita que el mínimo supere al máximo
      const leer = (campo, antes) => {
        const n = parseInt(campo.value, 10);
        return Number.isNaN(n) ? antes : Math.min(50, Math.max(0, n));
      };
      let a = leer(min, c.minEspera), b = leer(max, c.maxEspera);
      if (a > b) { if (cambiado === min) b = a; else a = b; } // se ajusta el campo que no has tocado
      min.value = a; max.value = b;
      min.disabled = max.disabled = !repetir.checked;
      c.repetirFallos = repetir.checked; c.minEspera = a; c.maxEspera = b;
      guardarConfig();
      $("#msg").textContent = "Guardado ✓";
    }
    [repetir, min, max].forEach((campo) => { campo.onchange = () => aplicar(campo); });
  }
  conectar("test");
  $("#test-ocultar").onchange = (e) => {
    config.test.ocultarRespuestas = e.target.checked;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  conectar("lecturas");
  conectar("practica");
  conectar("traducir");
  $("#traducir-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.traducir.cantidad = Number.isNaN(n) ? config.traducir.cantidad : Math.min(50, Math.max(1, n)); // se limita a 1-50
    e.target.value = config.traducir.cantidad;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#traducir-furigana").onchange = (e) => {
    config.traducir.furigana = e.target.checked;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  // Muestra qué kanji entran con el número elegido
  const infoKanji = () => { $("#kanji-info").textContent = `Entran ${config.kanji.hasta} kanji: ${KANJIS.slice(0, config.kanji.hasta).map((x) => x.k).join("")}`; };
  infoKanji();
  $("#kanji-hasta").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.kanji.hasta = Number.isNaN(n) ? config.kanji.hasta : Math.min(KANJIS.length, Math.max(1, n)); // se limita a 1 - total
    e.target.value = config.kanji.hasta;
    guardarConfig();
    infoKanji();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#adjetivos-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.adjetivos.cantidad = Number.isNaN(n) ? config.adjetivos.cantidad : Math.min(50, Math.max(1, n)); // se limita a 1-50
    e.target.value = config.adjetivos.cantidad;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#elegir-adjetivos").onclick = verElegirAdjetivos;
  $("#elegir-nombres").onclick = () => verElegirPalabras("nombres");
  $("#elegir-verbos").onclick = () => verElegirPalabras("verbos");
  $("#masu-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.verbos.masuCantidad = Number.isNaN(n) ? config.verbos.masuCantidad : Math.min(100, Math.max(1, n)); // se limita a 1-100
    e.target.value = config.verbos.masuCantidad;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#juegos-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.juegos.cantidad = Number.isNaN(n) ? config.juegos.cantidad : Math.min(50, Math.max(3, n)); // se limita a 3-50
    e.target.value = config.juegos.cantidad;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#uc-segundos-config").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.unoDeCuatro.segundos = Number.isNaN(n) ? config.unoDeCuatro.segundos : Math.min(60, Math.max(2, n)); // se limita a 2-60
    e.target.value = config.unoDeCuatro.segundos;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#lecturas-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.lecturas.cantidad = Number.isNaN(n) ? config.lecturas.cantidad : Math.min(50, Math.max(1, n)); // se limita a 1-50
    e.target.value = config.lecturas.cantidad;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#aleatorio-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    // Se limita a 1-100; si no es un número válido, se conserva el valor anterior
    config.ordenarAleatorio.cantidad = Number.isNaN(n) ? config.ordenarAleatorio.cantidad : Math.min(100, Math.max(1, n));
    e.target.value = config.ordenarAleatorio.cantidad;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#tarjetas-leer").onchange = (e) => {
    config.tarjetas.leerAlAparecer = e.target.checked;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  // ----- Voz japonesa -----
  // Rellena la lista con las voces japonesas del dispositivo (se vuelve a llamar si el navegador carga más voces)
  rellenarVoces = () => {
    const lista = $("#voz-nombre");
    if (!lista) return; // Configuración ya no está abierta
    const voces = vocesJaponesas().sort((a, b) => puntosVoz(b) - puntosVoz(a));
    const auto = elegirVoz();
    lista.innerHTML = `<option value="">Automática</option>` +
      voces.map((v) => `<option value="${esc(v.name)}" ${v.name === config.voz.nombre ? "selected" : ""}>${esc(v.name)}${v.localService ? "" : " · en línea"}</option>`).join("");
    $("#voz-info").textContent = !("speechSynthesis" in window) ? "Este navegador no puede leer en voz alta."
      : !voces.length ? "No hay ninguna voz japonesa en este dispositivo: se leerá con otra voz y sonará rara. Mira abajo cómo instalar una."
      : `Se está usando: ${auto.name}.`;
  };
  rellenarVoces();
  $("#voz-nombre").onchange = (e) => {
    config.voz.nombre = e.target.value; // "" = automática
    guardarConfig();
    rellenarVoces();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#voz-velocidad").oninput = (e) => { $("#voz-vel-num").textContent = e.target.value; };
  $("#voz-velocidad").onchange = (e) => {
    config.voz.velocidad = parseFloat(e.target.value) || 0.9;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#voz-probar").onclick = () => hablar("こんにちは。クロードです。はじめまして、よろしくおねがいします。", false);
  $("#restaurar").onclick = () => { config = structuredClone(CONFIG_INICIAL); guardarConfig(); verConfiguracion(); };
  $("#borrar-progreso").onclick = async () => {
    if (!confirm("Se borrarán todos tus aciertos y fallos guardados. ¿Seguro?")) return;
    try { await borrarProgreso(); $("#msg").textContent = "Progreso borrado ✓"; }
    catch (e) { console.error(e); $("#msg").textContent = "No se ha podido borrar el progreso."; }
  };
  $("#borrar-marcas").onclick = async () => {
    if (!confirm("Se quitarán todas las marcas ★ de las tarjetas. ¿Seguro?")) return;
    try { await borrarMarcas(); $("#msg").textContent = "Marcas quitadas ✓"; }
    catch (e) { console.error(e); $("#msg").textContent = "No se han podido quitar las marcas."; }
  };
}

// ================= 13. ARRANQUE, USUARIOS (FIREBASE) Y MENÚ =================
// Firebase Authentication gestiona el usuario y la contraseña, y Firestore guarda el progreso
// en un documento por usuario: usuarios/{uid}. Los usuarios se crean a mano en la consola de Firebase.
// Los datos de conexión están en firebase-config.js.
let usuario = null;      // usuario con la sesión iniciada (null = nadie)
let auth = null, db = null;
let modoSinConexion = false; // true si la app se abrió sin conexión o con "Entrar sin conexión"

// Solo se carga y se guarda si hay usuario y hay internet. Si no, la app funciona igual pero sin guardar.
function puedeGuardar() { return !!usuario && navigator.onLine; }

// Etiqueta fija arriba a la derecha que avisa de la falta de conexión
function actualizarRed() {
  const caja = document.querySelector("#estado-red");
  if (!navigator.onLine) {
    caja.textContent = "Sin conexión · no se guardan resultados";
    caja.hidden = false;
  } else if (modoSinConexion) {
    caja.textContent = "Sin usuario · recarga la página para iniciar sesión";
    caja.hidden = false;
  } else {
    caja.hidden = true;
  }
}

const refUsuario = () => db.collection("usuarios").doc(usuario.uid);
// "ana@japones.app" se muestra como "ana"
const nombreUsuario = () => (usuario ? usuario.email.replace(DOMINIO_USUARIOS, "") : "");

// Mensaje breve en la parte de abajo de la pantalla, que desaparece solo
let temporizadorAviso;
function avisar(texto) {
  const caja = document.querySelector("#aviso-global");
  caja.textContent = texto;
  caja.hidden = false;
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => { caja.hidden = true; }, 5000);
}

// Guarda el resultado de un ejercicio. set(..., { merge: true }) solo toca esa clave:
// el resto del progreso del documento se queda como estaba.
function guardarResultado(tipo, ejercicio, estado) {
  const texto = textoClave(tipo, ejercicio);
  if (!texto || !puedeGuardar()) return;
  const clave = claveDe(texto);
  if (!progreso[tipo]) progreso[tipo] = {};
  progreso[tipo][clave] = estado;
  refUsuario().set({ resultados: { [tipo]: { [clave]: estado } } }, { merge: true })
    .catch((e) => { console.error(e); avisar("No se ha podido guardar el progreso en Firebase."); });
}
// Añade una partida al histórico. arrayUnion añade un elemento a la lista "historial" del documento
// del usuario sin tocar el resto. Devuelve true si se ha mandado a Firebase (hay usuario y conexión).
function guardarPartida(partida) {
  if (!puedeGuardar()) return false;
  historial.push(partida);
  refUsuario().set({ historial: firebase.firestore.FieldValue.arrayUnion(partida) }, { merge: true })
    .catch((e) => { console.error(e); avisar("No se ha podido guardar la partida en Firebase."); });
  return true;
}
// Guarda o quita la marca ★ de una tarjeta
function marcarTarjeta(t, valor) {
  if (!puedeGuardar()) return;
  const clave = claveTarjeta(t);
  marcadas[clave] = valor;
  refUsuario().set({ tarjetasMarcadas: { [clave]: valor } }, { merge: true })
    .catch((e) => { console.error(e); avisar("No se ha podido guardar la marca de la tarjeta."); });
}
async function cargarProgreso() {
  progreso = {};
  marcadas = {};
  historial = [];
  actividad = {};
  entradasCalendario = {};
  if (!puedeGuardar()) return; // sin conexión: no se carga nada
  try {
    const doc = await refUsuario().get();
    if (doc.exists) {
      const d = doc.data();
      progreso = d.resultados || {};
      marcadas = d.tarjetasMarcadas || {};
      historial = d.historial || [];
      actividad = d.actividad || {};
      entradasCalendario = d.calendario || {};
    }
  } catch (e) {
    console.error(e);
    avisar("No se ha podido cargar tu progreso: se empieza sin datos.");
  }
}
// FieldValue.delete() borra ese campo del documento y deja intactos los demás (las marcas, por ejemplo)
async function borrarProgreso() {
  if (!puedeGuardar()) throw new Error("Sin conexión");
  await refUsuario().set({ resultados: firebase.firestore.FieldValue.delete() }, { merge: true });
  progreso = {};
  Object.keys(sesion).forEach((t) => { sesion[t].resultado = {}; });
}
async function borrarMarcas() {
  if (!puedeGuardar()) throw new Error("Sin conexión");
  await refUsuario().set({ tarjetasMarcadas: firebase.firestore.FieldValue.delete() }, { merge: true });
  marcadas = {};
}

const ERRORES_LOGIN = {
  "auth/invalid-credential": "Usuario o contraseña incorrectos.",
  "auth/wrong-password": "Usuario o contraseña incorrectos.",
  "auth/user-not-found": "Usuario o contraseña incorrectos.",
  "auth/invalid-email": "El nombre de usuario no es válido.",
  "auth/user-disabled": "Este usuario está desactivado.",
  "auth/too-many-requests": "Demasiados intentos. Espera un poco e inténtalo de nuevo.",
  "auth/network-request-failed": "No hay conexión con Firebase."
};
const textoErrorLogin = (e) => ERRORES_LOGIN[e.code] || `No se ha podido entrar (${e.code || e.message}).`;

function mostrarLogin() {
  document.body.classList.add("sin-sesion"); // oculta el menú
  document.querySelector("#usuario").hidden = true;
  app.innerHTML = `<h2>Iniciar sesión</h2>
    <form id="login" class="login">
      <label>Usuario<input id="u" class="entrada" autocomplete="username" autocapitalize="off" spellcheck="false" required></label>
      <label>Contraseña<input id="p" class="entrada" type="password" autocomplete="current-password" required></label>
      <button>Entrar</button>
      <button type="button" id="sin-conexion" class="secundario">Entrar sin conexión</button>
      <p id="fb" class="fb"></p>
    </form>`;
  $("#u").focus();
  $("#sin-conexion").onclick = entrarSinConexion; // usar la app sin usuario: no se carga ni se guarda nada
  $("#login").onsubmit = async (e) => {
    e.preventDefault(); // evita que el navegador recargue la página
    const nombre = $("#u").value.trim();
    const email = nombre.includes("@") ? nombre : nombre + DOMINIO_USUARIOS;
    $("#fb").textContent = "Entrando...";
    try {
      await auth.signInWithEmailAndPassword(email, $("#p").value);
      // Si todo va bien, onAuthStateChanged (más abajo) muestra la aplicación
    } catch (err) {
      $("#fb").textContent = textoErrorLogin(err);
    }
  };
}

// Modo sin conexión: la app funciona igual, pero sin usuario y sin cargar ni guardar resultados
function entrarSinConexion() {
  modoSinConexion = true;
  usuario = null; progreso = {}; marcadas = {}; historial = []; actividad = {}; entradasCalendario = {};
  calDia = calMes = null;
  Object.keys(sesion).forEach((t) => delete sesion[t]);
  document.body.classList.remove("sin-sesion");
  document.querySelector("#nombre-usuario").textContent = "Modo sin conexión";
  document.querySelector("#salir").hidden = true; // no hay sesión que cerrar
  document.querySelector("#usuario").hidden = false;
  actualizarRed();
  marcarMenu("test");
  verTest();
}

async function mostrarApp() {
  modoSinConexion = false;
  await cargarProgreso();
  actualizarRed();
  document.querySelector("#salir").hidden = false;
  document.body.classList.remove("sin-sesion");
  document.querySelector("#nombre-usuario").textContent = "Usuario: " + nombreUsuario();
  document.querySelector("#usuario").hidden = false;
  marcarMenu("test");
  verTest(); // sección inicial
}

function iniciarFirebase() {
  const aviso = (texto) => { app.innerHTML = `<p class="aviso">${esc(texto)}</p>`; };
  // El aviso de "Sin conexión" se actualiza solo cuando el navegador detecta que se pierde o vuelve internet
  window.addEventListener("online", actualizarRed);
  window.addEventListener("offline", actualizarRed);
  actualizarRed();
  // Sin internet (o si Firebase no se ha podido cargar), la app se usa igual, sin usuario y sin guardar
  if (typeof firebase === "undefined" || !navigator.onLine) return entrarSinConexion();
  if (typeof firebaseConfig === "undefined" || String(firebaseConfig.apiKey).startsWith("PEGA")) {
    return aviso("Falta configurar Firebase: abre firebase-config.js y pega los datos de tu proyecto.");
  }
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();
  // Firebase recuerda la sesión: al volver a abrir la app entras directamente.
  // Esta función se ejecuta al cargar la página y cada vez que se entra o se sale.
  auth.onAuthStateChanged((u) => {
    usuario = u;
    if (u) {
      mostrarApp();
    } else { // sin sesión: se olvida lo del usuario anterior y se pide el acceso
      progreso = {}; marcadas = {}; historial = []; actividad = {}; entradasCalendario = {};
      calDia = calMes = null; // el calendario vuelve a empezar en hoy
      Object.keys(sesion).forEach((t) => delete sesion[t]);
      mostrarLogin();
    }
  });
  document.querySelector("#salir").onclick = () => auth.signOut(); // "Cambiar de usuario"
}

const secciones = { test: verTest, tarjetas: verTarjetas,
  // En Unir se añaden primero los ejercicios "Todos los adjetivos" y "Todos los verbos" (en el desplegable)
  unir: () => { prepararUnirPalabras(); nuevaSesion("unir"); verUnir(0); },
  huecos: () => { nuevaSesion("huecos"); verHuecos(0); },
  ordenar: () => { nuevaSesion("ordenar"); verOrdenar(0); },
  // Cada vez que se abre la pestaña se generan frases nuevas (generador.js)
  ordenarAleatorio: () => abrirOrdenarAleatorio(),
  lecturas: () => verLecturas(),
  escribirKanji: () => verEscribirKanji(),
  // Grupo "Adjetivos"
  adjetivos: () => abrirAdjetivos(),
  repasoAdjetivos: () => verRepasoAdjetivos(),
  unoDeCuatroAdjetivos: () => (adjetivosActivos().length < 4 ? pocosAdjetivos(4) // solo los marcados en Configuración
    : verUnoDeCuatro(adjetivosActivos(), "adjetivos", "Adjetivos")),
  // Grupos "Nombres" y "Verbos" (sección 9d)
  frasesNombres: () => abrirFrases("nombres"),
  repasoNombres: () => verRepasoPalabras("nombres"),
  unoDeCuatroNombres: () => verUnoDeCuatroPalabras("nombres"),
  frasesVerbos: () => abrirFrases("verbos"),
  repasoVerbos: () => verRepasoPalabras("verbos"),
  unoDeCuatroVerbos: () => verUnoDeCuatroPalabras("verbos"),
  formaMasu: () => verFormaMasu(),
  // Grupo "Juegos" (juegos.js)
  jgCifras: () => Juegos.cifras(), jgLecturas: () => Juegos.lecturas(), jgContar: () => Juegos.contar(), jgReloj: () => Juegos.reloj(),
  jgCestas: () => Juegos.cestas(), jgKonbini: () => Juegos.konbini(), jgDetective: () => Juegos.detective(), jgCarrera: () => Juegos.carrera(),
  traducir: () => verTraducir(), // sección 10c
  enlaces: () => verEnlaces(), // sección 11b
  calendario: () => verCalendario(), // calendario.js
  practica: () => abrirPractica(), teoria: verTeoria, configuracion: verConfiguracion };

// ----- Menú -----
// Los botones con data-sec abren una sección. Los botones con data-grupo (como "Adjetivos")
// no abren nada: muestran u ocultan su submenú, que está justo después en index.html.
const submenuDe = (grupo) => document.querySelector(`#sub-${grupo.dataset.grupo}`);
function abrirGrupo(grupo, abrir) {
  grupo.setAttribute("aria-expanded", abrir); // para los lectores de pantalla (y para el estilo de la flecha)
  submenuDe(grupo).hidden = !abrir;
}
// Marca como activo el botón de la sección "sec". Si está dentro de un submenú, el grupo queda abierto
// y resaltado; los demás grupos se cierran.
function marcarMenu(sec) {
  document.querySelectorAll("nav [data-sec]").forEach((x) => x.classList.toggle("activo", x.dataset.sec === sec));
  // Nombre de la sección junto al título (se ve cuando el menú está oculto)
  const boton = document.querySelector(`nav [data-sec="${sec}"]`);
  document.querySelector("#seccion-actual").textContent = boton ? "· " + boton.textContent.trim() : "";
  document.querySelectorAll("nav [data-grupo]").forEach((g) => {
    const dentro = !!submenuDe(g).querySelector(`[data-sec="${sec}"]`);
    g.classList.toggle("contiene-activo", dentro);
    abrirGrupo(g, dentro);
  });
}
document.querySelectorAll("nav [data-grupo]").forEach((g) => {
  g.onclick = () => abrirGrupo(g, submenuDe(g).hidden); // si estaba oculto, se abre; si no, se cierra
});

// ----- Mostrar u ocultar el menú tocando el título -----
// Con el menú oculto, el <body> lleva la clase "menu-cerrado" y el CSS esconde el menú (y el usuario).
// En el móvil empieza oculto y se vuelve a ocultar al elegir una sección, para dejar sitio al ejercicio.
// En pantallas anchas empieza a la vista (es la columna de la izquierda), pero también se puede ocultar.
const esMovil = () => window.matchMedia("(max-width: 767px)").matches; // el mismo límite que el CSS
function mostrarMenu(mostrar) {
  document.body.classList.toggle("menu-cerrado", !mostrar);
  document.querySelector("#menu-boton").setAttribute("aria-expanded", mostrar); // para lectores de pantalla
}
document.querySelector("#menu-boton").onclick = () => mostrarMenu(document.body.classList.contains("menu-cerrado"));
mostrarMenu(!esMovil());
document.querySelectorAll("nav [data-sec]").forEach((b) => {
  b.onclick = () => {
    marcarMenu(b.dataset.sec);
    if (esMovil()) mostrarMenu(false); // en el móvil, el menú se recoge al elegir
    try {
      secciones[b.dataset.sec](); // ejecuta la función de la sección pulsada
    } catch (e) {
      // Si algo falla, lo mostramos en pantalla (y en la consola, con F12) en lugar de no hacer nada
      console.error(e);
      app.innerHTML = `<p class="aviso">No se ha podido abrir esta sección: ${esc(e.message)}.<br>
        Comprueba que todos los archivos están actualizados y recarga la página con Ctrl+F5.</p>`;
    }
  };
});

iniciarFirebase(); // comprueba si hay sesión y muestra el acceso o la aplicación
