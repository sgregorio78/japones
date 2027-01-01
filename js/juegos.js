/* JUEGOS: los ocho ejercicios del menú "Juegos".
     1. Cifras en hiragana        2. Un número, muchas lecturas   3. ¿Con qué lo cuento?   4. El reloj
     5. Las cestas                6. El konbini                   7. Detective             8. La carrera del えと

   Las listas (cosas que contar, productos...) están en datos/juegos.js, y las lecturas de números y contadores
   en datos/resumenes.js. Usa cosas de app.js: app, $, esc, mezclar, alAzar, aleatorio, distractores, opcionesHtml,
   hablar, vigilarJapones, config... y registrarActividad (calendario.js).

   Casi todos los juegos usan la misma función, ronda(): se encarga de contar las preguntas, repetir las falladas,
   enseñar el resultado y guardar la práctica en el calendario. Cada juego solo dibuja su pregunta.
   Para añadir un juego: escribe su función aquí, ponla en el "return" del final, en "secciones" (app.js),
   en el menú (index.html) y en NOMBRES_ACTIVIDAD (calendario.js). */
"use strict";

const Juegos = (() => {
  // ================= HERRAMIENTAS COMUNES =================
  const contador = (id) => CONTADORES.find((c) => c.id === id);

  // Lecturas válidas de un número suelto. Al final, 4, 7 y 9 tienen dos: じゅうよん / じゅうし
  function lecturasCifra(n) {
    if (n === 0) return ["ゼロ", "れい"];
    const normal = numeroEnKana(n);
    const otra = { よん: "し", なな: "しち", きゅう: "く" };
    const final = Object.keys(otra).find((k) => normal.endsWith(k));
    return final && n % 10 ? [normal, normal.slice(0, -final.length) + otra[final]] : [normal];
  }
  // Lecturas válidas de un número con contador: la primera es la más habitual. [] si no la tenemos
  function lecturasContador(c, n) {
    const mas = (c.mas || []).find((m) => m[0] === n);
    const base = (n <= 10 ? c.lecturas[n - 1] : mas ? mas[2] : "").split("/").filter(Boolean);
    const extra = { nin9: ["くにん"], nen9: ["くねん"] }[c.id + n] || []; // menos habituales, pero correctas
    return [...base, ...base.filter((l) => l.startsWith("じゅっ")).map((l) => l.replace("じゅっ", "じっ")), ...extra];
  }
  // Compara lo escrito con las respuestas válidas (sin espacios ni signos; un です final no molesta)
  const igual = (dada, validas) => {
    const plano = (t) => aHiragana(limpiar(t));
    return validas.some((v) => plano(v) === plano(dada) || plano(v) + "です" === plano(dada));
  };
  const jp = (t) => `<b lang="ja">${esc(t)}</b>`;
  const botonOir = (t) => `<button type="button" class="fk-voz" data-oir="${esc(t)}" aria-label="Escuchar">🔊</button>`;
  const botonFicha = (seccion, clave, texto) => `<button type="button" class="jg-ficha" data-seccion="${seccion}" data-clave="${clave}">📖 ${esc(texto)}</button>`;
  // Conecta los botones 🔊 y 📖 que haya dentro de un trozo de página
  function conectarBotones(caja) {
    caja.querySelectorAll("[data-oir]").forEach((b) => { b.onclick = () => hablar(b.dataset.oir); });
    caja.querySelectorAll("[data-seccion]").forEach((b) => { b.onclick = () => Resumenes.abrir(b.dataset.seccion, b.dataset.clave); });
  }
  // Una frase con un recuadro por palabra (cada uno abre su ficha) y su traducción debajo
  // "cantidades" (opcional): lecturas de contadores que hay detrás de cada を. Van en un solo recuadro sin ficha,
  // porque el diccionario las confundiría (にほん sería "Japón" y no "dos cosas alargadas")
  function fraseConFichas(caja, frase, es, cantidades = []) {
    const trozos = Palabras.separarLibre(frase, es);
    let desde = 0;
    cantidades.forEach((cantidad) => {
      const i = trozos.findIndex((t, k) => k >= desde && t.texto === "を") + 1;
      let fin = i, junto = "";
      while (fin < trozos.length && junto.length < cantidad.length) junto += trozos[fin++].texto || "";
      if (!junto.startsWith(cantidad)) return;
      const nuevos = [{ texto: cantidad, marcado: cantidad, lectura: cantidad }];
      // にこと se corta como に + こと: la と que sobra vuelve a ser la partícula (sacada de una frase sin dudas)
      if (junto === cantidad + "と") nuevos.push(Palabras.separarLibre("いぬと ねこが います。").find((t) => t.texto === "と"));
      trozos.splice(i, fin - i, ...nuevos);
      desde = i + 1;
    });
    caja.innerHTML = `<div class="tr-palabras" lang="ja">${Palabras.html(trozos, { recuadros: true })}</div><p class="aviso">${esc(es)}</p>`;
    Palabras.enlazar(caja.querySelector(".tr-palabras"), trozos);
  }
  // Un desplegable de ajustes del juego. Lo elegido se guarda en config.juegos[ajuste] y se empieza de nuevo
  const selector = (ajuste, opciones, etiqueta) => `<select data-ajuste="${ajuste}" aria-label="${etiqueta}">${opciones.map(([valor, texto]) =>
    `<option value="${valor}" ${valor === config.juegos[ajuste] ? "selected" : ""}>${texto}</option>`).join("")}</select>`;

  // Reparte "cuantas" preguntas de una lista: barajadas, y repitiendo solo cuando se acaban
  function repartir(lista, cuantas) {
    const r = [];
    while (lista.length && r.length < cuantas) r.push(...mezclar(lista));
    return r.slice(0, cuantas).map((p) => ({ ...p })); // copias: así cada pregunta es un objeto distinto
  }

  // ----- La ronda -----
  //   sec: nombre de la sección (para el calendario)   titulo: lo que se ve arriba
  //   crear: función que da la lista de preguntas      cabecera: HTML con los desplegables (opcional)
  //   dibujar(zona, p, responder): pinta la pregunta p dentro de "zona" y, cuando se contesta, llama a
  //       responder(acierto, explicación en HTML)
  //   repetir: ¿se repiten las falladas?   seguir: ¿pasa sola a la siguiente al acertar?
  function ronda(juego) {
    const { sec, titulo, crear, dibujar, cabecera = "", nombre = "Pregunta", repetir = true, seguir = false } = juego;
    const { repetirFallos, minEspera, maxEspera } = config.test; // los mismos ajustes de repetición que el Test
    const lista = crear(), total = lista.length;
    if (!total) return vacio();
    const vistas = new Set();
    let i = 0, puntos = 0;
    const conectarAjustes = () => app.querySelectorAll("[data-ajuste]").forEach((s) => {
      s.onchange = () => { config.juegos[s.dataset.ajuste] = s.value; guardarConfig(); juego.abrir(); };
    });
    function mostrar() {
      if (i >= lista.length) {
        app.innerHTML = `${cabecera}<h2>${titulo} · Resultado</h2><p class="grande">${puntos} / ${total}</p>
          <p class="aviso">Aciertos a la primera.</p><button id="rep" class="principal">Otra ronda</button>`;
        conectarAjustes();
        $("#rep").onclick = juego.abrir;
        return;
      }
      const p = lista[i], esRepaso = vistas.has(p);
      app.innerHTML = `${cabecera}
        <p class="prog">${esRepaso ? "Repaso de una pregunta fallada" : `${nombre} ${vistas.size + 1} de ${total}`}</p>
        <div id="jg-zona"></div><div id="fb" class="fb" aria-live="polite"></div>
        <div class="fila"><button id="sig" class="principal" hidden>Siguiente</button></div>`;
      conectarAjustes();
      const zona = $("#jg-zona");
      const siguiente = () => { i++; mostrar(); };
      $("#sig").onclick = siguiente;
      let hecho = false;
      dibujar(zona, p, (acierto, explicacion = "") => {
        if (hecho) return; // solo cuenta la primera respuesta
        hecho = true;
        registrarActividad(sec, acierto); // para el calendario
        if (!esRepaso) { vistas.add(p); if (acierto) puntos++; }
        const vuelve = !acierto && repetir && repetirFallos;
        if (vuelve) lista.splice(i + 1 + aleatorio(minEspera, maxEspera), 0, p);
        $("#fb").innerHTML = `<p class="${acierto ? "texto-ok" : "texto-mal"}">${acierto ? "¡Correcto!" : "Incorrecto."}${vuelve ? " Se repetirá." : ""}</p>${explicacion}`;
        conectarBotones($("#fb"));
        $("#sig").hidden = false;
        // zona.isConnected: si mientras tanto has cambiado de sección, no se hace nada
        if (acierto && seguir) setTimeout(() => { if (zona.isConnected) siguiente(); }, 900);
        else $("#sig").focus({ preventScroll: true });
      });
    }
    mostrar();
  }

  // ----- Contestar en hiragana (con el teclado o a mano) -----
  // alContestar(texto) recibe lo escrito, o null con "No lo sé"; devuelve true si está bien (para pintarlo en verde)
  // final (opcional): lo que va detrás y no hay que escribir, como えんです。 en El konbini. Sale ya puesto
  function pedirKana(caja, alContestar, final = "") {
    const aMano = config.juegos.entrada === "mano";
    const verFinal = final ? `<span class="jg-final" lang="ja">${esc(final)}</span>` : "";
    caja.innerHTML = `${aMano ? `<div class="jg-pizarra"></div>${verFinal ? `<p class="centrado">+ ${verFinal}</p>` : ""}` : `
      <div class="jg-linea"><input class="entrada" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" placeholder="Escribe en hiragana" aria-label="Tu respuesta">${verFinal}</div>
      <div class="aviso-teclado" role="status"></div>`}
      <div class="fila jg-botones"><button type="button" class="jg-comp">Comprobar</button><button type="button" class="jg-nose secundario">${NO_LO_SE}</button>
        <button type="button" class="jg-modo modo-entrada">${aMano ? "⌨️ Usar el teclado" : "✍️ Escribir a mano"}</button></div>`;
    const entrada = caja.querySelector(".entrada");
    const pizarra = aMano ? Escritura.crear(caja.querySelector(".jg-pizarra"), { conjunto: "hiragana" }) : null;
    // Se pregunta cómo se lee, así que no valen ni el romaji ni los kanji ni las cifras
    const valeEscritura = entrada ? vigilarJapones([entrada], caja.querySelector(".aviso-teclado"), "lectura") : () => true;
    let hecho = false;
    const terminar = (texto) => {
      if (hecho) return;
      hecho = true;
      caja.querySelector(".jg-botones").hidden = true;
      if (entrada) entrada.readOnly = true; else pizarra.bloquear();
      if (entrada) caja.querySelector(".aviso-teclado").hidden = true;
      const clase = alContestar(texto) ? "ok" : "mal";
      if (entrada) entrada.classList.add(clase); else pizarra.marcar(clase);
    };
    const comprobar = () => {
      const dada = (entrada ? entrada.value : pizarra.valor()).trim();
      if (dada && valeEscritura()) terminar(dada);
    };
    caja.querySelector(".jg-comp").onclick = comprobar;
    caja.querySelector(".jg-nose").onclick = () => terminar(null);
    caja.querySelector(".jg-modo").onclick = () => {
      config.juegos.entrada = aMano ? "teclado" : "mano";
      guardarConfig();
      pedirKana(caja, alContestar, final);
    };
    if (entrada) {
      entrada.onkeydown = (e) => { if (esIntro(e)) { e.preventDefault(); comprobar(); } };
      entrada.focus({ preventScroll: true });
    }
  }

  // ----- Elegir entre varias respuestas -----
  // alElegir(texto) devuelve true si es la correcta. Se marca en verde la correcta y en rojo la elegida si está mal
  function pedirOpcion(caja, opciones, correcta, alElegir) {
    caja.innerHTML = opcionesHtml(mezclar(opciones));
    conectarVerOpciones();
    const botones = [...caja.querySelectorAll(".op")];
    botones.forEach((b) => {
      b.onclick = () => {
        botones.forEach((x) => { x.disabled = true; if (x.textContent === correcta) x.classList.add("ok"); });
        if (b.textContent !== correcta) b.classList.add("mal");
        alElegir(b.textContent === correcta);
      };
    });
  }

  // ================= 1. CIFRAS EN HIRAGANA =================
  const NIVELES_CIFRAS = [["99", "Hasta 99"], ["999", "Hasta 999"], ["9999", "Hasta 9.999"], ["999999", "Con 万 (hasta 999.999)"]];
  // Un número al azar del nivel. La mitad de las veces lleva alguna de las cifras que cambian de sonido
  function cifraAlAzar(tope) {
    if (tope === 99) return aleatorio(11, 99);
    if (tope > 9999) return aleatorio(1, 99) * 10000 + (Math.random() < 0.5 ? cifraAlAzar(9999) : 0);
    const raras = tope === 999 ? [300, 600, 800] : [3000, 8000, 1300, 2600, 5800, 3600];
    const resto = alAzar([0, aleatorio(1, 9) * 10, aleatorio(1, 99)]);
    return (Math.random() < 0.5 ? alAzar(raras) : aleatorio(1, tope === 999 ? 9 : 99) * 100) + resto;
  }
  // Los trozos que cambian de sonido en una cifra: 3.860 → さんぜん, はっぴゃく
  function trozosRaros(n) {
    return [n % 10000, Math.floor(n / 10000)].flatMap((g) => {
      const m = Math.floor(g / 1000), c = Math.floor(g / 100) % 10;
      return [[3, 8].includes(m) ? `${m}000 → ${MILLARES_RAROS[m]}` : "", [3, 6, 8].includes(c) ? `${c}00 → ${CENTENAS_RARAS[c]}` : ""];
    }).filter(Boolean);
  }
  function cifras() {
    const tope = Number(config.juegos.nivelCifras);
    ronda({
      sec: "jgCifras", titulo: "Cifras en hiragana", abrir: cifras,
      cabecera: selector("nivelCifras", NIVELES_CIFRAS, "Nivel"),
      crear: () => {
        const numeros = new Set();
        while (numeros.size < config.juegos.cantidad) numeros.add(cifraAlAzar(tope));
        return [...numeros].map((n) => ({ n }));
      },
      dibujar: (zona, { n }, responder) => {
        zona.innerHTML = `<h2>¿Cómo se lee?</h2><p class="jg-cifra">${n.toLocaleString("es-ES", { useGrouping: "always" })}</p><div class="jg-caja"></div>`;
        pedirKana(zona.querySelector(".jg-caja"), (dada) => {
          const validas = lecturasCifra(n), bien = dada !== null && igual(dada, validas), raros = trozosRaros(n);
          responder(bien, `<p class="jg-solucion">${jp(validas[0])} ${botonOir(validas[0])}</p><p lang="ja">${numeroEnKanji(n)}</p>
            ${raros.length ? `<p class="rs-nota">Ojo, cambia de sonido: ${raros.join(" · ")}</p>` : ""}`);
          return bien;
        });
      }
    });
  }

  // ================= 2. UN NÚMERO, MUCHAS LECTURAS =================
  const MODOS_LECTURAS = [["ficha", "La ficha de un número"], ["mezclado", "Mezclado: edad, horas, fechas..."], ["todos", "Mezclado con todos los contadores"]];
  // Los usos de cada número: [contador, qué es]. "" = el número solo
  const USOS = [["", "número"], ["tsu", "cosas (つ)"], ["nin", "personas"], ["sai", "edad"], ["ji", "hora"], ["gatsu", "mes"], ["nichi", "día del mes"]];
  function lecturas() {
    const ficha = config.juegos.modoLecturas === "ficha";
    // Todas las preguntas sueltas de un contador: del 1 al 10 y las especiales de más de 10 (はたち, はつか...)
    const deContador = (c) => [...Array(10).keys()].map((k) => k + 1).concat((c.mas || []).map((m) => m[0])).map((n) => ({ c, n }));
    ronda({
      sec: "jgLecturas", titulo: "Un número, muchas lecturas", abrir: lecturas, nombre: ficha ? "Número" : "Pregunta",
      cabecera: selector("modoLecturas", MODOS_LECTURAS, "Modo"),
      crear: () => {
        if (ficha) return mezclar([...Array(10).keys()].map((k) => ({ n: k + 1 })));
        const cs = config.juegos.modoLecturas === "todos" ? CONTADORES : USOS.slice(1).map(([id]) => contador(id));
        // Primero se reparte por contadores: si no, saldrían más los que tienen más lecturas especiales
        return repartir(cs.map((c) => ({ c })), config.juegos.cantidad).map(({ c }) => alAzar(deContador(c)));
      },
      dibujar: ficha ? dibujarFicha : (zona, { c, n }, responder) => {
        const mas = (c.mas || []).find((m) => m[0] === n);
        zona.innerHTML = `<h2>¿Cómo se lee?</h2><p class="jg-cifra" lang="ja">${n}${c.kanji}</p>
          <p class="aviso centrado">${c.icono} ${esc(c.para)}</p><div class="jg-caja"></div>`;
        pedirKana(zona.querySelector(".jg-caja"), (dada) => {
          const validas = lecturasContador(c, n), bien = dada !== null && igual(dada, validas);
          responder(bien, `<p class="jg-solucion">${jp((mas ? mas[2] : c.lecturas[n - 1]).replaceAll("/", " / "))} ${botonOir(validas[0])}</p>
            ${c.nota ? `<p class="rs-nota">${esc(c.nota)}</p>` : ""}${botonFicha("contadores", c.id, "Ver el contador " + c.kanji)}`);
          return bien;
        });
      }
    });
  }
  // Modo ficha: todas las lecturas de un número a la vez, una casilla para cada uso
  function dibujarFicha(zona, { n }, responder) {
    const filas = USOS.map(([id, uso]) => {
      const c = id && contador(id);
      return { uso, escrito: n + (c ? c.kanji : ""), validas: c ? lecturasContador(c, n) : NUMEROS.find((x) => x.n === n).lecturas,
        solucion: c ? c.lecturas[n - 1].replaceAll("/", " / ") : NUMEROS.find((x) => x.n === n).lecturas.join(" / ") };
    });
    zona.innerHTML = `<h2>Todas las lecturas del ${n}</h2><p class="aviso">Escríbelas en hiragana.</p>
      <form class="jg-filas" autocomplete="off">${filas.map((f) => `<label><span class="jg-escrito" lang="ja">${f.escrito}</span><small>${esc(f.uso)}</small>
        <input autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja"><span class="jg-vista" lang="ja"></span></label>`).join("")}
        <div class="aviso-teclado" role="status"></div>
        <div class="fila jg-botones"><button>Comprobar</button><button type="button" class="jg-nose secundario">${NO_LO_SE}</button></div></form>`;
    const casillas = [...zona.querySelectorAll("input")];
    const vista = (x) => x.parentElement.querySelector(".jg-vista");
    const avisoTeclado = zona.querySelector(".aviso-teclado"), valeEscritura = vigilarJapones(casillas, avisoTeclado, "lectura");
    casillas.forEach((x, k) => {
      // Intro pasa a la casilla siguiente; en la última, comprueba
      x.onkeydown = (e) => { if (esIntro(e) && casillas[k + 1]) { e.preventDefault(); casillas[k + 1].focus(); } };
    });
    casillas[0].focus({ preventScroll: true });
    function corregir() {
      let bien = 0;
      avisoTeclado.hidden = true;
      casillas.forEach((x, k) => {
        const ok = igual(x.value, filas[k].validas);
        if (ok) bien++;
        x.readOnly = true;
        x.classList.add(ok ? "ok" : "mal");
        vista(x).textContent = (ok ? "✅ " : "❌ ") + filas[k].solucion;
      });
      zona.querySelector(".jg-botones").hidden = true;
      responder(bien === filas.length, `<p>${bien} de ${filas.length} lecturas bien.</p>${botonFicha("numeros", n, "Ver la ficha del " + n)}`);
    }
    zona.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const vacia = casillas.find((x) => !x.value.trim());
      if (vacia) vacia.focus(); else if (valeEscritura()) corregir(); // hay que rellenarlas todas (o pulsar "No lo sé")
    };
    zona.querySelector(".jg-nose").onclick = corregir;
  }

  // ================= 3. ¿CON QUÉ LO CUENTO? =================
  const CONTADORES_COSAS = [...new Set(COSAS_CONTAR.map((x) => x[3]))];
  function contar() {
    ronda({
      sec: "jgContar", titulo: "¿Con qué lo cuento?", abrir: contar,
      crear: () => {
        // Una cosa de cada contador por turno, para que salgan todos (hay muchas más cosas de unos que de otros)
        const cosas = repartir(CONTADORES_COSAS.map((id) => ({ id })), config.juegos.cantidad);
        const usadas = new Set();
        return cosas.map(({ id }) => {
          const suyas = COSAS_CONTAR.filter((x) => x[3] === id), libres = suyas.filter((x) => !usadas.has(x[1]));
          const x = alAzar(libres.length ? libres : suyas);
          usadas.add(x[1]);
          return { x };
        });
      },
      dibujar: (zona, { x: [icono, palabra, es, id, tambien = []] }, responder) => {
        const c = contador(id), texto = (k) => "〜" + contador(k).kana;
        zona.innerHTML = `<h2>¿Con qué contador se cuenta?</h2><p class="jg-dibujo" aria-hidden="true">${icono}</p>
          <p class="palabra-central" lang="ja">${esc(palabra)}</p><div class="jg-caja"></div>`;
        pedirOpcion(zona.querySelector(".jg-caja"), [id, ...distractores(CONTADORES_COSAS, [id, ...tambien])].map(texto), texto(id), (bien) =>
          responder(bien, `<p>${jp(palabra)} (${esc(es)}): ${jp(texto(id))}, para ${esc(c.para)}.</p>
            <p>1, 2, 3: ${jp(c.lecturas.slice(0, 3).map((l) => l.split("/")[0]).join("、"))} ${botonOir(c.lecturas.slice(0, 3).map((l) => l.split("/")[0]).join("、"))}</p>
            ${botonFicha("contadores", id, "Ver el contador " + c.kanji)}`));
      }
    });
  }

  // ================= 4. EL RELOJ =================
  const MODOS_RELOJ = [["mezcla", "Leer y poner la hora"], ["leer", "Solo leer el reloj"], ["poner", "Solo mover las agujas"]];
  const NIVELES_RELOJ = [["punto", "En punto"], ["media", "En punto y はん (y media)"], ["cinco", "Minutos de 5 en 5"], ["menos", "Menos diez, menos cinco: まえ"]];
  const MOMENTOS_RELOJ = [["mezcla", "Con あさ・ひる・よる y ごぜん・ごご"], ["partes", "Con あさ・ひる・よる (mañana, tarde, noche)"], ["ampm", "Con ごぜん・ごご (a. m. y p. m.)"], ["no", "Sin el momento del día"]];
  // Los momentos del día: las dos familias de palabras de los apuntes.
  //   horas: de qué hora a qué hora se pregunta, en 24 horas. Se dejan fuera las dudosas (las 17:00, ¿ひる o よる?)
  const MOMENTOS = {
    partes: [
      { jp: "あさ", icono: "🌅", es: "de la mañana", boton: "Mañana", horas: [5, 11] },
      { jp: "ひる", icono: "☀️", es: "del mediodía o la tarde", boton: "Mediodía o tarde", horas: [12, 15] },
      { jp: "よる", icono: "🌙", es: "de la noche", boton: "Noche", horas: [19, 23] }
    ],
    ampm: [
      { jp: "ごぜん", icono: "🕘", es: "a. m. (antes del mediodía)", boton: "a. m.", horas: [1, 11] },
      { jp: "ごご", icono: "🕒", es: "p. m. (después del mediodía)", boton: "p. m.", horas: [13, 23] }
    ]
  };
  // Un momento y una hora al azar para esos minutos: { familia, momento, h24 }
  function momentoAlAzar(familia, m) {
    const momento = alAzar(MOMENTOS[familia]), [desde, hasta] = momento.horas;
    // Con 40 minutos o más se puede decir la hora siguiente + まえ: se quita la última de cada tramo, porque
    // la siguiente ya sería de otro momento (11:55 → ¿あさ o ひる じゅうにじ ごふん まえ?)
    return { familia, momento, h24: aleatorio(desde, m >= 40 ? hasta - 1 : hasta) };
  }
  const lecturasHora = (h) => lecturasContador(contador("ji"), h);
  function lecturasMinutos(m) {
    const fun = contador("fun"), decena = Math.floor(m / 10), u = m % 10;
    if (m < 10) return lecturasContador(fun, m);
    const delante = decena > 1 ? UNIDADES_KANA[decena] : "";
    return u ? lecturasContador(fun, u).map((l) => delante + "じゅう" + l) : [delante + "じゅっぷん", delante + "じっぷん"];
  }
  // Todas las formas de decir una hora, la mejor primero. Con "menos" solo valen las de まえ (7:55 → はちじごふんまえ)
  // "delante" es el momento del día (あさ, ごご...), o "" si no se pregunta
  function decirHora(h, m, menos, delante = "") {
    const con = (hora, minutos, final = "") => lecturasHora(hora).flatMap((a) => minutos.map((b) => delante + a + b + final));
    if (m === 0) return lecturasHora(h).map((a) => delante + a);
    const antes = m >= 40 ? con((h % 12) + 1, lecturasMinutos(60 - m), "まえ") : [];
    if (menos) return antes;
    return [...(m === 30 ? con(h, ["はん"]) : []), ...con(h, lecturasMinutos(m)), ...antes];
  }
  // El dibujo del reloj (SVG). El centro es (0, 0) y los ángulos se cuentan desde las 12
  function relojSvg() {
    const punto = (grados, r) => [r * Math.sin(grados * Math.PI / 180), -r * Math.cos(grados * Math.PI / 180)].map((v) => v.toFixed(2));
    const rayas = [...Array(60).keys()].map((k) => {
      const [x1, y1] = punto(k * 6, k % 5 ? 45 : 43), [x2, y2] = punto(k * 6, 47);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${k % 5 ? "rj-raya" : "rj-raya5"}"/>`;
    }).join("");
    const numeros = [...Array(12).keys()].map((k) => { const [x, y] = punto((k + 1) * 30, 36.5); return `<text x="${x}" y="${y}">${k + 1}</text>`; }).join("");
    return `<svg class="jg-reloj" viewBox="-50 -50 100 100" role="img" aria-label="Reloj de agujas"><circle r="48.5" class="rj-esfera"/>${rayas}${numeros}
      <line class="rj-hora" y2="-22"/><line class="rj-minutos" y2="-33"/><circle r="2.6" class="rj-centro"/></svg>`;
  }
  function ponerAgujas(svg, h, m) {
    svg.querySelector(".rj-hora").setAttribute("transform", `rotate(${(h % 12) * 30 + m / 2})`); // la corta avanza poco a poco
    svg.querySelector(".rj-minutos").setAttribute("transform", `rotate(${m * 6})`);
  }
  function reloj() {
    const nivel = config.juegos.nivelReloj, menos = nivel === "menos";
    const explicar = ({ h, m, dia }) => {
      const palabra = dia ? dia.momento.jp : "";
      const normal = decirHora(h, m, menos, palabra)[0];
      const otra = !menos && m === 30 ? decirHora(h, m, false, palabra)[1] : m >= 40 ? decirHora(h, m, !menos, palabra)[0] : "";
      // La misma hora con la otra familia: ひるさんじ = ごごさんじ (a las 12 no, porque ごごじゅうにじ se presta a confusión)
      const igualQue = dia && dia.familia === "partes" && dia.h24 !== 12 ? decirHora(h, m, menos, dia.h24 < 12 ? "ごぜん" : "ごご")[0] : "";
      return `<p class="jg-solucion">${dia ? dia.h24 : h}:${String(m).padStart(2, "0")} → ${jp(normal)} ${botonOir(normal)}</p>
        ${otra ? `<p>También: ${jp(otra)} ${botonOir(otra)}</p>` : ""}
        ${igualQue ? `<p>Es lo mismo que: ${jp(igualQue)} ${botonOir(igualQue)}</p>` : ""}
        ${/^(よじ|しちじ|くじ)/.test(normal.slice(palabra.length)) ? `<p class="rs-nota">Horas especiales: 4 → よじ, 7 → しちじ, 9 → くじ.</p>` : ""}`;
    };
    ronda({
      sec: "jgReloj", titulo: "El reloj", abrir: reloj,
      cabecera: selector("modoReloj", MODOS_RELOJ, "Modo") + selector("nivelReloj", NIVELES_RELOJ, "Nivel") + selector("momentoReloj", MOMENTOS_RELOJ, "Momento del día"),
      crear: () => {
        const minutos = { punto: [0], media: [0, 30], cinco: [...Array(11).keys()].map((k) => (k + 1) * 5), menos: [40, 45, 50, 55] }[nivel];
        const { modoReloj, momentoReloj, cantidad } = config.juegos;
        return repartir([...Array(12).keys()].map((k) => ({ h: k + 1 })), cantidad).map(({ h }, k) => {
          const m = alAzar(minutos), poner = modoReloj === "poner" || (modoReloj === "mezcla" && k % 2 === 1);
          if (momentoReloj === "no") return { h, m, poner };
          const dia = momentoAlAzar(momentoReloj === "mezcla" ? alAzar(["partes", "ampm"]) : momentoReloj, m);
          return { h: dia.h24 % 12 || 12, m, poner, dia }; // el reloj de agujas solo tiene 12 horas
        });
      },
      dibujar: (zona, p, responder) => {
        const { h, m, dia } = p, validas = decirHora(h, m, menos, dia ? dia.momento.jp : "");
        if (p.poner) return dibujarPoner(zona, p, validas[0], (bien) => responder(bien, explicar(p)));
        // Qué hay que usar en la respuesta: el momento del día y, en su nivel, まえ
        const usar = [dia ? MOMENTOS[dia.familia].map((x) => x.jp).join(" / ") : "", menos ? "まえ" : ""].filter(Boolean).join(" y ");
        zona.innerHTML = `<h2>¿Qué hora es?${usar ? ` Dila con ${usar}` : ""}</h2>${relojSvg()}
          ${dia ? `<p class="jg-momento"><span aria-hidden="true">${dia.momento.icono}</span> ${dia.momento.es}</p>` : ""}<div class="jg-caja"></div>`;
        ponerAgujas(zona.querySelector("svg"), h, m);
        pedirKana(zona.querySelector(".jg-caja"), (dada) => {
          const bien = dada !== null && igual(dada, validas);
          responder(bien, explicar(p));
          return bien;
        });
      }
    });
  }
  // Poner la hora: se arrastran las agujas con el dedo o el ratón, o se usan los botones de debajo
  // Si la pregunta lleva momento del día, también hay que elegirlo
  function dibujarPoner(zona, { h, m, dia }, texto, alComprobar) {
    const momentos = dia ? MOMENTOS[dia.familia] : [];
    let elegido = null; // el momento del día que has marcado
    let hora = 12, minutos = 0, aguja = null; // lo que marca ahora el reloj y la aguja que se está moviendo
    zona.innerHTML = `<h2>Pon esta hora: <span lang="ja">${esc(texto)}</span> ${botonOir(texto)}</h2>
      <p class="aviso">Arrastra las agujas o usa los botones. La corta marca la hora.${dia ? " Elige también el momento del día." : ""}</p>${relojSvg()}
      <div class="fila jg-ajustar"><span>Hora</span><button type="button" data-h="-1" aria-label="Una hora menos">−</button><button type="button" data-h="1" aria-label="Una hora más">+</button>
        <span>Minutos</span><button type="button" data-m="-5" aria-label="Cinco minutos menos">−</button><button type="button" data-m="5" aria-label="Cinco minutos más">+</button></div>
      ${dia ? `<div class="jg-momentos">${momentos.map((x) => `<button type="button" aria-pressed="false"><span aria-hidden="true">${x.icono}</span>${x.boton}</button>`).join("")}</div>` : ""}
      <div class="fila jg-botones"><button type="button" class="jg-comp">Comprobar</button><button type="button" class="jg-nose secundario">${NO_LO_SE}</button></div>`;
    conectarBotones(zona);
    const svg = zona.querySelector("svg");
    svg.classList.add("rj-mover");
    const pintar = () => ponerAgujas(svg, hora, minutos);
    pintar();
    // Dónde está el dedo: distancia al centro (de 0 a 50) y ángulo desde las 12 (de 0 a 360)
    const lugar = (e) => {
      const r = svg.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * 100 - 50, y = (e.clientY - r.top) / r.height * 100 - 50;
      return { x, y, radio: Math.hypot(x, y), angulo: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360 };
    };
    // Distancia del dedo a una aguja (un segmento que sale del centro), para saber cuál quieres mover
    const lejos = ({ x, y }, grados, largo) => {
      const ux = Math.sin(grados * Math.PI / 180), uy = -Math.cos(grados * Math.PI / 180);
      const t = Math.min(largo, Math.max(0, x * ux + y * uy));
      return Math.hypot(x - t * ux, y - t * uy);
    };
    const mover = (e) => {
      const { angulo } = lugar(e);
      if (aguja === "minutos") minutos = (Math.round(angulo / 30) * 5) % 60;
      else hora = (Math.round((angulo - minutos / 2) / 30) + 12) % 12 || 12;
      pintar();
    };
    svg.onpointerdown = (e) => {
      const donde = lugar(e);
      const aHora = lejos(donde, (hora % 12) * 30 + minutos / 2, 22), aMinutos = lejos(donde, minutos * 6, 33);
      // Si las dos están igual de cerca (a las 12:00 van juntas), cerca del centro es la corta y lejos la larga
      aguja = Math.abs(aHora - aMinutos) < 1 ? (donde.radio > 23 ? "minutos" : "hora") : aHora < aMinutos ? "hora" : "minutos";
      svg.setPointerCapture(e.pointerId); // así se sigue el dedo aunque se salga del reloj
      mover(e);
    };
    svg.onpointermove = (e) => { if (aguja) mover(e); };
    svg.onpointerup = svg.onpointercancel = () => { aguja = null; };
    zona.querySelectorAll("[data-h]").forEach((b) => { b.onclick = () => { hora = (hora + Number(b.dataset.h) + 12) % 12 || 12; pintar(); }; });
    zona.querySelectorAll("[data-m]").forEach((b) => { b.onclick = () => { minutos = (minutos + Number(b.dataset.m) + 60) % 60; pintar(); }; });
    const botonesMomento = [...zona.querySelectorAll(".jg-momentos button")], comprobar = zona.querySelector(".jg-comp");
    comprobar.disabled = !!dia; // hasta elegir el momento del día no se puede comprobar
    botonesMomento.forEach((b, k) => {
      b.onclick = () => {
        elegido = momentos[k];
        botonesMomento.forEach((x) => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); });
        comprobar.disabled = false;
      };
    });
    const terminar = (bien) => {
      botonesMomento.forEach((b, k) => {
        b.disabled = true;
        b.classList.remove("sel");
        if (momentos[k] === dia.momento) b.classList.add("ok"); else if (momentos[k] === elegido) b.classList.add("mal");
      });
      svg.onpointerdown = null;
      zona.querySelector(".jg-ajustar").hidden = zona.querySelector(".jg-botones").hidden = true;
      svg.classList.remove("rj-mover");
      svg.classList.add(bien ? "rj-ok" : "rj-mal");
      if (!bien) ponerAgujas(svg, h, m); // se enseña la hora buena
      alComprobar(bien);
    };
    comprobar.onclick = () => terminar(hora === h && minutos === m && (!dia || elegido === dia.momento));
    zona.querySelector(".jg-nose").onclick = () => terminar(false);
  }

  // ================= 5. LAS CESTAS =================
  const GRUPOS_CESTAS = [["grupos", "Grupos de nombres"], ["aruiru", "ある o いる"], ["adjetivos", "Adjetivos: い o な"], ["verbos", "Verbos: grupo 1, 2 o 3"]];
  // Las cestas de cada tipo: [nombre de la cesta, sus palabras]
  function cestasDe(tipo) {
    // Se usan las palabras marcadas en Configuración; si has dejado muy pocas de una cesta, la lista entera
    const bastantes = (marcadas, todas) => (marcadas.length >= 4 ? marcadas : todas);
    if (tipo === "adjetivos") {
      return [["い", "i"], ["な", "na"]].map(([nombre, t]) =>
        [nombre, bastantes(adjetivosActivos().filter((a) => a.tipo === t), listaAdjetivos().filter((a) => a.tipo === t))]);
    }
    if (tipo === "verbos") {
      return [1, 2, 3].map((g) => ["Grupo " + g, bastantes(palabrasActivas("verbos").filter((v) => v.g === g), PALABRAS.verbos.lista().filter((v) => v.g === g))]);
    }
    const deGrupos = (grupos) => {
      // Tampoco salen las palabras que se leen en el nombre de su cesta (どうぶつ en "Animales (どうぶつ)"): darían la respuesta
      const elegir = (lista) => lista.filter((x) => grupos.includes(x.grupo) && !DUDOSAS_CESTAS.includes(x.jp)
        && !conHiragana(x.grupo).includes(`(${x.jp})`));
      return bastantes(elegir(palabrasActivas("nombres")), elegir(PALABRAS.nombres.lista()));
    };
    if (tipo === "aruiru") return [["あります", deGrupos(["Cosas", "Lugares", "Comida y bebida"])], ["います", deGrupos(["Personas y familia", "Animales"])]];
    return mezclar(["Personas y familia", "Cuerpo", "Animales", "Comida y bebida", "Lugares", "Naturaleza", "Tiempo"]).slice(0, 3).map((g) => [g, deGrupos([g])]);
  }
  function cestas() {
    const tipo = config.juegos.tipoCestas, lasCestas = cestasDe(tipo);
    ronda({
      sec: "jgCestas", titulo: "Las cestas", abrir: cestas, nombre: "Palabra", seguir: true,
      cabecera: selector("tipoCestas", GRUPOS_CESTAS.map(([valor, texto]) => [valor, conHiragana(texto)]), "Qué se clasifica"),
      crear: () => {
        // Se eligen por turnos de cada cesta (para que haya de todas) y luego se barajan
        const montones = lasCestas.map(([, palabras]) => repartir(palabras, config.juegos.cantidad));
        return mezclar([...Array(config.juegos.cantidad).keys()].map((k) => {
          const c = k % montones.length;
          return { palabra: montones[c][Math.floor(k / montones.length)], cesta: c };
        }));
      },
      dibujar: (zona, { palabra, cesta }, responder) => {
        // En los verbos se ve también el significado, para distinguir きる (cortar) de きる (ponerse ropa)
        zona.innerHTML = `<h2>¿A qué cesta va?</h2><p class="aviso">Arrastra la palabra o toca la cesta.</p>
          <div class="jg-hueco"><div class="jg-carta"><span lang="ja">${esc(palabra.jp)}</span>${tipo === "verbos" ? `<small>${esc(palabra.es)}</small>` : ""}</div></div>
          <div class="jg-cestas">${lasCestas.map(([nombre], k) => `<button type="button" class="jg-cesta" data-cesta="${k}"><span aria-hidden="true">🧺</span>${esc(conHiragana(nombre))}</button>`).join("")}</div>
          <button type="button" class="jg-nose secundario">${NO_LO_SE}</button>`;
        const carta = zona.querySelector(".jg-carta"), botones = [...zona.querySelectorAll(".jg-cesta")];
        const soltar = (k) => {
          const bien = k === cesta;
          botones.forEach((b) => { b.disabled = true; });
          zona.querySelector(".jg-nose").hidden = true;
          carta.onpointerdown = null;
          botones[cesta].classList.add("ok");
          if (!bien && k !== null) botones[k].classList.add("mal");
          const extra = palabra.info || (palabra.tipo ? NOMBRE_TIPO_ADJ[palabra.tipo].toLowerCase() : "");
          responder(bien, `<p>${jp(palabra.jp)} ${botonOir(palabra.jp)} ${esc(palabra.es)}${extra ? ` · <span lang="ja">${esc(extra)}</span>` : ""} → ${esc(conHiragana(lasCestas[cesta][0]))}</p>`);
        };
        botones.forEach((b, k) => { b.onclick = () => soltar(k); });
        zona.querySelector(".jg-nose").onclick = () => soltar(null);
        // Arrastrar: la carta sigue al dedo y se mira qué cesta hay debajo
        let inicio = null;
        const debajo = (e) => botones.find((b) => { const r = b.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
        carta.onpointerdown = (e) => { inicio = [e.clientX, e.clientY]; carta.setPointerCapture(e.pointerId); };
        carta.onpointermove = (e) => {
          if (!inicio) return;
          carta.style.transform = `translate(${e.clientX - inicio[0]}px, ${e.clientY - inicio[1]}px) rotate(3deg)`;
          botones.forEach((b) => b.classList.toggle("sobre", b === debajo(e)));
        };
        carta.onpointerup = carta.onpointercancel = (e) => {
          if (!inicio) return;
          inicio = null;
          carta.style.transform = "";
          botones.forEach((b) => b.classList.remove("sobre"));
          const b = e.type === "pointerup" && debajo(e);
          if (b) soltar(botones.indexOf(b));
        };
      }
    });
  }

  // ================= 6. EL KONBINI =================
  const CLIENTES_POR_RONDA = 5;
  const yenes = (n) => n.toLocaleString("es-ES", { useGrouping: "always" }) + " 円";
  function konbini() {
    ronda({
      sec: "jgKonbini", titulo: "El konbini", abrir: konbini, nombre: "Cliente", repetir: false,
      crear: () => mezclar(CLIENTES_KONBINI).slice(0, CLIENTES_POR_RONDA).map((cliente, k) => ({
        cliente,
        // Los primeros piden una cosa; los últimos, tres. "n" = cuántas unidades
        pedido: mezclar(PRODUCTOS_KONBINI).slice(0, [1, 2, 2, 3, 3][k]).map((x) => ({ x, n: aleatorio(1, 5) }))
      })),
      dibujar: (zona, { cliente, pedido }, responder) => {
        const cuanto = ({ x, n }) => lecturasContador(contador(x.contador), n)[0];
        const frase = pedido.map((p) => `${p.x.jp}を ${cuanto(p)}`).join("と、 ") + " ください。";
        const enEspanol = pedido.map(({ x, n }) => `${n} × ${x.es}`).join(", ") + ", por favor.";
        const total = pedido.reduce((suma, { x, n }) => suma + x.precio * n, 0);
        // El estante: lo pedido y otros productos, hasta 8
        const estante = mezclar([...pedido.map((p) => p.x), ...mezclar(PRODUCTOS_KONBINI.filter((x) => !pedido.some((p) => p.x === x))).slice(0, 8 - pedido.length)]);
        const bolsa = new Map(); // producto → unidades
        zona.innerHTML = `<div class="jg-cliente"><span class="jg-cara" aria-hidden="true">${cliente}</span>
            <p class="jg-bocadillo" lang="ja">${esc(frase.replaceAll(" ", ""))} ${botonOir(frase.replaceAll(" ", ""))}</p></div>
          <h2>Prepara el pedido</h2><p class="aviso">Toca un producto para ponerlo en la bolsa y tócalo en la bolsa para quitarlo.</p>
          <div class="jg-estante">${estante.map((x, k) => `<button type="button" data-k="${k}"><span aria-hidden="true">${x.icono}</span><b lang="ja">${esc(x.jp)}</b><small>${yenes(x.precio)}</small></button>`).join("")}</div>
          <div class="jg-bolsa" aria-live="polite"></div>
          <div class="jg-caja"><div class="fila"><button type="button" class="jg-comp principal">Entregar</button><button type="button" class="jg-nose secundario">${NO_LO_SE}</button></div></div>`;
        conectarBotones(zona);
        const cajaBolsa = zona.querySelector(".jg-bolsa");
        function verBolsa(cerrada) {
          cajaBolsa.innerHTML = `<span aria-hidden="true">🛍️</span>${bolsa.size ? [...bolsa].map(([x, n]) =>
            `<button type="button" data-jp="${x.jp}" ${cerrada ? "disabled" : ""} aria-label="Quitar ${esc(x.es)}">${x.icono} × ${n}</button>`).join("") : `<span class="aviso">La bolsa está vacía.</span>`}`;
          cajaBolsa.querySelectorAll("button").forEach((b) => {
            b.onclick = () => {
              const x = estante.find((y) => y.jp === b.dataset.jp), n = bolsa.get(x) - 1;
              if (n) bolsa.set(x, n); else bolsa.delete(x);
              verBolsa();
            };
          });
        }
        verBolsa();
        zona.querySelectorAll(".jg-estante button").forEach((b) => {
          b.onclick = () => { const x = estante[b.dataset.k]; bolsa.set(x, (bolsa.get(x) || 0) + 1); verBolsa(); };
        });
        // Segunda parte: cobrar. Se ve el total en cifras y hay que escribir cómo se dice (えんです。 ya sale puesto)
        function cobrar(pedidoBien) {
          zona.querySelectorAll(".jg-estante button").forEach((b) => { b.disabled = true; });
          bolsa.clear();
          pedido.forEach(({ x, n }) => bolsa.set(x, n)); // si estaba mal, se enseña la bolsa correcta
          verBolsa(true);
          const caja = zona.querySelector(".jg-caja");
          caja.innerHTML = `<p class="${pedidoBien ? "texto-ok" : "texto-mal"}">${pedidoBien ? "¡Pedido perfecto!" : "No era eso. Quería esto: " + esc(enEspanol)}</p>
            <h2>Total: ${yenes(total)}. ¿Cómo se lo dices?</h2><div class="jg-cobro"></div>`;
          const FINAL = "えんです。", frasePrecio = numeroEnKana(total) + FINAL, raros = trozosRaros(total);
          const cobro = zona.querySelector(".jg-cobro");
          pedirKana(cobro, (dada) => {
            // Si aun así escribes también えん, se da por bueno
            const cobroBien = dada !== null && igual(dada, lecturasCifra(total).flatMap((l) => [l, l + "えん"]));
            responder(pedidoBien && cobroBien, `<p>${pedidoBien ? "✅" : "❌"} Pedido · ${cobroBien ? "✅" : "❌"} Cobro</p>
              <p class="jg-solucion">${jp(frasePrecio)} ${botonOir(frasePrecio)}</p>
              ${raros.length ? `<p class="rs-nota">Ojo, cambia de sonido: ${raros.join(" · ")}</p>` : ""}<div class="jg-frase"></div>`);
            fraseConFichas($("#fb .jg-frase"), frase, enEspanol, pedido.map(cuanto));
            return cobroBien;
          }, FINAL);
          caja.scrollIntoView({ block: "nearest" }); // en el móvil, para que se vea la casilla
        }
        zona.querySelector(".jg-comp").onclick = () => {
          if (bolsa.size) cobrar(bolsa.size === pedido.length && pedido.every(({ x, n }) => bolsa.get(x) === n));
        };
        zona.querySelector(".jg-nose").onclick = () => cobrar(false);
      }
    });
  }

  // ================= 7. DETECTIVE =================
  const PELOS = { negro: ["くろ", "#2b2b33"], blanco: ["しろ", "#f1f1f4"], rojo: ["あか", "#d2452f"] };
  // El rojo tira a naranja para que con daltonismo se distinga del azul
  const GORROS = { rojo: ["あか", "#d2452f"], azul: ["あお", "#3b6fd4"] };
  // Un sospechoso al azar. Todo lo que se puede ver en el dibujo sale también en las pistas
  const sospechosoAlAzar = () => ({ pelo: alAzar(Object.keys(PELOS)), ojos: alAzar(["azules", "marrones"]), alto: alAzar([true, false]),
    gorro: alAzar(["", "", "rojo", "azul"]), gafas: alAzar([true, false]), mascota: alAzar(["", "🐕", "🐈"]) });
  function dibujoSospechoso(s) {
    const y = s.alto ? 34 : 62; // altura de la cabeza: los altos llegan a la raya de arriba
    const ojos = s.ojos === "azules" ? "#2f86e0" : "#7a4520";
    return `<svg viewBox="0 0 100 130" aria-hidden="true">
      <path d="M0 20H100M0 48H100M0 76H100M0 104H100" stroke="#dfe3ef" stroke-width="1.5"/>
      <path d="M22 130V${y + 38}q0-14 28-14t28 14V130z" fill="#8d99c4"/>
      <path d="M25 ${y}a25 25 0 0 1 50 0v17q0 5-5 5H30q-5 0-5-5z" fill="${PELOS[s.pelo][1]}" stroke="#8a8a96"/>
      <circle cx="50" cy="${y + 5}" r="20" fill="#f6d3b3"/>
      <g fill="#fff"><circle cx="42" cy="${y + 3}" r="6.5"/><circle cx="58" cy="${y + 3}" r="6.5"/></g>
      <g fill="${ojos}"><circle cx="42" cy="${y + 3}" r="4.8"/><circle cx="58" cy="${y + 3}" r="4.8"/></g>
      ${s.gafas ? `<g fill="none" stroke="#1f2a5a" stroke-width="2.4"><circle cx="41" cy="${y + 3}" r="8.4"/><circle cx="59" cy="${y + 3}" r="8.4"/></g>` : ""}
      <path d="M44 ${y + 16}q6 4 12 0" fill="none" stroke="#a0563c" stroke-width="2" stroke-linecap="round"/>
      ${s.gorro ? `<path d="M27 ${y - 9}q0-22 23-22t23 22z" fill="${GORROS[s.gorro][1]}"/><rect x="20" y="${y - 11}" width="60" height="6" rx="3" fill="${GORROS[s.gorro][1]}"/>` : ""}
      ${s.mascota ? `<text x="80" y="126" font-size="30" text-anchor="middle">${s.mascota}</text>` : ""}</svg>`;
  }
  // Todas las pistas verdaderas sobre alguien: [japonés, español, función que dice si vale para un sospechoso]
  function pistasDe(s) {
    const P = "その ひと は ", ojosAzules = s.ojos === "azules", lista = [];
    const pista = (texto, es, vale) => lista.push([P + texto, es, vale]);
    Object.entries(PELOS).forEach(([color, [raiz]]) => {
      if (s.pelo === color) pista(`かみが ${raiz}いです。`, `Tiene el pelo ${color}.`, (x) => x.pelo === color);
      else pista(`かみが ${raiz}くないです。`, `No tiene el pelo ${color}.`, (x) => x.pelo !== color);
    });
    pista(ojosAzules ? "めが あおいです。" : "めが ちゃいろです。", `Tiene los ojos ${s.ojos}.`, (x) => x.ojos === s.ojos);
    pista(s.alto ? "せが たかいです。" : "せが たかくないです。", s.alto ? "Es una persona alta." : "No es una persona alta.", (x) => x.alto === s.alto);
    pista(s.gafas ? "めがねが あります。" : "めがねが ありません。", s.gafas ? "Tiene gafas." : "No tiene gafas.", (x) => x.gafas === s.gafas);
    pista(s.gorro ? "ぼうしが あります。" : "ぼうしが ありません。", s.gorro ? "Tiene gorro." : "No tiene gorro.", (x) => !!x.gorro === !!s.gorro);
    if (s.gorro) pista(`ぼうしが ${GORROS[s.gorro][0]}いです。`, `Tiene el gorro ${s.gorro}.`, (x) => x.gorro === s.gorro);
    [["🐕", "いぬ", "perro"], ["🐈", "ねこ", "gato"]].forEach(([m, nombre, es]) => {
      if (s.mascota === m) pista(`${nombre}が います。`, `Tiene un ${es}.`, (x) => x.mascota === m);
      else pista(`${nombre}が いません。`, `No tiene ${es}.`, (x) => x.mascota !== m);
    });
    return lista;
  }
  function casoNuevo() {
    const gente = [];
    while (gente.length < SOSPECHOSOS.length) {
      const s = sospechosoAlAzar();
      if (!gente.some((x) => JSON.stringify(x) === JSON.stringify(s))) gente.push(s); // no hay dos iguales
    }
    const culpable = aleatorio(0, gente.length - 1), pistas = [];
    let quedan = gente, posibles = mezclar(pistasDe(gente[culpable]));
    // Se añaden pistas hasta que solo quede uno. Las primeras descartan a pocos, para que haya que leer varias
    while (quedan.length > 1) {
      const utiles = posibles.map((p) => [p, quedan.filter(p[2]).length]).filter(([, n]) => n < quedan.length).sort((a, b) => b[1] - a[1]);
      const [elegida] = pistas.length < 3 ? utiles[Math.floor(utiles.length / 3)] : utiles.at(-1);
      pistas.push(elegida);
      quedan = quedan.filter(elegida[2]);
      posibles = posibles.filter((p) => p !== elegida);
    }
    return { gente, culpable, pistas, nombres: mezclar(SOSPECHOSOS) };
  }
  function detective() {
    ronda({
      sec: "jgDetective", titulo: "Detective", abrir: detective, nombre: "Caso", repetir: false,
      crear: () => [casoNuevo(), casoNuevo(), casoNuevo()],
      dibujar: (zona, { gente, culpable, pistas, nombres }, responder) => {
        zona.innerHTML = `<h2 lang="ja">だれがケーキをたべましたか。🍰</h2>
          <p class="aviso">Alguien se ha comido la tarta. Lee las pistas y toca a quien quieras descartar. Cuando solo quede una persona, acúsala.</p>
          <ol class="jg-pistas"></ol>
          <div class="jg-gente">${gente.map((s, k) => `<button type="button" data-k="${k}" aria-pressed="false">${dibujoSospechoso(s)}<span lang="ja">${nombres[k]}</span></button>`).join("")}</div>
          <div class="fila jg-botones"><button type="button" class="jg-otra">Otra pista</button><button type="button" class="jg-comp principal" disabled>Acusar</button>
            <button type="button" class="jg-nose secundario">${NO_LO_SE}</button></div>`;
        const listaPistas = zona.querySelector(".jg-pistas"), otra = zona.querySelector(".jg-otra"), acusar = zona.querySelector(".jg-comp");
        const botones = [...zona.querySelectorAll(".jg-gente button")];
        let vistas = 0;
        const darPista = () => {
          const texto = pistas[vistas++][0].replaceAll(" ", ""), li = document.createElement("li");
          li.innerHTML = `<span lang="ja">${esc(texto)}</span> ${botonOir(texto)}`;
          listaPistas.append(li);
          conectarBotones(li);
          otra.disabled = vistas >= pistas.length;
          otra.textContent = otra.disabled ? "No hay más pistas" : `Otra pista (${vistas} de ${pistas.length})`;
        };
        darPista();
        otra.onclick = darPista;
        const libres = () => botones.filter((b) => !b.classList.contains("descartado"));
        botones.forEach((b) => {
          b.onclick = () => {
            b.setAttribute("aria-pressed", b.classList.toggle("descartado"));
            const quedan = libres();
            acusar.disabled = quedan.length !== 1;
            acusar.textContent = quedan.length === 1 ? `Acusar a ${nombres[quedan[0].dataset.k]}` : "Acusar";
          };
        });
        const terminar = (k) => {
          const bien = k === culpable;
          botones.forEach((b) => { b.disabled = true; b.classList.remove("descartado"); });
          botones[culpable].classList.add("ok");
          if (!bien && k !== null) botones[k].classList.add("mal");
          zona.querySelector(".jg-botones").hidden = true;
          // Las pistas (también las que no has pedido), con sus palabras y su traducción
          listaPistas.innerHTML = pistas.map(() => "<li></li>").join("");
          pistas.forEach(([texto, es], n) => fraseConFichas(listaPistas.children[n], texto, es));
          const final = `${nombres[culpable]}さんがケーキをたべました。`;
          responder(bien, `<p class="jg-solucion">${jp(final)} ${botonOir(final)}</p><p>${bien ? `Resuelto con ${vistas} de ${pistas.length} pistas.` : `Fue ${jp(nombres[culpable])}. Repasa las pistas de arriba.`}</p>`);
        };
        acusar.onclick = () => terminar(Number(libres()[0].dataset.k));
        zona.querySelector(".jg-nose").onclick = () => terminar(null);
      }
    });
  }

  // ================= 8. LA CARRERA DEL えと =================
  const META = 10; // pasos hasta la meta
  // Lecturas equivocadas de un número con contador: las que saldrían "a lo fácil" (よんじ) y las de otros números
  function malasLecturas(c, n) {
    const validas = [...lecturasContador(c, n), ...c.lecturas[n - 1].split("/")];
    const faciles = { 1: ["いち"], 3: ["さん"], 4: ["よん", "し"], 7: ["ji", "gatsu"].includes(c.id) ? ["なな"] : [], 9: ["ji", "gatsu"].includes(c.id) ? ["きゅう"] : [], 10: ["じゅう"] }[n] || [];
    const otras = [n - 1, n + 1, n - 2, n + 2, n - 3, n + 3].filter((x) => x >= 1 && x <= 10).map((x) => c.lecturas[x - 1].split("/")[0]);
    return distractores([...faciles.map((l) => l + c.kana), ...mezclar(otras)], validas, 6)
      .sort((a, b) => otras.includes(a) - otras.includes(b)).slice(0, 3); // primero las "fáciles"
  }
  function preguntaDeLectura() {
    const c = alAzar(CONTADORES), n = aleatorio(1, 10);
    return { pregunta: `¿Cómo se lee ${n}${c.kanji}? (${c.para})`, correcta: c.lecturas[n - 1].split("/")[0], incorrectas: malasLecturas(c, n) };
  }
  // Preguntas de todo: nombres, verbos, adjetivos, kanji y números
  function preguntasCarrera() {
    const temas = [...["nombres", "verbos", "adjetivos"].map(preguntasDeGrupo), preguntasKanji()]
      .map((lista) => mezclar(lista.filter((p) => p.incorrectas.length === 3))).filter((lista) => lista.length);
    let turno = 0;
    return () => { // cada vez que se llama da una pregunta nueva, cambiando de tema
      const lista = temas[turno++ % (temas.length + 1)];
      return (lista && lista.pop()) || preguntaDeLectura();
    };
  }
  function carrera() {
    const elegido = ANIMALES_ETO.findIndex((a) => a[1] === config.juegos.eto);
    app.innerHTML = `<h2>La carrera del <span lang="ja">えと</span></h2>
      <p>Elige tu animal. Avanza un paso con cada acierto; los otros once corren solos. Gana quien antes dé ${META} pasos.</p>
      <div class="jg-animales">${ANIMALES_ETO.map(([icono, nombre, es], k) =>
        `<button type="button" data-k="${k}" class="${k === elegido ? "sel" : ""}"><span aria-hidden="true">${icono}</span><b lang="ja">${nombre}</b><small>${es}</small></button>`).join("")}</div>
      <label class="ajuste"><span>¿No sabes cuál es el tuyo? Escribe tu año de nacimiento</span><input type="number" id="jg-anio" min="1900" max="2100" placeholder="1990"></label>
      <p class="aviso" id="jg-tuyo">Si naciste en enero o febrero, puede ser el animal anterior: el año nuevo chino cae entre el 21 de enero y el 20 de febrero.</p>`;
    const correr = (k) => { config.juegos.eto = ANIMALES_ETO[k][1]; guardarConfig(); partidaCarrera(k); };
    app.querySelectorAll(".jg-animales button").forEach((b) => { b.onclick = () => correr(Number(b.dataset.k)); });
    $("#jg-anio").oninput = (e) => {
      const anio = Number(e.target.value);
      if (anio < 1900 || anio > 2100) return;
      const suyo = (anio - 4) % 12; // el año 4 fue del ratón, el primero de los doce
      app.querySelectorAll(".jg-animales button").forEach((b, k) => b.classList.toggle("sel", k === suyo));
    };
  }
  function partidaCarrera(mio) {
    const otraPregunta = preguntasCarrera();
    // Cada rival tiene su velocidad: la probabilidad de avanzar un paso en cada pregunta
    const corredores = ANIMALES_ETO.map((a, k) => ({ a, k, pasos: 0, velocidad: 0.35 + Math.random() * 0.35 }));
    let preguntas = 0, aciertos = 0;
    app.innerHTML = `<h2>La carrera del <span lang="ja">えと</span></h2>
      <div class="jg-pista">${corredores.map(({ a, k }) => `<div class="jg-calle ${k === mio ? "mia" : ""}"><span class="jg-corredor" title="${a[2]}">${a[0]}</span></div>`).join("")}</div>
      <div id="jg-zona"></div><div id="fb" class="fb" aria-live="polite"></div>
      <div class="fila"><button id="sig" class="principal" hidden>Siguiente</button></div>`;
    const fichas = [...app.querySelectorAll(".jg-corredor")];
    // Los emojis de animales miran a la izquierda: el CSS les da la vuelta para que corran hacia la meta
    const colocar = () => corredores.forEach(({ pasos, k }) => { fichas[k].style.left = `calc(${pasos / META} * (100% - 2em))`; });
    function resultado() {
      const yo = corredores[mio];
      // Puesto: cuántos van por delante. Si llegáis a la vez, ganas tú
      const puesto = corredores.filter((c) => c.pasos > yo.pasos).length + 1;
      const podio = [...corredores].sort((a, b) => b.pasos - a.pasos || (b.k === mio) - (a.k === mio)).slice(0, 3);
      $("#jg-zona").innerHTML = `<p class="grande">${puesto === 1 ? "🏆 ¡Has ganado!" : `Has quedado en el puesto ${puesto}`}</p>
        <p>${podio.map(({ a }, n) => `${["🥇", "🥈", "🥉"][n]} ${a[0]} ${jp(a[1])}`).join(" &nbsp; ")}</p><p class="aviso">${aciertos} aciertos en ${preguntas} preguntas.</p>
        <div class="fila"><button id="rep" class="principal">Otra carrera</button><button id="jg-cambiar">Cambiar de animal</button></div>`;
      $("#fb").innerHTML = "";
      $("#sig").hidden = true;
      $("#rep").onclick = () => partidaCarrera(mio);
      $("#jg-cambiar").onclick = carrera;
    }
    function preguntar() {
      const p = otraPregunta();
      $("#fb").innerHTML = "";
      $("#sig").hidden = true;
      $("#jg-zona").innerHTML = `<h2>${esc(p.pregunta)}</h2><div class="jg-caja"></div>`;
      pedirOpcion($(".jg-caja"), [p.correcta, ...p.incorrectas], p.correcta, (bien) => {
        registrarActividad("jgCarrera", bien);
        preguntas++;
        if (bien) aciertos++;
        corredores.forEach((c) => { if (c.k === mio ? bien : Math.random() < c.velocidad) c.pasos++; });
        colocar();
        const fin = corredores.some((c) => c.pasos >= META);
        $("#fb").innerHTML = `<p class="${bien ? "texto-ok" : "texto-mal"}">${bien ? "¡Correcto! Avanzas un paso." : `Incorrecto: era ${jp(p.correcta)}.`}</p>`;
        $("#sig").hidden = false;
        $("#sig").textContent = fin ? "Ver el resultado" : "Siguiente";
        $("#sig").onclick = fin ? resultado : preguntar;
        $("#sig").focus({ preventScroll: true });
      });
    }
    colocar();
    preguntar();
  }

  return { cifras, lecturas, contar, reloj, cestas, konbini, detective, carrera };
})();
