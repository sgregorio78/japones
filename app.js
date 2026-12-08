/* JavaScript = la LÓGICA. Este archivo tiene 13 partes:
   1. Datos y configuración   2. Utilidades   3-6. Los 4 primeros tipos de ejercicio
   7. Ordenar   8. Dibujos   9. Adjetivos   10. Dictado   11. Canciones   12. Configuración   13. Arranque, usuarios y menú */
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

// ----- Configuración -----
// Valores iniciales. Para añadir un ajuste nuevo: ponlo aquí, úsalo donde haga falta
// y añade su control en la sección 12 (verConfiguracion).
const CONFIG_INICIAL = {
  test: {
    ocultarRespuestas: false, // ¿se ve solo la pregunta hasta pulsar "Mostrar respuestas"?
    repetirFallos: true, // ¿se repiten las preguntas falladas?
    minEspera: 2,        // mínimo de preguntas que pasan antes de repetirla
    maxEspera: 4         // máximo (se elige un número al azar entre los dos, ambos incluidos)
  },
  dictado: {             // mismos ajustes, pero independientes de los del test
    repetirFallos: true,
    minEspera: 2,
    maxEspera: 4
  },
  tarjetas: {
    leerAlAparecer: false // ¿se lee la palabra en voz alta al aparecer cada tarjeta?
  },
  adjetivos: {
    tipo: "mezcla",       // último tipo elegido: mezcla, simples, union o sustantivo
    cantidad: 10          // frases por ronda
  },
  dibujos: {
    tipo: "mezcla",       // último tipo elegido: mezcla, cuantos o donde
    cantidad: 10,         // preguntas por ronda
    repetirFallos: true,  // mismos ajustes de repetición que el test y el dictado
    minEspera: 2,
    maxEspera: 4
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
    // Para cada bloque (test, dictado...) lo guardado manda sobre lo inicial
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
// Anota el resultado y actualiza la opción del desplegable sin recargar el ejercicio
function anotarResultado(tipo, pos, estado) {
  const s = sesion[tipo];
  s.resultado[s.orden[pos]] = estado;
  guardarResultado(tipo, datos[tipo][s.orden[pos]], estado); // se guarda en Firebase
  const opcion = $("#sel").options[pos];
  opcion.className = estado;
  opcion.textContent = MARCAS[estado] + opcion.dataset.nombre;
}

// ================= 3. TIPO 1: TEST (pregunta y varias respuestas) =================
// Si está activado en Configuración, una pregunta fallada se repite tras un número al azar
// de preguntas (entre el mínimo y el máximo configurados) y así hasta que la aciertes.
// "grupo" puede ser "todo", "50", "100" (preguntas al azar) o el nombre de un tema.
function verTest(grupo = "todo") {
  if (!datos.test.length) return vacio();
  const { repetirFallos, minEspera, maxEspera, ocultarRespuestas } = config.test; // ajustes de la sección Configuración
  const temas = listaDeTemas(datos.test);
  if (!["todo", "50", "100"].includes(grupo) && !temas.includes(grupo)) grupo = "todo";
  const delTema = (q) => q.tema || "Sin tema";
  const baraja = mezclar(datos.test); // todas las preguntas, en orden aleatorio
  // Cola de preguntas del grupo elegido: aquí se van metiendo las falladas
  const lista = (grupo === "50" || grupo === "100") ? baraja.slice(0, Number(grupo))
    : grupo === "todo" ? baraja : baraja.filter((q) => delTema(q) === grupo);
  const total = lista.length; // se calcula ahora, antes de añadir repeticiones

  // Desplegable de grupos. Las opciones de 50 y 100 solo salen si hay más preguntas que eso.
  const opcion = (valor, texto) => `<option value="${esc(valor)}" ${valor === grupo ? "selected" : ""}>${esc(texto)}</option>`;
  const selector = () => `<select id="grupo" aria-label="Grupo de preguntas">
    ${opcion("todo", `Todas (${datos.test.length})`)}
    ${datos.test.length > 50 ? opcion("50", "50 preguntas al azar") : ""}
    ${datos.test.length > 100 ? opcion("100", "100 preguntas al azar") : ""}
    ${temas.map((t) => opcion(t, `${t} (${datos.test.filter((q) => delTema(q) === t).length})`)).join("")}</select>`;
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
    const opciones = mezclar([p.correcta, ...p.incorrectas]); // "..." = desplegar la lista
    app.innerHTML = `
      ${selector()}
      <p class="prog">${esRepaso ? "Repaso de una pregunta fallada" : `Pregunta ${vistas.size + 1} de ${total}`}</p>
      <h2>${esc(p.pregunta)}</h2>
      ${ocultarRespuestas ? `<button id="ver">Mostrar respuestas</button>` : ""}
      <div class="opciones" ${ocultarRespuestas ? "hidden" : ""}>${opciones.map((o) => `<button class="op">${esc(o)}</button>`).join("")}</div>
      <p id="fb" class="fb"></p>
      <button id="sig" hidden>Siguiente</button>`;

    conectarGrupo();
    if (ocultarRespuestas) { // primero solo la pregunta; el botón revela las respuestas
      $("#ver").onclick = () => { $("#ver").hidden = true; $(".opciones").hidden = false; };
      $("#ver").focus();
    }
    app.querySelectorAll(".op").forEach((boton) => {
      boton.onclick = () => {
        const acierto = boton.textContent === p.correcta;
        // La puntuación solo cuenta el primer intento de cada pregunta
        if (!esRepaso) {
          vistas.add(p);
          if (acierto) puntos++;
        }
        // Bloqueamos todos los botones y coloreamos la solución
        app.querySelectorAll(".op").forEach((b) => {
          b.disabled = true;
          if (b.textContent === p.correcta) b.classList.add("ok");
        });
        if (acierto) {
          $("#fb").textContent = "¡Correcto!";
        } else {
          boton.classList.add("mal");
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
        $("#sig").hidden = false;
      };
    });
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
  if (tema !== "todo" && tema !== "marcadas" && !temas.includes(tema)) tema = "todo";
  const delTema = (t) => (t.tema || "Sin tema");
  const elegida = (t) => tema === "todo" || (tema === "marcadas" ? estaMarcada(t) : delTema(t) === tema);
  const lista = mezclar(datos.tarjetas.filter(elegida));
  let i = 0, girada = false;

  // Desplegable de grupos: se calcula cada vez para que el contador de marcadas esté al día
  const selector = () => {
    const opciones = temas.map((nombre) => {
      const cuantas = datos.tarjetas.filter((x) => delTema(x) === nombre).length;
      return `<option value="${esc(nombre)}" ${nombre === tema ? "selected" : ""}>${esc(nombre)} (${cuantas})</option>`;
    }).join("");
    const nMarcadas = datos.tarjetas.filter(estaMarcada).length;
    return `<select id="tema" aria-label="Tema de las tarjetas">
      <option value="todo" ${tema === "todo" ? "selected" : ""}>Todo (${datos.tarjetas.length})</option>
      ${hayMarcas ? `<option value="marcadas" ${tema === "marcadas" ? "selected" : ""}>★ Para repasar (${nMarcadas})</option>` : ""}
      ${opciones}</select>`;
  };
  if (!lista.length) { // por ejemplo, "Para repasar" cuando todavía no has marcado ninguna
    app.innerHTML = `${selector()}<p class="aviso">No hay tarjetas marcadas. Marca con ☆ las que quieras repasar y aparecerán aquí.</p>`;
    $("#tema").onchange = (e) => verTarjetas(e.target.value);
    return;
  }

  function mostrar(leer) { // leer = true cuando se llega a una tarjeta nueva (no al girarla)
    const t = lista[i];
    const marcada = estaMarcada(t);
    // Texto del lado que se está viendo, sin aclaraciones como "(animal)"
    const visible = (girada ? t.reverso : t.anverso).replace(/\s*\(.*\)\s*$/, "");
    // El botón de voz solo se activa si ese lado es solo japonés (hiragana, katakana o kanji)
    const sonido = "speechSynthesis" in window && /^[\u3040-\u30ff\u4e00-\u9fff\s、。]+$/.test(visible);
    app.innerHTML = `
      ${selector()}
      <p class="prog">Tarjeta ${i + 1} de ${lista.length} · toca la tarjeta para girarla</p>
      <button class="tarjeta ${girada ? "reverso" : ""}">${esc(girada ? t.reverso : t.anverso)}</button>
      <div class="fila">
        <button id="ant">← Anterior</button>
        <button id="oir" aria-label="Escuchar la palabra" title="Escuchar la palabra" ${sonido ? "" : 'style="visibility:hidden"'}>🔊</button>
        <button id="marca" aria-label="${marcada ? "Quitar de las tarjetas para repasar" : "Marcar para repasar"}"
          title="${marcada ? "Quitar de las tarjetas para repasar" : "Marcar para repasar"}" ${hayMarcas ? "" : "hidden"}>${marcada ? "★" : "☆"}</button>
        <button id="sig">Siguiente →</button></div>`;
    $("#tema").onchange = (e) => verTarjetas(e.target.value); // cambia de grupo y vuelve a barajar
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
    ${barraHtml("unir", (e) => e.titulo, pos)}
    <h2>Une cada pareja</h2>
    <div class="marcador"><span id="marc">Aciertos: 0 de ${total}</span></div>
    <div class="columnas"><div id="col-izq">${izq.map((x) => boton(x, "izq")).join("")}</div>
    <div id="col-der">${der.map((x) => boton(x, "der")).join("")}</div></div>`;
  conectarBarra("unir", pos, verUnir);

  const colIzq = $("#col-izq"), colDer = $("#col-der");
  let elegido = null;   // botón de la izquierda seleccionado
  let ocupado = false;  // true mientras hay una animación en marcha (ignora clics)
  let aciertos = 0, resueltas = 0;

  function alTerminar() {
    ocupado = false;
    if (resueltas === total) {
      anotarResultado("unir", pos, aciertos === total ? "ok" : "mal");
      $("#marc").innerHTML = `¡Terminado! Has acertado ${aciertos} de ${total}. <button id="rep">Repetir</button>`;
      $("#rep").onclick = () => verUnir(pos);
    }
  }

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
      $("#marc").textContent = `Aciertos: ${aciertos} de ${total}`;
    };
  });
}

// ================= 6. TIPO 4: COMPLETAR HUECOS (arrastrar palabras) =================
// "tipo" es "huecos" (frases de ejemplos.js) o "adjetivos" (frases generadas por adjetivos.js)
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

  app.innerHTML = `
    ${tipo === "adjetivos" ? cabeceraAdjetivos() : ""}
    ${barraHtml(tipo, (e, i) => e.traduccion || "Ejercicio " + (i + 1), pos)}
    <h2>${tipo === "adjetivos" ? "Completa la frase: elige cada palabra, también la terminación" : "Traduce la frase: arrastra cada palabra a su hueco"}</h2>
    <div class="frase">${fraseHtml}</div>
    <div class="banco">${palabras.map((p) => `<span class="palabra" draggable="true">${esc(p)}</span>`).join("")}</div>
    <div class="fila"><button id="comp">Comprobar</button><button id="reint">Reintentar</button></div>
    <p id="fb" class="fb"></p>`;
  conectarBarra(tipo, pos, (p) => verHuecos(p, tipo));
  if (tipo === "adjetivos") $("#tipo-adj").onchange = (e) => abrirAdjetivos(e.target.value);

  const banco = $(".banco");
  let arrastrada = null; // palabra que se está arrastrando
  let elegida = null;    // palabra elegida con un clic (útil en el móvil, donde arrastrar falla)

  // Poner una palabra en un hueco; si ya había otra, vuelve al banco
  function colocar(hueco, palabra) {
    if (hueco.firstElementChild) banco.appendChild(hueco.firstElementChild);
    hueco.appendChild(palabra);
    palabra.classList.remove("sel");
    elegida = null;
  }

  app.querySelectorAll(".palabra").forEach((p) => {
    p.ondragstart = () => { arrastrada = p; };
    p.onclick = () => {
      if (p.parentElement !== banco) { banco.appendChild(p); return; } // en un hueco: devolver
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
      if (arrastrada) colocar(h, arrastrada);
    };
    h.onclick = () => { if (elegida) colocar(h, elegida); }; // alternativa por clic
  });
  // Soltar en el banco también devuelve la palabra
  banco.ondragover = (e) => e.preventDefault();
  banco.ondrop = () => { if (arrastrada) banco.appendChild(arrastrada); };

  let comprobado = false; // solo cuenta la primera comprobación de cada intento
  $("#comp").onclick = () => {
    let bien = 0;
    app.querySelectorAll(".hueco").forEach((h) => {
      const ok = h.firstElementChild && h.firstElementChild.textContent === h.dataset.resp;
      h.classList.remove("ok", "mal");
      h.classList.add(ok ? "ok" : "mal");
      if (ok) bien++;
    });
    if (!comprobado) {
      comprobado = true;
      anotarResultado(tipo, pos, bien === respuestas.length ? "ok" : "mal");
    }
    $("#fb").textContent = `${bien} de ${respuestas.length} huecos correctos.`;
  };
  $("#reint").onclick = () => verHuecos(pos, tipo);
}

// ================= 7. ORDENAR (forma la frase en japonés con palabras sueltas) =================
// Cada ejercicio da una frase en español y un montón de palabras: las correctas más
// "intrusos" (palabras del mismo tipo que no hay que usar). Usa la misma sesión de práctica
// que unir y huecos: orden aleatorio, botones anterior/siguiente y marcas ✅ / ❌.
// Tipos de frase del ordenar aleatorio: [valor, texto]. El valor es el nombre de la categoría en generador.js
const CATEGORIAS_ALEATORIO = [
  ["aleatorio", "Aleatorio (todo mezclado)"], ["numeros", "Números (precios, cuántos hay)"],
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

// "tipo" es "ordenar" (frases de ejemplos.js) o "ordenarAleatorio" (frases generadas por generador.js)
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

  app.innerHTML = `
    ${tipo === "ordenarAleatorio" ? selectorCategoria() : ""}
    ${barraHtml(tipo, (e) => e.es, pos)}
    <h2>${esc(ej.es)}</h2>
    <p class="aviso">Forma la frase en japonés. Sobran algunas palabras.</p>
    <div class="banco" id="banco"></div>
    <div class="frase-armada" id="armada" aria-live="polite"></div>
    <div class="fila"><button id="comp">Comprobar</button><button id="reiniciar">Empezar de nuevo</button></div>
    <p id="fb" class="fb"></p>`;
  conectarBarra(tipo, pos, (p) => verOrdenar(p, tipo));
  if (tipo === "ordenarAleatorio") $("#categoria").onchange = (e) => abrirOrdenarAleatorio(e.target.value);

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
    const acierto = [ej.frase, ...(ej.otras || [])].some((f) => f.join("") === dicho);
    $("#armada").classList.add(acierto ? "ok" : "mal");
    $("#fb").textContent = acierto ? "¡Correcto!" : `Incorrecto. La frase era: ${ej.frase.join("")}`;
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
    $("#comp").hidden = false;
    pintar();
  };
  pintar();
}

// ================= 8. DIBUJOS (preguntas sobre dibujos que se generan al azar) =================
// generador: dibujos.js. Cada vez que se abre la pestaña (o se cambia de tipo) se crean dibujos nuevos.
// Funciona como el test: respuestas de elección múltiple y repetición de las falladas (según Configuración).
const TIPOS_DIBUJO = [["mezcla", "Todo mezclado"], ["cuantos", "¿Cuántos hay?"], ["donde", "¿Dónde está?"]];
function verDibujos(tipo = config.dibujos.tipo) {
  if (!TIPOS_DIBUJO.some(([valor]) => valor === tipo)) tipo = "mezcla";
  config.dibujos.tipo = tipo;
  guardarConfig(); // se recuerda el último tipo elegido
  const { cantidad, repetirFallos, minEspera, maxEspera } = config.dibujos;
  const lista = generarDibujos(cantidad, tipo); // preguntas con su dibujo (svg)
  const total = lista.length;
  const vistas = new Set(); // preguntas ya contestadas al menos una vez
  let i = 0, puntos = 0, repasos = 0;
  const selector = () => `<select id="tipo-dibujo" aria-label="Tipo de ejercicio">${TIPOS_DIBUJO.map(([valor, texto]) =>
    `<option value="${valor}" ${valor === tipo ? "selected" : ""}>${texto}</option>`).join("")}</select>`;

  function mostrar() {
    if (i >= lista.length) {
      app.innerHTML = `${selector()}<h2>Resultado</h2><p class="grande">${puntos} / ${total}</p>
        <p class="aviso">Aciertos a la primera.${repetirFallos ? ` Veces que se ha repetido una pregunta por fallarla: ${repasos}.` : ""}</p>
        <button id="rep">Repetir con dibujos nuevos</button>`;
      $("#tipo-dibujo").onchange = (e) => verDibujos(e.target.value);
      $("#rep").onclick = () => verDibujos(tipo);
      return;
    }
    const p = lista[i];
    const esRepaso = vistas.has(p); // una pregunta repetida conserva su mismo dibujo
    app.innerHTML = `
      ${selector()}
      <p class="prog">${esRepaso ? "Repaso de una pregunta fallada" : `Pregunta ${vistas.size + 1} de ${total}`}</p>
      <div class="dibujo">${p.svg}</div>
      <h2>${esc(p.pregunta)}</h2>
      <div class="opciones">${mezclar([p.correcta, ...p.incorrectas]).map((o) => `<button class="op">${esc(o)}</button>`).join("")}</div>
      <p id="fb" class="fb"></p>
      <button id="sig" hidden>Siguiente</button>`;
    $("#tipo-dibujo").onchange = (e) => verDibujos(e.target.value); // cambia de tipo y genera dibujos nuevos
    app.querySelectorAll(".op").forEach((boton) => {
      boton.onclick = () => {
        const acierto = boton.textContent === p.correcta;
        if (!esRepaso) { vistas.add(p); if (acierto) puntos++; } // la puntuación solo cuenta el primer intento
        app.querySelectorAll(".op").forEach((b) => { b.disabled = true; if (b.textContent === p.correcta) b.classList.add("ok"); });
        if (acierto) {
          $("#fb").textContent = "¡Correcto!";
        } else {
          boton.classList.add("mal");
          if (repetirFallos) { // vuelve a salir, con el mismo dibujo, tras un número de preguntas al azar
            lista.splice(i + 1 + aleatorio(minEspera, maxEspera), 0, p);
            repasos++;
          }
          $("#fb").textContent = `Incorrecto. Esta pregunta ${repetirFallos ? "se repetirá" : "no se repetirá"}.`;
        }
        $("#sig").hidden = false;
      };
    });
    $("#sig").onclick = () => { i++; mostrar(); };
  }
  mostrar();
}

// ================= 9. ADJETIVOS (completar frases con adjetivos en い y en な) =================
// Las frases se generan en adjetivos.js, con el mismo formato que los huecos, y se muestran con verHuecos.
// Hay que elegir el sustantivo, la raíz del adjetivo, su terminación (い, くない, かった...), la partícula y el verbo.
const TIPOS_ADJETIVO = [["mezcla", "Todo mezclado"], ["simples", "Frases sencillas (tiempo y negación)"],
  ["union", "Unir adjetivos (くて / で)"], ["sustantivo", "Antes de un sustantivo (い / な)"]];

// Desplegable de tipo + resumen de las reglas (de tus apuntes) que se puede abrir y cerrar
function cabeceraAdjetivos() {
  return `<select id="tipo-adj" aria-label="Tipo de frase">${TIPOS_ADJETIVO.map(([valor, texto]) =>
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
  datos.adjetivos = generarAdjetivos(config.adjetivos.cantidad, tipo);
  nuevaSesion("adjetivos");
  verHuecos(0, "adjetivos");
}

// ================= 10. DICTADO (escribe lo que oyes) =================
// Usa la síntesis de voz del navegador (Web Speech API): speechSynthesis lee un texto en voz alta.
// No hace falta instalar nada ni conectarse a ningún servicio. La voz japonesa depende de tu dispositivo.
function hablar(texto, lento) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel(); // corta lo que estuviera sonando
  const voz = new SpeechSynthesisUtterance(texto);
  voz.lang = "ja-JP";
  voz.rate = lento ? 0.6 : 0.9; // 1 = velocidad normal
  speechSynthesis.speak(voz);
}
// Para comparar solo las letras: quita espacios y signos y unifica caracteres parecidos
const limpiar = (t) => t.normalize("NFKC").replace(/[\s、。,.!?！？・「」]/g, "");

function verDictado(grupo = "20") { // "20" = 20 palabras al azar, "todo" o el nombre de un tema
  // Palabras de los ejercicios de unir, sin repetir
  const todas = [], yaEsta = new Set();
  // Cada par es [japonés, español, kanji, otras formas válidas]; los dos últimos son opcionales
  datos.unir.forEach((u) => u.pares.forEach(([jp, es, kanji, alt]) => {
    if (!yaEsta.has(jp)) { yaEsta.add(jp); todas.push({ jp, es, tema: u.titulo, alt }); }
  }));
  if (!todas.length) return vacio();
  const { repetirFallos, minEspera, maxEspera } = config.dictado; // ajustes de la sección Configuración
  const temas = listaDeTemas(todas);
  if (!["20", "todo"].includes(grupo) && !temas.includes(grupo)) grupo = "20";
  const baraja = mezclar(todas);
  const lista = grupo === "20" ? baraja.slice(0, 20)
    : grupo === "todo" ? baraja : baraja.filter((x) => x.tema === grupo);
  const total = lista.length;
  const vistas = new Set(); // palabras ya intentadas; las falladas se repiten según la configuración
  let i = 0, puntos = 0, repasos = 0;

  const opcion = (valor, texto) => `<option value="${esc(valor)}" ${valor === grupo ? "selected" : ""}>${esc(texto)}</option>`;
  const selector = () => `<select id="grupo" aria-label="Grupo de palabras">
    ${opcion("20", "20 palabras al azar")}${opcion("todo", `Todas (${todas.length})`)}
    ${temas.map((t) => opcion(t, `${t} (${todas.filter((x) => x.tema === t).length})`)).join("")}</select>`;
  // Aviso si el dispositivo no puede leer en voz alta o no tiene voz japonesa
  const voces = "speechSynthesis" in window ? speechSynthesis.getVoices() : [];
  const aviso = !("speechSynthesis" in window) ? "Tu navegador no puede leer en voz alta."
    : (voces.length && !voces.some((v) => v.lang.toLowerCase().replace("_", "-").startsWith("ja")))
      ? "Tu dispositivo no parece tener una voz japonesa instalada; puede sonar con acento extraño." : "";

  function mostrar() {
    if (i >= lista.length) {
      app.innerHTML = `${selector()}<h2>Resultado</h2><p class="grande">${puntos} / ${total}</p>
        <p class="aviso">Aciertos a la primera.${repetirFallos ? ` Veces que se ha repetido una palabra por fallarla: ${repasos}.` : ""}</p>
        <button id="rep">Repetir</button>`;
      $("#grupo").onchange = (e) => verDictado(e.target.value);
      $("#rep").onclick = () => verDictado(grupo);
      return;
    }
    const p = lista[i];
    const esRepaso = vistas.has(p);
    app.innerHTML = `
      ${selector()}
      <p class="prog">${esRepaso ? "Repaso de una palabra fallada" : `Palabra ${vistas.size + 1} de ${total}`}</p>
      ${aviso ? `<p class="aviso">${esc(aviso)}</p>` : ""}
      <div class="fila"><button id="oir">🔊 Escuchar</button><button id="lento">🐢 Más lento</button></div>
      <input id="resp" class="entrada" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false"
        placeholder="Escribe lo que oyes (hiragana o katakana)" aria-label="Lo que oyes">
      <div class="fila"><button id="comp">Comprobar</button><button id="sig" hidden>Siguiente</button></div>
      <p id="fb" class="fb"></p>`;
    $("#grupo").onchange = (e) => verDictado(e.target.value);
    $("#oir").onclick = () => hablar(p.jp, false);
    $("#lento").onclick = () => hablar(p.jp, true);

    const entrada = $("#resp");
    let hecho = false; // true cuando ya has comprobado esta palabra
    function comprobar() {
      if (!limpiar(entrada.value)) return; // no hace nada si está vacío
      hecho = true;
      // Vale la palabra principal o cualquiera de sus otras formas (por ejemplo "いい" y "よい")
      const acierto = [p.jp, ...(p.alt || [])].some((f) => limpiar(f) === limpiar(entrada.value));
      if (!esRepaso) { vistas.add(p); if (acierto) puntos++; } // solo cuenta el primer intento
      entrada.readOnly = true;
      entrada.classList.add(acierto ? "ok" : "mal");
      if (acierto) {
        $("#fb").textContent = `¡Correcto! ${p.jp} = ${p.es}`;
      } else {
        if (repetirFallos) {
          // La palabra vuelve a salir tras un número de palabras al azar (sorpresa: no se le dice)
          lista.splice(i + 1 + aleatorio(minEspera, maxEspera), 0, p);
          repasos++;
        }
        $("#fb").textContent = `Incorrecto. Era: ${p.jp} (${p.es}). Esta palabra ${repetirFallos ? "se repetirá" : "no se repetirá"}.`;
      }
      $("#comp").hidden = true;
      $("#sig").hidden = false;
    }
    const siguiente = () => { i++; mostrar(); };
    $("#comp").onclick = comprobar;
    $("#sig").onclick = siguiente;
    // Intro comprueba o pasa a la siguiente. isComposing: no actuar mientras se está
    // confirmando una conversión del teclado japonés (que también usa Intro).
    entrada.onkeydown = (e) => {
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); hecho ? siguiente() : comprobar(); }
    };
    entrada.focus();
    hablar(p.jp, false); // lee la palabra al aparecer (si el navegador lo permite)
  }
  mostrar();
}

// ================= 11. CANCIONES (no es un ejercicio: es una sección de lectura) =================
// Las letras están en canciones.js (la lista CANCIONES). Cada verso se muestra en japonés
// y, al tocarlo, aparece su traducción debajo.
function verCanciones(n = 0) {
  if (!CANCIONES.length) return vacio();
  const c = CANCIONES[n];
  const opciones = CANCIONES.map((x, i) =>
    `<option value="${i}" ${i === n ? "selected" : ""}>${esc(x.titulo)} · ${esc(x.artista)}</option>`).join("");
  // Un verso vacío (jp: "") es un separador entre estrofas
  const versos = c.letra.map((l) => l.jp
    ? `<button class="verso" aria-expanded="false"><span class="jp">${esc(l.jp)}</span><span class="es">${esc(l.es || "")}</span></button>`
    : `<div class="separador"></div>`).join("");

  app.innerHTML = `
    <select id="cancion" aria-label="Canción">${opciones}</select>
    ${c.nota ? `<p class="aviso">${esc(c.nota)}</p>` : ""}
    ${c.letra.length
      ? `<div class="fila"><button id="todo">Mostrar / ocultar todas las traducciones</button></div><div class="letra">${versos}</div>`
      : `<p class="aviso">Todavía no hay letra. Añádela en canciones.js (las instrucciones están al principio del archivo).</p>`}`;

  $("#cancion").onchange = (e) => verCanciones(Number(e.target.value));
  const botones = app.querySelectorAll(".verso");
  botones.forEach((b) => {
    b.onclick = () => { // toca un verso: muestra u oculta su traducción
      b.classList.toggle("abierto");
      b.setAttribute("aria-expanded", b.classList.contains("abierto"));
    };
  });
  if ($("#todo")) $("#todo").onclick = () => {
    const algunoCerrado = [...botones].some((b) => !b.classList.contains("abierto"));
    botones.forEach((b) => {
      b.classList.toggle("abierto", algunoCerrado);
      b.setAttribute("aria-expanded", algunoCerrado);
    });
  };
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

  // Ajuste solo del test: ocultar las respuestas hasta pulsar un botón
  const extraTest = `<label class="ajuste"><span>Mostrar primero solo la pregunta (las respuestas aparecen al pulsar un botón)</span>
    <input type="checkbox" id="test-ocultar" ${config.test.ocultarRespuestas ? "checked" : ""}></label>`;

  // Ajuste solo de los adjetivos: cuántas frases tiene cada ronda
  const extraAdjetivos = `<fieldset>
      <legend>Adjetivos</legend>
      <label class="ajuste"><span>Número de frases por ronda</span>
        <input type="number" id="adjetivos-cantidad" min="1" max="50" value="${config.adjetivos.cantidad}"></label>
    </fieldset>`;
  // Ajuste solo de los dibujos: cuántas preguntas tiene cada ronda
  const extraDibujos = `<label class="ajuste"><span>Número de preguntas por ronda</span>
    <input type="number" id="dibujos-cantidad" min="1" max="50" value="${config.dibujos.cantidad}"></label>`;

  app.innerHTML = `
    <h2>Configuración</h2>
    ${bloque("test", "Test", "pregunta", "preguntas", extraTest)}
    ${bloque("dictado", "Dictado", "palabra", "palabras")}
    ${bloque("dibujos", "Dibujos", "pregunta", "preguntas", extraDibujos)}
    ${extraAdjetivos}
    <fieldset>
      <legend>Tarjetas</legend>
      <label class="ajuste"><span>Leer la palabra en voz alta al aparecer cada tarjeta</span>
        <input type="checkbox" id="tarjetas-leer" ${config.tarjetas.leerAlAparecer ? "checked" : ""}></label>
    </fieldset>
    <fieldset>
      <legend>Ordenar aleatorio</legend>
      <label class="ajuste"><span>Número de frases que se generan cada vez</span>
        <input type="number" id="aleatorio-cantidad" min="1" max="100" value="${config.ordenarAleatorio.cantidad}"></label>
    </fieldset>
    <fieldset>
      <legend>Mis datos</legend>
      <p class="aviso">${usuario ? `Usuario: ${esc(nombreUsuario())}. Se guardan los aciertos y fallos de Unir, Huecos y Ordenar, y las tarjetas marcadas.`
        : "Sin conexión o sin usuario: no hay datos guardados."}</p>
      <div class="fila">
        <button id="borrar-progreso" ${puedeGuardar() ? "" : "disabled"}>Borrar mis aciertos y fallos</button>
        <button id="borrar-marcas" ${puedeGuardar() ? "" : "disabled"}>Quitar mis marcas de tarjetas</button>
      </div>
    </fieldset>
    <div class="fila"><button id="restaurar">Restaurar valores iniciales</button><span id="msg" class="fb"></span></div>`;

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
  conectar("dictado");
  conectar("dibujos");
  $("#adjetivos-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.adjetivos.cantidad = Number.isNaN(n) ? config.adjetivos.cantidad : Math.min(50, Math.max(1, n)); // se limita a 1-50
    e.target.value = config.adjetivos.cantidad;
    guardarConfig();
    $("#msg").textContent = "Guardado ✓";
  };
  $("#dibujos-cantidad").onchange = (e) => {
    const n = parseInt(e.target.value, 10);
    config.dibujos.cantidad = Number.isNaN(n) ? config.dibujos.cantidad : Math.min(50, Math.max(1, n)); // se limita a 1-50
    e.target.value = config.dibujos.cantidad;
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
  if (!puedeGuardar()) return; // sin conexión: no se carga nada
  try {
    const doc = await refUsuario().get();
    if (doc.exists) {
      const d = doc.data();
      progreso = d.resultados || {};
      marcadas = d.tarjetasMarcadas || {};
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
  usuario = null; progreso = {}; marcadas = {};
  Object.keys(sesion).forEach((t) => delete sesion[t]);
  document.body.classList.remove("sin-sesion");
  document.querySelector("#nombre-usuario").textContent = "Modo sin conexión";
  document.querySelector("#salir").hidden = true; // no hay sesión que cerrar
  document.querySelector("#usuario").hidden = false;
  actualizarRed();
  document.querySelectorAll("nav button").forEach((x) => x.classList.toggle("activo", x.dataset.sec === "test"));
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
  document.querySelectorAll("nav button").forEach((x) => x.classList.toggle("activo", x.dataset.sec === "test"));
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
      progreso = {}; marcadas = {};
      Object.keys(sesion).forEach((t) => delete sesion[t]);
      mostrarLogin();
    }
  });
  document.querySelector("#salir").onclick = () => auth.signOut(); // "Cambiar de usuario"
}

const secciones = { test: verTest, tarjetas: verTarjetas, unir: () => { nuevaSesion("unir"); verUnir(0); },
  huecos: () => { nuevaSesion("huecos"); verHuecos(0); },
  ordenar: () => { nuevaSesion("ordenar"); verOrdenar(0); },
  // Cada vez que se abre la pestaña se generan frases nuevas (generador.js)
  ordenarAleatorio: () => abrirOrdenarAleatorio(),
  dibujos: () => verDibujos(),
  adjetivos: () => abrirAdjetivos(), dictado: () => verDictado(), canciones: () => verCanciones(0), configuracion: verConfiguracion };

document.querySelectorAll("nav button").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll("nav button").forEach((x) => x.classList.remove("activo"));
    b.classList.add("activo");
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
