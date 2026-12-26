/* CALENDARIO: un mes a la vista con tres cosas en cada día:
     📖 clase      → los días que tienen apuntes en teoria.js (no hay que apuntarlos aquí)
     ✏️ práctica   → lo que has hecho con la app ese día (se anota solo al contestar)
     🎌 / 📌       → tus propias entradas ("No hay clase" o cualquier otra nota)
   Al tocar un día se ve debajo su resumen.

   La actividad y las entradas se guardan en Firebase, en el documento del usuario (como el resto del progreso).
   Las variables "actividad" y "entradasCalendario" están en app.js (sección 1) y se cargan en cargarProgreso().
   Este archivo se carga antes que app.js, pero usa funciones suyas (esc, $, avisar...): no hay problema,
   porque no se llaman hasta que se abre el calendario. */
"use strict";

// ================= 1. FECHAS =================
// Un día se guarda como texto "AAAA-MM-DD", igual que en teoria.js. Así se comparan y se ordenan como texto.
// No se usa toISOString() porque da la hora de Londres: de madrugada saldría el día anterior.
function claveDia(fecha = new Date()) {
  const dos = (n) => String(n).padStart(2, "0");
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}
const fechaDeClave = (dia) => { const [a, m, d] = dia.split("-").map(Number); return new Date(a, m - 1, d); };
// "2026-12-21" → "lunes, 21 de diciembre de 2026"
const diaLargo = (dia) => fechaDeClave(dia).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// ================= 2. ACTIVIDAD (lo que has practicado cada día) =================
// actividad = { "2026-12-25": { test: { n: 12, ok: 9 }, tarjetas: { n: 20 }, teoria: { n: 1 } } }
//   n = ejercicios contestados (o tarjetas vistas)   ok = cuántos bien
//   Unir guarda además la suma de sus parejas: unir: { n: 3, ok: 1, aciertos: 40, fallos: 5 }
// La clave de cada ejercicio es la de su botón del menú (data-sec en index.html).
// Para que un ejercicio nuevo salga en el calendario: añádelo aquí y llama a registrarActividad() al contestar.
// "Hablar" ya no está en la app, pero se queda aquí para que se siga viendo en los días en que lo hiciste.
const NOMBRES_ACTIVIDAD = {
  test: "Test", tarjetas: "Tarjetas", unir: "Unir", huecos: "Huecos", ordenar: "Ordenar",
  ordenarAleatorio: "Ordenar aleatorio", lecturas: "Kanji en frases", escribirKanji: "Escribir kanji",
  adjetivos: "Frases con adjetivos", repasoAdjetivos: "Repaso de adjetivos", unoDeCuatroAdjetivos: "Uno de cuatro · Adjetivos",
  frasesNombres: "Frases con nombres", repasoNombres: "Repaso de nombres", unoDeCuatroNombres: "Uno de cuatro · Nombres",
  frasesVerbos: "Frases con verbos", repasoVerbos: "Repaso de verbos", unoDeCuatroVerbos: "Uno de cuatro · Verbos",
  formaMasu: "Forma -masu",
  jgCifras: "Cifras en hiragana", jgLecturas: "Un número, muchas lecturas", jgContar: "¿Con qué lo cuento?", jgReloj: "El reloj",
  jgCestas: "Las cestas", jgKonbini: "El konbini", jgDetective: "Detective", jgCarrera: "La carrera del えと",
  traducir: "Traducir frases", hablar: "Hablar", practica: "Práctica", teoria: "Teoría"
};

// Suma un ejercicio al día de hoy.
//   acierto: true / false, o nada si no hay respuesta que corregir (tarjetas, teoría)
//   cuantos: cuántos ejercicios se suman (normalmente 1)
//   detalle: opcional, { aciertos, fallos } dentro del ejercicio (las parejas de Unir)
function registrarActividad(seccion, acierto, cuantos = 1, detalle = {}) {
  if (!puedeGuardar()) return; // sin usuario o sin conexión no se guarda nada, como en el resto de la app
  const dia = claveDia();
  if (!actividad[dia]) actividad[dia] = {};
  const a = actividad[dia][seccion] || (actividad[dia][seccion] = { n: 0 });
  // increment(x) suma en el servidor: si usas el móvil y el ordenador el mismo día, se suma lo de los dos
  const sumar = firebase.firestore.FieldValue.increment;
  a.n += cuantos;
  const cambio = { n: sumar(cuantos) };
  if (acierto !== undefined) {
    a.ok = (a.ok || 0) + (acierto ? 1 : 0);
    cambio.ok = sumar(acierto ? 1 : 0);
  }
  for (const campo in detalle) {
    a[campo] = (a[campo] || 0) + detalle[campo];
    cambio[campo] = sumar(detalle[campo]);
  }
  refUsuario().set({ actividad: { [dia]: { [seccion]: cambio } } }, { merge: true })
    .catch((e) => { console.error(e); avisar("No se ha podido guardar la actividad de hoy en Firebase."); });
}

