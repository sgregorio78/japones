// RESÚMENES: la segunda pestaña de Teoría. Cada sección es una cuadrícula de botones y cada botón abre una ficha.
// El contenido está en datos/resumenes.js; aquí solo se dibuja.
//
// Para añadir una sección nueva, se añade un bloque a RESUMENES con:
//   id, nombre   el identificador y el texto de su botón
//   ayuda        una frase que explica qué hay
//   grupos()     lo que sale en la cuadrícula: [{ titulo, fichas: [{ clave, icono, grande, pie }] }]
//   ficha(clave) el HTML de una ficha
// Usa cosas de app.js (app, $, esc, config, guardarConfig, hablar) y FichaKanji.

const Resumenes = (() => {
  // ---------- Piezas que se repiten ----------
  // "しちにん/ななにん" → "しちにん" (para la voz y para compararla con la regular)
  const primera = (lectura) => lectura.split("/")[0];
  const enPantalla = (lectura) => esc(lectura.split("/").join(" / "));
  const botonVoz = (texto) => `<button type="button" class="fk-voz" data-texto="${esc(texto)}" aria-label="Escuchar ${esc(texto)}">🔊</button>`;

  // Una fila de tabla: dos columnas, la lectura y el altavoz. "irregular" pinta la lectura en naranja.
  // "primero" y "segundo" ya son HTML.
  const fila = (primero, segundo, lectura, irregular) => `<tr><th scope="row">${primero}</th><td>${segundo}</td>
      <td lang="ja" class="${irregular ? "rs-ojo" : ""}">${enPantalla(lectura)}</td><td>${botonVoz(primera(lectura))}</td></tr>`;
  // Igual, pero con el significado debajo de la lectura en vez de al lado: así cabe en el móvil
  const filaConPie = (primero, pie, lectura, irregular) => `<tr><th scope="row" lang="ja">${primero}</th>
      <td><span lang="ja" class="rs-lectura ${irregular ? "rs-ojo" : ""}">${enPantalla(lectura)}</span><br>${pie}</td><td>${botonVoz(primera(lectura))}</td></tr>`;
  const tabla = (filas) => `<table class="rs-tabla"><tbody>${filas.join("")}</tbody></table>`;
  const LEYENDA = `<p class="prog"><span class="rs-ojo">En naranja</span>, las que cambian y hay que aprender.</p>`;

  // ---------- Contadores ----------
  // ¿Es especial la lectura? Lo es si no coincide con "número normal + contador" (さん + ほん ≠ さんぼん)
  const esIrregular = (cont, n, lectura) => primera(lectura) !== numeroEnKana(n) + cont.kana;
  // Cómo se escribe: 三 + 本. El 10 del contador genérico es la excepción: 十 (とお), sin つ
  const escrito = (cont, n) => numeroEnKanji(n) + (cont.id === "tsu" && n === 10 ? "" : cont.kanji);

  function fichaContador(id) {
    const c = CONTADORES.find((x) => x.id === id);
    const filas = c.lecturas.map((l, i) => fila(i + 1, `<span lang="ja">${escrito(c, i + 1)}</span>`, l, esIrregular(c, i + 1, l)));
    const mas = (c.mas || []).map(([n, kanji, l]) => fila(n.toLocaleString("es-ES"), `<span lang="ja">${kanji}</span>`, l, esIrregular(c, n, l)));
    return `<div class="fk-cabecera">
        <div class="fk-kanji rs-grande" lang="ja">${c.kanji}</div>
        <div><p class="fk-significado"><span lang="ja">〜${c.kana}</span> ${c.icono}</p><p class="rs-para">Para ${esc(c.para)}.</p></div>
      </div>
      <p>¿Cuántos? <b lang="ja">${c.pregunta}</b> ${botonVoz(c.pregunta)}</p>
      ${tabla(filas)}
      ${mas.length ? `<h3>Y además</h3>${tabla(mas)}` : ""}
      ${LEYENDA}
      ${c.nota ? `<p class="rs-nota">${esc(c.nota)}</p>` : ""}
      ${c.ejemplos ? `<h3>Ejemplos</h3><ul class="fk-palabras">${c.ejemplos.map(([jp, es]) =>
        `<li><span lang="ja" class="rs-kanji">${esc(jp)}</span> ${botonVoz(sinLecturas(jp))}<br><span class="prog">${esc(es)}</span></li>`).join("")}</ul>` : ""}`;
  }
  // "五人(ごにん)います" → "ごにんいます": para la voz, cada palabra con kanji se cambia por su lectura
  const sinLecturas = (t) => t.replace(/[\u4e00-\u9fff]+\(([^)]+)\)/g, "$1");

  // ---------- Números ----------
  function fichaNumero(clave) {
    const x = NUMEROS.find((y) => y.n === +clave);
    // Las lecturas con cada contador salen solas de CONTADORES (solo del 1 al 10)
    const deContadores = x.n >= 1 && x.n <= 10 ? GRUPOS_CONTADORES.map((g) => {
      const filas = CONTADORES.filter((c) => c.grupo === g).map((c) => filaConPie(escrito(c, x.n),
        `<button type="button" class="rs-ir" data-contador="${c.id}" title="Ver la ficha de este contador">${c.icono} ${esc(brevePara(c))}</button>`,
        c.lecturas[x.n - 1], esIrregular(c, x.n, c.lecturas[x.n - 1])));
      return `<h3>${esc(g)}</h3>${tabla(filas)}`;
    }).join("") : "";
    // De los "mas" de los contadores (二十日, 十四日...), los que llevan este kanji
    const otros = CONTADORES.flatMap((c) => (c.mas || []).filter(([, kanji]) => x.n > 0 && kanji.includes(x.kanji))
      .map(([n, kanji, l]) => ({ kanji, l, es: `${n.toLocaleString("es-ES")} · ${brevePara(c)}`, raro: esIrregular(c, n, l) })));
    const vistas = new Set(x.palabras.map((p) => p[0])); // para no repetir 百円, que ya está en "palabras"
    const palabras = [...x.palabras.map(([kanji, l, es]) => ({ kanji, l, es })), ...otros.filter((o) => !vistas.has(o.kanji))];
    return `<div class="fk-cabecera">
        <div class="fk-kanji rs-grande" lang="ja">${x.kanji}</div>
        <div><p class="fk-significado">${x.n.toLocaleString("es-ES")}</p>
          <p class="rs-para" lang="ja">${x.lecturas.join(" / ")} ${botonVoz(x.lecturas.join("、"))}</p>
          ${x.kun ? `<p class="prog">Lectura japonesa: <span lang="ja">${x.kun}</span></p>` : ""}</div>
      </div>
      ${x.nota ? `<p class="rs-nota">${esc(x.nota)}</p>` : ""}
      ${x.n > 0 ? `<div class="fila"><button type="button" class="rs-ficha-kanji" data-kanji="${x.kanji}">Ver la ficha del kanji <span lang="ja">${x.kanji}</span></button></div>` : ""}
      ${deContadores ? LEYENDA + deContadores : ""}
      ${x.cifras.length ? `<h3>En otros números</h3>${tabla(x.cifras.map((n) =>
        fila(n.toLocaleString("es-ES"), `<span lang="ja">${numeroEnKanji(n)}</span>`, numeroEnKana(n), cifraRara(n))))}` : ""}
      ${palabras.length ? `<h3>Otras palabras</h3>${tabla(palabras.map((p) =>
        filaConPie(p.kanji, `<small class="prog">${esc(p.es)}</small>`, p.l, p.raro)))}` : ""}`;
  }
  // Solo lo primero de "para": "cosas planas y finas: papel..." → "cosas planas y finas"
  const brevePara = (c) => c.para.split(/[:(]/)[0].trim();
  const cifraRara = (n) => [300, 600, 800, 3000, 8000].includes(n);

  // ---------- Las secciones ----------
  const RESUMENES = [
    { id: "numeros", nombre: "Números", ayuda: "Toca un número para ver todas las palabras donde aparece y cómo se lee en cada una.",
      grupos: () => [{ fichas: NUMEROS.map((x) => ({ clave: String(x.n), grande: x.kanji, pie: x.n.toLocaleString("es-ES") })) }],
      ficha: fichaNumero },
    { id: "contadores", nombre: "Contadores", ayuda: "Toca un contador para ver cómo se cuenta con él del 1 al 10.",
      grupos: () => GRUPOS_CONTADORES.map((g) => ({ titulo: g, fichas: CONTADORES.filter((c) => c.grupo === g)
        .map((c) => ({ clave: c.id, icono: c.icono, grande: "〜" + c.kana, pie: brevePara(c) })) })),
      ficha: fichaContador }
  ];

  // ---------- La ventana de la ficha ----------
  let ventana = null;
  function abrir(idSeccion, clave) {
    if (!ventana) {
      ventana = document.createElement("dialog");
      ventana.className = "fk-ventana";
      ventana.setAttribute("aria-label", "Ficha de resumen");
      document.body.appendChild(ventana);
      ventana.addEventListener("click", (e) => { if (e.target === ventana) ventana.close(); }); // tocar fuera la cierra
    }
    const seccion = RESUMENES.find((s) => s.id === idSeccion);
    // Anterior y siguiente, en el orden de la cuadrícula (después de la última vuelve a la primera)
    const claves = seccion.grupos().flatMap((g) => g.fichas.map((f) => f.clave));
    const pos = claves.indexOf(clave);
    const vecina = (salto) => claves[(pos + salto + claves.length) % claves.length];
    ventana.innerHTML = `<div class="fk-contenido">
        <button type="button" class="fk-cerrar" aria-label="Cerrar">✕</button>
        ${seccion.ficha(clave)}
        <div class="fila rs-pasar"><button type="button" data-ir="${vecina(-1)}">◀ Anterior</button>
          <button type="button" data-ir="${vecina(1)}">Siguiente ▶</button></div>
      </div>`;
    ventana.querySelector(".fk-cerrar").onclick = () => ventana.close();
    ventana.querySelectorAll("[data-ir]").forEach((b) => { b.onclick = () => abrir(idSeccion, b.dataset.ir); });
    ventana.querySelectorAll("[data-contador]").forEach((b) => { b.onclick = () => abrir("contadores", b.dataset.contador); });
    ventana.querySelectorAll("[data-kanji]").forEach((b) => { b.onclick = () => FichaKanji.abrir(b.dataset.kanji); });
    ventana.querySelectorAll(".fk-voz").forEach((b) => { b.onclick = () => hablar(b.dataset.texto); });
    ventana.querySelectorAll(".rs-kanji").forEach((el) => FichaKanji.enlazar(el)); // los kanji de los ejemplos abren su ficha
    if (!ventana.open) ventana.showModal();
    ventana.scrollTop = 0;
  }

  // ---------- La pestaña ----------
  // "contenedor" es el trozo de página donde se dibuja (lo da verTeoria, en app.js)
  function ver(contenedor) {
    const seccion = RESUMENES.find((s) => s.id === config.teoria.resumen) || RESUMENES[0];
    contenedor.innerHTML = `<div class="filtros-teoria">${RESUMENES.map((s) =>
        `<button type="button" class="filtro-cat ${s === seccion ? "activo" : ""}" data-resumen="${s.id}">${conHiragana(s.nombre)}</button>`).join("")}</div>
      <p class="aviso">${seccion.ayuda}</p>
      ${seccion.grupos().map((g) => `${g.titulo ? `<h3 class="teoria-clase">${esc(conHiragana(g.titulo))}</h3>` : ""}
        <div class="rs-cuadricula rs-${seccion.id}">${g.fichas.map((f) => `<button type="button" class="rs-boton" data-clave="${f.clave}">
          ${f.icono ? `<span aria-hidden="true">${f.icono}</span>` : ""}<b lang="ja">${f.grande}</b><small>${esc(f.pie)}</small></button>`).join("")}</div>`).join("")}`;
    contenedor.querySelectorAll("[data-resumen]").forEach((b) => {
      b.onclick = () => { config.teoria.resumen = b.dataset.resumen; guardarConfig(); ver(contenedor); }; // se recuerda la última
    });
    contenedor.querySelectorAll("[data-clave]").forEach((b) => { b.onclick = () => abrir(seccion.id, b.dataset.clave); });
  }

  return { ver, abrir };
})();
