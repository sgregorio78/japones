/* FICHA DE KANJI: una ventana con todo lo de un kanji (significado, lecturas, ejemplos y el orden de los trazos).
   Se puede abrir desde cualquier sitio de la app:

     FichaKanji.abrir("日");                 // abre la ficha de 日
     FichaKanji.enlazar(elemento);          // convierte los kanji de un trozo de página en enlaces a su ficha
     FichaKanji.trazos("日");                // ventana con solo el orden de los trazos (desde los ejercicios)
     FichaKanji.animar(contenedor, "日");    // la animación dentro de un trozo de página (sin ventana)

   El orden de los trazos sale de orden-trazos.js (datos de KanjiVG, licencia CC BY-SA 3.0), que solo se
   descarga la primera vez que hace falta. Para añadir kanji a ese archivo: herramientas/generar-orden-trazos.js.
   Usa cosas de app.js (esc, datos, hablar) y de kanjis.js (KANJIS, FRASES_KANJI). */

const FichaKanji = (() => {
  // ---------- Carga del orden de los trazos (solo la primera vez) ----------
  let carga = null; // promesa compartida, para no descargar el archivo dos veces
  function cargarTrazos() {
    if (!carga) {
      carga = new Promise((ok, error) => {
        const s = document.createElement("script");
        s.src = "datos/trazos/orden-trazos.js";
        s.onload = () => ok(window.ORDEN_TRAZOS || {});
        s.onerror = () => { carga = null; error(new Error("No se pudo cargar orden-trazos.js")); };
        document.head.appendChild(s);
      });
    }
    return carga;
  }

  const ES_KANJI = /[\u4e00-\u9fff]/; // rango Unicode de los kanji
  const SVG = "http://www.w3.org/2000/svg";

  // ---------- Animación del orden de los trazos ----------
  // Dibuja el kanji en gris claro y encima va pintando cada trazo, en orden, con su número.
  // Truco: un trazo se "dibuja solo" con stroke-dasharray / stroke-dashoffset. La línea es una raya
  // discontinua con una raya tan larga como el trazo; al mover el desplazamiento de "todo oculto" a 0,
  // parece que un pincel la va trazando.
  async function animar(contenedor, k) {
    contenedor.innerHTML = `<div class="fk-trazos"><p class="aviso">Cargando el orden de los trazos…</p></div>`;
    let datos;
    try { datos = (await cargarTrazos())[k]; } catch (e) {
      contenedor.innerHTML = `<p class="aviso">No se pudo cargar el orden de los trazos. Comprueba la conexión.</p>`;
      return;
    }
    if (!datos) { contenedor.innerHTML = `<p class="aviso">No hay orden de trazos para ${esc(k)}.</p>`; return; }

    contenedor.innerHTML = `<div class="fk-trazos">
        <svg viewBox="0 0 109 109" class="fk-svg" role="img" aria-label="Orden de los trazos de ${esc(k)}">
          <path d="M54.5 0V109M0 54.5H109" class="fk-guia"/>
        </svg>
        <p class="fk-contador prog" aria-live="polite"></p>
        <div class="fila fk-botones">
          <button type="button" data-accion="repetir">▶ Ver otra vez</button>
          <button type="button" data-accion="paso">Trazo a trazo</button>
        </div>
      </div>`;
    const svg = contenedor.querySelector("svg");
    const contador = contenedor.querySelector(".fk-contador");
    const total = datos.t.length;

    // Una capa gris con el kanji entero (de guía) y otra con los trazos que se van pintando
    const crear = (tipo, atributos) => {
      const el = document.createElementNS(SVG, tipo);
      for (const a in atributos) el.setAttribute(a, atributos[a]);
      return svg.appendChild(el);
    };
    datos.t.forEach((d) => crear("path", { d, class: "fk-fondo" }));
    const trazos = datos.t.map((d) => crear("path", { d, class: "fk-trazo" }));
    const numeros = datos.n.map(([x, y], i) => {
      const t = crear("text", { x, y, class: "fk-numero" });
      t.textContent = i + 1;
      return t;
    });
    trazos.forEach((p) => { const largo = p.getTotalLength(); p.style.strokeDasharray = largo; p.dataset.largo = largo; });

    let vez = 0;      // cada animación nueva sube este número; así una animación vieja sabe que debe pararse
    let hechos = 0;   // trazos ya pintados

    // Deja ver solo los "n" primeros trazos (sin animar)
    function mostrarHasta(n) {
      trazos.forEach((p, i) => {
        p.getAnimations().forEach((a) => a.cancel());
        p.style.strokeDashoffset = i < n ? 0 : p.dataset.largo;
        p.classList.toggle("ultimo", i === n - 1);
      });
      numeros.forEach((t, i) => t.classList.toggle("visible", i < n));
      hechos = n;
      contador.textContent = `Trazo ${n} de ${total}`;
    }
    // Pinta el trazo número i con animación. Tarda según lo largo que sea.
    function pintar(i) {
      const p = trazos[i], largo = +p.dataset.largo;
      trazos.forEach((q) => q.classList.remove("ultimo"));
      p.classList.add("ultimo");
      numeros[i].classList.add("visible");
      hechos = i + 1;
      contador.textContent = `Trazo ${hechos} de ${total}`;
      // Web Animations API: animate() devuelve una animación; .finished avisa cuando acaba
      const anim = p.animate([{ strokeDashoffset: largo }, { strokeDashoffset: 0 }],
        { duration: 250 + largo * 9, easing: "ease-in-out", fill: "forwards" });
      return anim.finished.then(() => { p.style.strokeDashoffset = 0; }).catch(() => {});
    }
    // Todos los trazos seguidos, con una pausa corta entre uno y otro
    async function reproducir() {
      const miVez = ++vez;
      mostrarHasta(0);
      for (let i = 0; i < total; i++) {
        await pintar(i);
        await new Promise((ok) => setTimeout(ok, 250));
        if (miVez !== vez || !svg.isConnected) return; // se ha pulsado otro botón o se ha cerrado
      }
    }

    contenedor.querySelector(".fk-botones").onclick = (e) => {
      const accion = e.target.dataset.accion;
      if (accion === "repetir") reproducir();
      if (accion === "paso") {
        vez++; // para la animación automática si estaba en marcha
        if (hechos >= total) mostrarHasta(0); // si ya estaba completo, empieza de nuevo
        mostrarHasta(hechos);                 // deja quietos los ya pintados
        pintar(hechos);
      }
    };
    reproducir();
  }

  // ---------- Ejemplos ----------
  // Frase de kanjis.js en HTML, con furigana (<ruby>) y el kanji "k" de la ficha resaltado.
  // Ojo: los [ ] de la frase marcan el kanji que se pregunta en "Kanji en frases", que puede ser otro distinto.
  // Por eso aquí los [ ] solo sirven para poner la lectura, y se resalta "k" en todos los sitios donde salga.
  function fraseHtml(f, k) {
    return esc(f.f)
      .replace(/([\u4e00-\u9fff\u3007々]+)\{([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>")
      .replace(/\[([^\]]+)\]/, `<ruby>$1<rt>${esc(f.l)}</rt></ruby>`)
      .replaceAll(k, `<mark class="objetivo">${k}</mark>`);
  }
  // Palabras de las tarjetas (ejemplos.js) que llevan este kanji: { kanji, kana, es }
  function palabrasCon(k) {
    if (typeof datos === "undefined" || !datos.tarjetas) return [];
    const vistas = new Set();
    return datos.tarjetas
      .filter((t) => t.kanji && t.kanji.includes(k))
      .map((t) => ({ kanji: t.kanji, kana: t.anverso, es: String(t.reverso).split("\n")[0] }))
      .filter((p) => !vistas.has(p.kanji) && vistas.add(p.kanji))
      .slice(0, 8);
  }
  // Frases de kanjis.js: primero las que preguntan por este kanji y después las que solo lo llevan
  function frasesCon(k) {
    const propias = FRASES_KANJI.filter((f) => f.k === k);
    const otras = FRASES_KANJI.filter((f) => f.k !== k && f.f.includes(k));
    return [...propias, ...otras].slice(0, 4);
  }

  // ---------- La ventana (un <dialog>, que el navegador pone encima de todo) ----------
  let ventana = null;
  function crearVentana() {
    ventana = document.createElement("dialog");
    ventana.className = "fk-ventana";
    ventana.setAttribute("aria-label", "Ficha de kanji");
    document.body.appendChild(ventana);
    // Tocar fuera de la ficha (en el fondo oscuro) la cierra. La tecla Esc la cierra sola.
    ventana.addEventListener("click", (e) => { if (e.target === ventana) ventana.close(); });
  }

  // Ventana pequeña con solo la animación del orden de los trazos. Se usa en todas partes menos en la ficha,
  // que tiene su propio botón y enseña la animación dentro de ella.
  function trazos(k) {
    if (!ventana) crearVentana();
    ventana.innerHTML = `
      <div class="fk-contenido">
        <button type="button" class="fk-cerrar" aria-label="Cerrar">✕</button>
        <h3 class="fk-titulo-trazos">Orden de los trazos de <span lang="ja">${esc(k)}</span></h3>
        <div class="fk-zona-trazos"></div>
        <p class="esc-credito">Orden de los trazos: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> (CC BY-SA 3.0)</p>
      </div>`;
    ventana.querySelector(".fk-cerrar").onclick = () => ventana.close();
    if (!ventana.open) ventana.showModal();
    animar(ventana.querySelector(".fk-zona-trazos"), k);
  }

  function abrir(k) {
    if (!ventana) crearVentana();
    const pos = KANJIS.findIndex((x) => x.k === k);
    const x = KANJIS[pos];
    const palabras = palabrasCon(k);
    const frases = frasesCon(k);
    const conVoz = typeof hablar === "function";
    ventana.innerHTML = `
      <div class="fk-contenido">
        <button type="button" class="fk-cerrar" aria-label="Cerrar">✕</button>
        <div class="fk-cabecera">
          <div class="fk-kanji" lang="ja">${esc(k)}</div>
          <div>
            ${x ? `<p class="fk-significado">${esc(x.es)}</p>
              <p class="prog">Nº ${pos + 1} de tu lista de kanji</p>` : `<p class="prog">No está en tu lista de kanji (kanjis.js).</p>`}
          </div>
        </div>
        ${x ? `<table class="fk-lecturas" lang="ja">
          <tr><th lang="es">On</th><td>${esc(x.on.join("、") || "—")}</td></tr>
          <tr><th lang="es">Kun</th><td>${esc(x.kun.join("、") || "—")}</td></tr>
        </table>` : ""}
        <div class="fila"><button type="button" class="fk-ver-trazos">✍️ Orden de los trazos</button></div>
        <div class="fk-zona-trazos"></div>
        ${palabras.length ? `<h3>Palabras</h3><ul class="fk-palabras">${palabras.map((p) => `<li>
            <span lang="ja" class="fk-enlazable">${esc(p.kanji)}</span> <span lang="ja" class="prog">${esc(p.kana)}</span>
            · ${esc(p.es)} ${conVoz ? `<button type="button" class="fk-voz" data-texto="${esc(p.kana)}" aria-label="Escuchar">🔊</button>` : ""}</li>`).join("")}</ul>` : ""}
        ${frases.length ? `<h3>Frases</h3>
          <div class="fila"><button type="button" class="fk-ver-es" aria-pressed="false">Mostrar traducciones</button></div>
          <ul class="fk-frases">${frases.map((f) =>
            `<li><span lang="ja" class="fk-enlazable">${fraseHtml(f, k)}</span>${f.es ? `<small class="fk-es" hidden>${esc(f.es)}</small>` : ""}</li>`).join("")}</ul>` : ""}
        ${!palabras.length && !frases.length ? `<p class="aviso">Aún no hay ejemplos con este kanji.</p>` : ""}
        <p class="esc-credito">Orden de los trazos: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> (CC BY-SA 3.0)</p>
      </div>`;
    // Los kanji de los ejemplos también abren su ficha (así se puede saltar de un kanji a otro)
    ventana.querySelectorAll(".fk-enlazable").forEach((el) => enlazar(el, k));
    ventana.querySelector(".fk-cerrar").onclick = () => ventana.close();
    ventana.querySelector(".fk-ver-trazos").onclick = (e) => {
      e.target.hidden = true;
      animar(ventana.querySelector(".fk-zona-trazos"), k);
    };
    // Las traducciones de las frases empiezan ocultas (para intentar entenderlas antes); el botón las enseña o las oculta
    const verEs = ventana.querySelector(".fk-ver-es");
    if (verEs) verEs.onclick = () => {
      const mostrar = verEs.getAttribute("aria-pressed") !== "true";
      verEs.setAttribute("aria-pressed", mostrar);
      verEs.textContent = mostrar ? "Ocultar traducciones" : "Mostrar traducciones";
      ventana.querySelectorAll(".fk-es").forEach((t) => { t.hidden = !mostrar; });
    };
    ventana.querySelectorAll(".fk-voz").forEach((b) => { b.onclick = () => hablar(b.dataset.texto); });
    if (!ventana.open) ventana.showModal();
    ventana.scrollTop = 0;
  }

  // ---------- Enlaces a la ficha ----------
  // Recorre el texto de "elemento" y envuelve cada kanji en un <span class="kanji-enlace"> que abre su ficha.
  // Se trabaja sobre los nodos de texto (no sobre el HTML), así no se estropean etiquetas ni atributos.
  // "excepto" = un kanji que no se enlaza (p. ej. el de la propia ficha que ya está abierta).
  function enlazar(elemento, excepto = "") {
    const recorrido = document.createTreeWalker(elemento, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => ES_KANJI.test(n.nodeValue) && !n.parentElement.closest("rt, .kanji-enlace, button, a, input, textarea, select")
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    const nodos = [];
    while (recorrido.nextNode()) nodos.push(recorrido.currentNode); // primero se apuntan y luego se cambian
    nodos.forEach((nodo) => {
      const trozos = document.createDocumentFragment();
      for (const c of nodo.nodeValue) {
        if (ES_KANJI.test(c) && c !== excepto) {
          const s = document.createElement("span");
          s.className = "kanji-enlace";
          s.textContent = c;
          s.tabIndex = 0;                     // se puede llegar con el tabulador
          s.setAttribute("role", "button");
          s.title = "Ver la ficha de " + c;
          trozos.appendChild(s);
        } else {
          trozos.appendChild(document.createTextNode(c));
        }
      }
      nodo.replaceWith(trozos);
    });
    // Un solo "escuchador" para todo el elemento (delegación): mira si se ha tocado un kanji
    if (!elemento.dataset.fichaKanji) {
      elemento.dataset.fichaKanji = "1";
      const alTocar = (e) => {
        const s = e.target.closest(".kanji-enlace");
        if (!s) return;
        e.preventDefault();  // dentro de un <summary> no abre ni cierra el bloque
        e.stopPropagation();
        abrir(s.textContent);
      };
      elemento.addEventListener("click", alTocar);
      elemento.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") alTocar(e); });
    }
  }

  return { abrir, trazos, enlazar, animar };
})();