// Actividad de todos los días, sumando las partidas de "Uno de cuatro" del histórico: así salen también
// las que jugaste antes de que existiera el calendario.
function actividadCompleta() {
  const partidas = {}; // lo mismo que "actividad", pero sacado del histórico
  historial.forEach((h) => {
    const dia = claveDia(new Date(h.fecha)), clave = h.juego + mayuscula(h.categoria);
    if (!partidas[dia]) partidas[dia] = {};
    const p = partidas[dia][clave] || (partidas[dia][clave] = { n: 0, ok: 0 });
    p.n += h.palabras;
    p.ok += h.aciertos;
  });
  const todo = structuredClone(actividad);
  for (const dia in partidas) {
    if (!todo[dia]) todo[dia] = {};
    // Las partidas nuevas están en los dos sitios: nos quedamos con el número mayor para no contarlas dos veces
    for (const clave in partidas[dia]) {
      if (!todo[dia][clave] || todo[dia][clave].n < partidas[dia][clave].n) todo[dia][clave] = partidas[dia][clave];
    }
  }
  return todo;
}

// ================= 3. ENTRADAS PROPIAS =================
// entradasCalendario = { id: { desde, hasta, tipo, texto } }. Si es un solo día, desde y hasta son iguales.
// Para añadir otro tipo, basta con una línea más aquí.
const TIPOS_ENTRADA = {
  sinClase: { icono: "🎌", nombre: "No hay clase" },
  nota: { icono: "📌", nombre: "Otra cosa" }
};
const tipoEntrada = (e) => TIPOS_ENTRADA[e.tipo] || TIPOS_ENTRADA.nota;

function guardarEntrada(id, entrada) {
  entradasCalendario[id] = entrada;
  refUsuario().set({ calendario: { [id]: entrada } }, { merge: true })
    .catch((e) => { console.error(e); avisar("No se ha podido guardar la entrada en Firebase."); });
}
function borrarEntrada(id) {
  delete entradasCalendario[id];
  refUsuario().set({ calendario: { [id]: firebase.firestore.FieldValue.delete() } }, { merge: true })
    .catch((e) => { console.error(e); avisar("No se ha podido borrar la entrada en Firebase."); });
}

// ================= 4. LA PANTALLA =================
let calDia = null; // día elegido. Se recuerda mientras la app está abierta (al volver de los apuntes, sigue ahí)
let calMes = null; // primer día del mes que se ve (un objeto Date)

