/* ESCRITURA A MANO: un recuadro donde escribes con el dedo (o el ratón) un carácter japonés.
   La app lo reconoce y lo añade a tu respuesta, carácter a carácter.

   Usa la librería KanjiCanvas (kanji-canvas.js, licencia MIT, https://github.com/asdfjkl/kanjicanvas).
   El reconocimiento se hace en el propio dispositivo: no necesita internet ni servidor.

   Los "patrones" son la forma de referencia de cada carácter. Están en dos archivos aparte,
   que solo se descargan la primera vez que hacen falta:
     trazos-kana.js  -> hiragana y katakana (pequeño)
     trazos-kanji.js -> los 2.136 kanji jōyō (~1,5 MB)

   CÓMO SE USA (desde cualquier ejercicio, también en los que hagas en el futuro):
     const pizarra = Escritura.crear(elementoContenedor, { conjunto: "hiragana" });
     ...
     pizarra.valor();     // el texto escrito hasta ahora, p. ej. "がっこう"
     pizarra.bloquear();  // impide seguir escribiendo (p. ej. tras comprobar)
     pizarra.reiniciar(); // borra la respuesta y el dibujo para intentarlo otra vez
   conjunto puede ser "hiragana", "katakana" o "kanji" (este último incluye también hiragana,
   para palabras como 九つ). Limitar el conjunto mejora mucho el acierto: así へ no se confunde con ヘ,
   ni カ con 力. */