function verCalendario() {
  if (!calDia) calDia = claveDia();
  if (!calMes) { const f = fechaDeClave(calDia); calMes = new Date(f.getFullYear(), f.getMonth(), 1); }
  const hoy = claveDia();
  const practicado = actividadCompleta();
  const clases = {}; // { "2026-09-09": [bloques de apuntes de ese día] }
  (typeof TEORIA === "undefined" ? [] : TEORIA).forEach((b) => { if (b.fecha) (clases[b.fecha] = clases[b.fecha] || []).push(b); });
  // Entradas de un día: [[id, entrada], ...]. Una entrada puede durar varios días.
  const entradasDe = (dia) => Object.entries(entradasCalendario).filter(([, e]) => e.desde <= dia && dia <= e.hasta);

  // ----- El mes -----
  function casilla(dia) {
    const entradas = entradasDe(dia);
    const marcas = []; // [icono, texto para los lectores de pantalla]
    if (clases[dia]) marcas.push(["📖", "clase"]);
    if (practicado[dia]) marcas.push(["✏️", "practicado"]);
    // Un icono por tipo, aunque haya varias entradas del mismo
    new Set(entradas.map(([, e]) => tipoEntrada(e))).forEach((t) => marcas.push([t.icono, t.nombre]));
    const estilos = ["cal-dia", clases[dia] ? "con-clase" : "", entradas.some(([, e]) => e.tipo === "sinClase") ? "sin-clase" : "",
      dia === hoy ? "hoy" : "", dia === calDia ? "elegido" : ""].join(" ");
    return `<button class="${estilos}" data-dia="${dia}" aria-pressed="${dia === calDia}"
        aria-label="${esc([diaLargo(dia), ...marcas.map((m) => m[1])].join(", "))}">
      <span class="cal-num">${Number(dia.slice(8))}</span>
      <span class="cal-marcas" aria-hidden="true">${marcas.map((m) => `<span>${m[0]}</span>`).join("")}</span></button>`;
  }
  function mesHtml() {
    const a = calMes.getFullYear(), m = calMes.getMonth();
    const vacias = (calMes.getDay() + 6) % 7;            // casillas antes del día 1 (getDay: 0 = domingo; aquí empieza en lunes)
    const cuantos = new Date(a, m + 1, 0).getDate();     // el "día 0" del mes siguiente es el último de este
    const semana = [["月", "lun"], ["火", "mar"], ["水", "mié"], ["木", "jue"], ["金", "vie"], ["土", "sáb"], ["日", "dom"]];
    return `${semana.map(([jp, es]) => `<div class="cal-semana"><span lang="ja">${jp}</span> <small>${es}</small></div>`).join("")}
      ${"<div></div>".repeat(vacias)}
      ${Array.from({ length: cuantos }, (_, i) => casilla(claveDia(new Date(a, m, i + 1)))).join("")}`;
  }

  // ----- Resumen del día elegido -----
  function claseHtml() {
    const bloques = clases[calDia];
    if (!bloques) return "";
    return `<section><h4>📖 Clase</h4>
      <ul>${bloques.map((b) => `<li>${esc(b.titulo)}</li>`).join("")}</ul>
      <button id="cal-apuntes" class="principal">Ver los apuntes de esta clase</button></section>`;
  }
  function entradasHtml() {
    const lista = entradasDe(calDia);
    if (!lista.length) return "";
    const botones = (id) => (puedeGuardar() ? `<span class="cal-acciones">
      <button class="secundario" data-editar="${esc(id)}">Editar</button>
      <button class="secundario" data-borrar="${esc(id)}">Borrar</button></span>` : "");
    return `<section>${lista.map(([id, e]) => `<div class="cal-entrada">
        <span>${tipoEntrada(e).icono} <b>${esc(e.texto || tipoEntrada(e).nombre)}</b>
          ${e.texto && e.tipo === "sinClase" ? " · No hay clase" : ""}
          ${e.desde !== e.hasta ? `<small>(del ${fechaCorta(e.desde)} al ${fechaCorta(e.hasta)})</small>` : ""}</span>
        ${botones(id)}</div>`).join("")}</section>`;
  }
  function actividadHtml() {
    const hecho = practicado[calDia];
    if (!hecho) {
      if (calDia > hoy) return ""; // un día futuro: no hay nada que contar
      return usuario ? `<section><h4>✏️ Práctica</h4><p class="aviso">No hay ejercicios guardados de este día.</p></section>` : "";
    }
    const linea = (clave) => {
      const { n, ok, aciertos, fallos } = hecho[clave];
      // Unir lleva la suma de parejas; los días anteriores a que se guardara solo tienen "bien"
      const resultado = aciertos === undefined ? `${ok || 0} bien`
        : `${aciertos} ${aciertos === 1 ? "acierto" : "aciertos"} y ${fallos} ${fallos === 1 ? "fallo" : "fallos"}`;
      const cuenta = clave === "teoria" ? "apuntes consultados" : clave === "tarjetas" ? `${n} ${n === 1 ? "tarjeta vista" : "tarjetas vistas"}`
        : `${n} ${n === 1 ? "ejercicio" : "ejercicios"}, ${resultado}`;
      return `<li><b>${NOMBRES_ACTIVIDAD[clave]}</b>: ${cuenta}</li>`;
    };
    // En el orden del menú
    return `<section><h4>✏️ Práctica</h4><ul>${Object.keys(NOMBRES_ACTIVIDAD).filter((c) => hecho[c]).map(linea).join("")}</ul></section>`;
  }
  function dibujarDia() {
    $("#cal-detalle").innerHTML = `<h3>${esc(diaLargo(calDia))}${calDia === hoy ? " (hoy)" : ""}</h3>
      ${entradasHtml()}${claseHtml()}${actividadHtml()}
      ${puedeGuardar() ? `<button id="cal-nueva">+ Añadir entrada</button>`
        : `<p class="aviso">Sin sesión o sin conexión: solo se ven las clases. Inicia sesión para ver tu práctica y añadir entradas.</p>`}`;
    if ($("#cal-apuntes")) $("#cal-apuntes").onclick = () => {
      // Abre Teoría con el filtro puesto en esta clase, como si se pulsara su botón del menú
      config.teoria.vista = "apuntes"; // por si la última vez se quedó en Resúmenes
      config.teoria.cat = "todas";
      config.teoria.fecha = calDia;
      guardarConfig();
      document.querySelector('nav [data-sec="teoria"]').click();
      window.scrollTo(0, 0);
    };
    if ($("#cal-nueva")) $("#cal-nueva").onclick = () => formulario();
    app.querySelectorAll("[data-editar]").forEach((b) => { b.onclick = () => formulario(b.dataset.editar); });
    app.querySelectorAll("[data-borrar]").forEach((b) => {
      b.onclick = () => {
        if (!confirm("Se borrará esta entrada del calendario (todos sus días). ¿Seguro?")) return;
        borrarEntrada(b.dataset.borrar);
        dibujar();
      };
    });
  }

  // ----- Formulario: entrada nueva (sin id) o cambiar una que ya existe -----
  function formulario(id) {
    const e = id ? entradasCalendario[id] : { desde: calDia, hasta: calDia, tipo: "sinClase", texto: "" };
    $("#cal-detalle").innerHTML = `<h3>${id ? "Editar entrada" : "Nueva entrada"}</h3>
      <form id="cal-form" class="cal-form">
        <label>Tipo<select id="cal-tipo">${Object.entries(TIPOS_ENTRADA).map(([valor, t]) =>
          `<option value="${valor}" ${valor === e.tipo ? "selected" : ""}>${t.icono} ${t.nombre}</option>`).join("")}</select></label>
        <label>Texto<input id="cal-texto" maxlength="120" value="${esc(e.texto)}" placeholder="Por ejemplo: Navidad"></label>
        <div class="cal-fechas">
          <label>Desde<input id="cal-desde" type="date" required value="${e.desde}"></label>
          <label>Hasta<input id="cal-hasta" type="date" required value="${e.hasta}"></label>
        </div>
        <p id="fb" class="fb" role="alert"></p>
        <div class="fila"><button class="principal">Guardar</button>
          <button type="button" id="cal-cancelar" class="secundario">Cancelar</button></div>
      </form>`;
    const desde = $("#cal-desde"), hasta = $("#cal-hasta");
    // Si "Desde" pasa a ser posterior a "Hasta", "Hasta" se mueve con él
    desde.onchange = () => { if (desde.value > hasta.value) hasta.value = desde.value; };
    $("#cal-cancelar").onclick = dibujarDia;
    $("#cal-form").onsubmit = (ev) => {
      ev.preventDefault(); // que no se recargue la página
      const nueva = { desde: desde.value, hasta: hasta.value, tipo: $("#cal-tipo").value, texto: $("#cal-texto").value.trim() };
      if (nueva.hasta < nueva.desde) { $("#fb").textContent = "La fecha «Hasta» no puede ser anterior a «Desde»."; return; }
      if (nueva.tipo !== "sinClase" && !nueva.texto) { $("#fb").textContent = "Escribe un texto para la entrada."; return; }
      if (!puedeGuardar()) { $("#fb").textContent = "Ahora no hay conexión: no se puede guardar."; return; }
      // Identificador único para una entrada nueva: la hora actual y un número al azar
      guardarEntrada(id || Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nueva);
      elegir(nueva.desde <= calDia && calDia <= nueva.hasta ? calDia : nueva.desde); // que se vea dónde ha quedado
    };
    $("#cal-texto").focus();
  }

  // ----- Dibujar y moverse -----
  function dibujar() {
    $("#cal-titulo").textContent = calMes.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
    $("#cal-mes").innerHTML = mesHtml();
    app.querySelectorAll(".cal-dia").forEach((b) => {
      b.onclick = () => {
        elegir(b.dataset.dia);
        app.querySelector(`[data-dia="${calDia}"]`).focus({ preventScroll: true }); // se ha redibujado: se recupera el foco
      };
    });
    dibujarDia();
  }
  function elegir(dia) {
    calDia = dia;
    const f = fechaDeClave(dia);
    calMes = new Date(f.getFullYear(), f.getMonth(), 1);
    dibujar();
  }
  // Al cambiar de mes se elige su día 1 (o hoy, si es el mes actual), para que el resumen sea de lo que se ve
  function cambiarMes(pasos) {
    const mes = claveDia(new Date(calMes.getFullYear(), calMes.getMonth() + pasos, 1));
    elegir(mes.slice(0, 7) === hoy.slice(0, 7) ? hoy : mes);
  }

  app.innerHTML = `<h2>Calendario</h2>
    <div class="cal-barra">
      <button id="cal-antes" aria-label="Mes anterior">←</button>
      <span id="cal-titulo" aria-live="polite"></span>
      <button id="cal-despues" aria-label="Mes siguiente">→</button>
      <button id="cal-hoy" class="secundario">Hoy</button>
    </div>
    <div id="cal-mes" class="cal-mes"></div>
    <p class="aviso cal-leyenda"><span>📖 Clase</span> <span>✏️ Has practicado</span>
      ${Object.values(TIPOS_ENTRADA).map((t) => `<span>${t.icono} ${t.nombre}</span>`).join(" ")}</p>
    <div id="cal-detalle" class="cal-detalle"></div>`;
  $("#cal-antes").onclick = () => cambiarMes(-1);
  $("#cal-despues").onclick = () => cambiarMes(1);
  $("#cal-hoy").onclick = () => elegir(hoy);
  dibujar();
}