const Escritura = (() => {
  // ---------- Carga de los patrones (solo la primera vez) ----------
  const cargados = {}; // archivo -> promesa, para no descargarlo dos veces
  function cargarScript(archivo) {
    if (!cargados[archivo]) {
      cargados[archivo] = new Promise((ok, error) => {
        const s = document.createElement("script");
        s.src = archivo;
        s.onload = ok;
        s.onerror = () => { delete cargados[archivo]; error(new Error("No se pudo cargar " + archivo)); };
        document.head.appendChild(s);
      });
    }
    return cargados[archivo];
  }
  // Devuelve (cuando estén listos) los patrones del conjunto pedido
  async function patronesDe(conjunto) {
    await cargarScript("datos/trazos/trazos-kana.js");
    if (conjunto === "hiragana") return PATRONES_HIRAGANA;
    if (conjunto === "katakana") return PATRONES_KATAKANA;
    await cargarScript("datos/trazos/trazos-kanji.js");
    if (conjunto === "kanji") return [...PATRONES_KANJI, ...PATRONES_HIRAGANA];
    return [...PATRONES_KANJI, ...PATRONES_HIRAGANA, ...PATRONES_KATAKANA]; // "todo"
  }

  // ---------- Kana pequeños (ゃ, っ...) ----------
  // Un kana pequeño tiene la misma forma que el grande, así que el reconocimiento no los distingue.
  // Por eso hay un botón "小" que cambia el último carácter entre grande y pequeño.
  const GRANDES = "あいうえおつやゆよわアイウエオツヤユヨワカケ";
  const PEQUENOS = "ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ";
  function cambiarTamano(c) {
    const i = GRANDES.indexOf(c), j = PEQUENOS.indexOf(c);
    return i >= 0 ? PEQUENOS[i] : j >= 0 ? GRANDES[j] : c;
  }

  // ---------- Reconocimiento ----------
  // Compara lo dibujado con los patrones y devuelve los caracteres más parecidos, del mejor al peor.
  // Usamos las piezas internas de KanjiCanvas (en vez de KanjiCanvas.recognize) para que no
  // recoloree el dibujo y para poder elegir qué patrones usar.
  function reconocer(id, patrones, cuantos) {
    const trazos = KanjiCanvas["recordedPattern_" + id];
    if (!trazos.length) return [];
    KanjiCanvas.refPatterns = patrones;
    const normalizado = KanjiCanvas.momentNormalize(id);          // ajusta tamaño y posición
    const rasgos = KanjiCanvas.extractFeatures(normalizado, 20);  // puntos cada 20 px
    const candidatos = KanjiCanvas.coarseClassification(rasgos);  // filtro rápido
    return KanjiCanvas.fineClassification(rasgos, candidatos)     // comparación fina
      .split(/\s+/).filter(Boolean).slice(0, cuantos);
  }

  let contador = 0; // KanjiCanvas identifica cada lienzo por su id, así que cada uno lleva uno distinto

  // ---------- El componente ----------
  function crear(contenedor, opciones = {}) {
    const conjunto = opciones.conjunto || "hiragana";
    const id = "lienzo-escritura-" + (++contador);
    let texto = "";          // respuesta escrita hasta ahora
    let patrones = null;     // se rellena cuando termina la descarga
    let candidatos = [];     // sugerencias para lo que hay dibujado ahora
    let bloqueado = false;
    const conPequenos = conjunto !== "kanji"; // el botón 小 solo tiene sentido con kana

    contenedor.innerHTML = `
      <div class="escritura">
        <div class="esc-respuesta" lang="ja" aria-live="polite" aria-label="Tu respuesta"></div>
        <canvas id="${id}" class="esc-lienzo" aria-label="Recuadro para escribir con el dedo"></canvas>
        <div class="esc-candidatos" lang="ja" aria-live="polite"></div>
        <div class="fila esc-botones">
          <button type="button" data-accion="deshacer" title="Borra el último trazo">↶ Trazo</button>
          <button type="button" data-accion="limpiar" title="Borra el dibujo">Borrar dibujo</button>
          ${conPequenos ? `<button type="button" data-accion="pequeno" lang="ja" title="Hace pequeño (o grande) el último carácter: や ⇄ ゃ, つ ⇄ っ">小</button>` : ""}
          <button type="button" data-accion="retroceso" title="Borra el último carácter">⌫ Carácter</button>
        </div>
        <p class="esc-credito">Reconocimiento: <a href="https://github.com/asdfjkl/kanjicanvas" target="_blank" rel="noopener">KanjiCanvas</a></p>
      </div>`;
    const caja = contenedor.querySelector(".escritura");
    const lienzo = caja.querySelector("canvas");
    const zonaRespuesta = caja.querySelector(".esc-respuesta");
    const zonaCandidatos = caja.querySelector(".esc-candidatos");

    // El tamaño real del lienzo (en píxeles) tiene que coincidir con el que ocupa en pantalla;
    // si no, el trazo saldría desplazado del dedo. En pantallas de alta densidad (móviles) se
    // multiplica por devicePixelRatio para que la línea se vea nítida.
    const lado = Math.round(lienzo.getBoundingClientRect().width) || 260;
    const densidad = window.devicePixelRatio || 1;
    lienzo.width = lado * densidad;
    lienzo.height = lado * densidad;
    lienzo.style.height = lado + "px";
    KanjiCanvas.init(id);
    KanjiCanvas["ctx_" + id].scale(densidad, densidad);

    function pintarRespuesta() {
      zonaRespuesta.textContent = texto || "\u00a0"; // espacio fijo para que no cambie de altura
      zonaRespuesta.classList.toggle("vacia", !texto);
      if (opciones.alCambiar) opciones.alCambiar(texto);
    }
    function pintarCandidatos() {
      if (!patrones) { zonaCandidatos.textContent = "Cargando el reconocimiento…"; return; }
      zonaCandidatos.innerHTML = candidatos.length
        ? candidatos.map((c, i) => `<button type="button" class="esc-cand${i === 0 ? " mejor" : ""}">${c}</button>`).join("")
        : `<span class="esc-pista">Escribe un carácter en el recuadro y toca la sugerencia correcta</span>`;
      zonaCandidatos.querySelectorAll("button").forEach((b) => { b.onclick = () => anadir(b.textContent); });
    }
    function actualizarCandidatos() {
      candidatos = patrones ? reconocer(id, patrones, 5) : [];
      pintarCandidatos();
    }
    // Añade un carácter a la respuesta y deja el recuadro limpio para el siguiente
    function anadir(c) {
      if (bloqueado) return;
      texto += c;
      KanjiCanvas.erase(id);
      candidatos = [];
      pintarRespuesta();
      pintarCandidatos();
    }

    // Después de cada trazo se vuelve a reconocer. Estos "escuchadores" se añaden después de los de
    // KanjiCanvas, así que se ejecutan cuando el trazo ya está guardado.
    // setTimeout(…, 0) deja que el navegador pinte primero la línea, para que no se note el cálculo.
    const trasTrazo = () => setTimeout(actualizarCandidatos, 0);
    ["mouseup", "mouseout", "touchend"].forEach((ev) => lienzo.addEventListener(ev, trasTrazo));

    caja.querySelector(".esc-botones").onclick = (e) => {
      const accion = e.target.dataset.accion;
      if (!accion || bloqueado) return;
      if (accion === "deshacer") { KanjiCanvas.deleteLast(id); actualizarCandidatos(); }
      if (accion === "limpiar") { KanjiCanvas.erase(id); actualizarCandidatos(); }
      if (accion === "retroceso") { texto = [...texto].slice(0, -1).join(""); pintarRespuesta(); }
      if (accion === "pequeno" && texto) {
        const letras = [...texto];
        letras.push(cambiarTamano(letras.pop()));
        texto = letras.join("");
        pintarRespuesta();
      }
    };

    pintarRespuesta();
    pintarCandidatos(); // muestra "Cargando…" hasta que lleguen los patrones
    patronesDe(conjunto)
      .then((p) => { patrones = p; actualizarCandidatos(); })
      .catch(() => { zonaCandidatos.textContent = "No se pudo cargar el reconocimiento. Comprueba la conexión y vuelve a abrir el ejercicio."; });

    // Lo que puede usar el ejercicio que crea la pizarra
    return {
      // Texto escrito. Si queda un carácter dibujado sin confirmar, se añade la mejor sugerencia.
      valor() {
        if (!bloqueado && candidatos.length) anadir(candidatos[0]);
        return texto;
      },
      bloquear() {
        bloqueado = true;
        caja.classList.add("bloqueada");
        caja.querySelectorAll("button").forEach((b) => { b.disabled = true; });
      },
      // Para marcar la respuesta en verde o rojo con las clases .ok / .mal
      marcar(clase) { zonaRespuesta.classList.add(clase); },
      // Deja la pizarra como nueva (sin respuesta, sin dibujo y sin marca) para volver a intentarlo
      reiniciar() {
        texto = "";
        candidatos = [];
        KanjiCanvas.erase(id);
        zonaRespuesta.classList.remove("ok", "mal");
        pintarRespuesta();
        pintarCandidatos();
      }
    };
  }

  return { crear };
})();
