/* KANJI EXTENDIDO: las preguntas de palabras con kanji para el Test.

   El grupo "Kanji extendido" del Test junta las preguntas de "Kanji" (preguntasKanji, en app.js) con las de este
   archivo: las palabras de la app que solo llevan kanji ya vistos (los configurados), sean nombres, verbos,
   adjetivos, adverbios... De cada palabra salen tres preguntas:
     1. ¿Qué significa 学生?             (opciones en español)
     2. ¿Cómo se dice «estudiante»?     (opciones con kanji)
     3. ¿Cómo se lee 学生?               (opciones en hiragana, sin ningún kanji)

   KanjiExtendido.preguntas()  -> las preguntas, hasta el kanji elegido en Configuración
   KanjiExtendido.cuantas()    -> cuántas preguntas son
   KanjiExtendido.palabras()   -> todas las palabras con kanji de la app: { k: "学生", jp: "がくせい", es: "Estudiante" }

   Usa cosas de app.js (datos, kanjiActivos, distractores, palabrasDe...), diccionario.js y palabras-kanji.js. */

const KanjiExtendido = (() => {
  const ES_KANJI = /[\u4e00-\u9fff々]/;
  const kanjisDe = (texto) => [...texto].filter((c) => ES_KANJI.test(c));
  // Corta una palabra en trozos de kanji y trozos de kana: "男の子" -> ["男", "の", "子"]
  const trozosDe = (texto) => texto.match(/[\u4e00-\u9fff々]+|[^\u4e00-\u9fff々]+/g);

  // ---------- 1. La lista de palabras ----------
  // ¿Dos palabras significan lo mismo? Basta con que sus traducciones compartan una palabra, sin contar el final
  // ("río" y "ríos", "amigo" y "amiga"). Así dos respuestas parecidas nunca salen juntas.
  const calcularRaices = (es) => palabrasDe(es.replace(/;/g, ",").replace(/\/a\b/g, "")).map((w) => w.replace(/s$/, "").slice(0, 5));
  const seParecen = (a, b) => b.raices.some((r) => a.raices.includes(r));

  let lista = null; // se prepara una sola vez, la primera que hace falta
  function palabras() {
    if (lista) return lista;
    lista = [];
    const anadir = (k, jp, es) => {
      const kanjis = kanjisDe(k);
      if (!kanjis.some((c) => KANJIS.some((x) => x.k === c))) return; // sin ningún kanji de la lista
      if ([...k].length === 1) return;                                // 水, 人...: ya se preguntan como kanji
      if (NO_PREGUNTAR.includes(`${k}|${jp}`)) return;
      // Repetida: la misma palabra, o la misma escrita de otra forma (友だち y 友達)
      const nueva = { k, jp, es: mayuscula(es), kanjis, raices: calcularRaices(es) };
      if (lista.some((w) => w.jp === jp && (w.k === k || seParecen(w, nueva)))) return;
      lista.push(nueva);
    };
    // Primero el diccionario, que tiene las traducciones más cuidadas
    Object.entries(DICCIONARIO).forEach(([tipo, grupo]) => Object.entries(grupo).forEach(([lectura, [k, es]]) => {
      // Las cifras largas (三百六十五日, 一九九〇年) no son palabras: se practican en Juegos
      if (tipo === "numero" && (kanjisDe(k).length > 4 || k.includes("〇"))) return;
      // "丸い / 円い": dos formas de escribirla. El número final de la lectura (き2) solo distingue fichas
      const forma = k.split(" / ").find((f) => kanjisDe(f).some((c) => KANJIS.some((x) => x.k === c)));
      if (forma) anadir(forma, lectura.replace(/\d$/, ""), es);
    }));
    PALABRAS_EXTRA_KANJI.forEach(([k, jp, es]) => anadir(k, jp, es));
    datos.tarjetas.forEach((t) => { if (t.kanji) anadir(t.kanji, t.anverso, t.reverso.split(" · ")[0]); });
    return lista;
  }

  // ---------- 2. Respuestas erróneas de "¿Cómo se lee?" ----------
  // Todas son kana y conservan el kana de la palabra: en 食べる todas acaban en べる, así que hay que saberse
  // la lectura del kanji. Hay de dos clases: "trampas" (otras lecturas de sus mismos kanji: 学校 -> がくこう)
  // y "ajenas" (la lectura de otros kanji en su sitio: 食べる -> のべる).

  // Lectura de cada trozo de la palabra: 男の子 (おとこのこ) -> [おとこ, の, こ]. null si no se puede saber.
  function lecturasDeTrozos(w) {
    const patron = trozosDe(w.k).map((t) => (ES_KANJI.test(t) ? "(.+?)" : `(${t})`)).join("");
    const r = w.jp.match(new RegExp(`^${patron}$`));
    return r && r.slice(1);
  }
  // Lecturas de un kanji de la lista, en hiragana y sin terminación. Dentro de un compuesto (学生) solo las on
  // y las kun que van solas; con las de verbo o adjetivo (まな・ぶ) saldrían palabras demasiado raras
  const lecturasDe = (c, compuesto) => {
    const x = KANJIS.find((y) => y.k === c);
    return x ? [...new Set([...lecturasOn(x), ...x.kun.filter((l) => !compuesto || !l.includes("・")).map((l) => l.split("・")[0])])] : [];
  };
  // Todas las combinaciones de lecturas de los kanji de un trozo: 学生 -> がくせい, がくしょう, がくなま
  const combinar = (trozo) => [...trozo].reduce((hechas, c) =>
    hechas.flatMap((a) => lecturasDe(c, trozo.length > 1).map((l) => a + l)), [""]);

  // Las trampas posibles de una palabra
  function trampas(w) {
    const trozos = trozosDe(w.k), lecturas = lecturasDeTrozos(w);
    if (!lecturas) return [];
    return trozos.flatMap((t, i) => (!ES_KANJI.test(t) ? [] : combinar(t).map((l) => lecturas.map((x, n) => (n === i ? l : x)).join(""))))
      .filter((l) => !l.includes("んん")); // no existe en japonés: se descartaría sola
  }
  // Las ajenas: el trozo de kanji se lee como otro trozo con los mismos kanji (en número) de otra palabra.
  // Van delante las que comparten algún kanji, que son las que más se confunden (会社 y 会話)
  function ajenas(w, banco) {
    const trozos = trozosDe(w.k), lecturas = lecturasDeTrozos(w);
    if (!lecturas) return [];
    const donde = alAzar(trozos.map((_, i) => i).filter((i) => ES_KANJI.test(trozos[i])));
    const t = trozos[donde];
    const validos = banco.filter((b) => b.t !== t && [...b.t].length === [...t].length && Math.abs(b.l.length - lecturas[donde].length) <= 1);
    const comparten = (b) => [...b.t].some((c) => t.includes(c));
    return [...mezclar(validos.filter(comparten)).slice(0, 2), ...mezclar(validos.filter((b) => !comparten(b)))]
      .map((b) => lecturas.map((x, n) => (n === donde ? b.l : x)).join(""));
  }
  // Las lecturas que valen para una palabra: no pueden salir como erróneas
  const lecturasValidas = (w) => [...palabras().filter((o) => o.k === w.k).map((o) => o.jp), ...(OTRAS_LECTURAS[w.k] || [])];

  function opcionesLectura(w, banco) {
    const validas = lecturasValidas(w);
    const malas = distractores(trampas(w), validas, 2); // dos trampas como mucho
    for (const l of [...ajenas(w, banco), ...mezclar(palabras().map((o) => o.jp))]) { // las últimas, por si faltan
      if (malas.length === 3) break;
      if (!validas.includes(l) && !malas.includes(l)) malas.push(l);
    }
    return malas;
  }

  // ---------- 3. Las preguntas ----------
  // Forma de la palabra según su final: "v" verbo, "i" adjetivo en い, "n" el resto. Las respuestas erróneas en
  // japonés son de la misma forma, para que el final no delate la buena
  const forma = (k) => (/^[一二三四五六七八九]つ$/.test(k) ? "n" : /[うくすつぬぶむる]$/.test(k) ? "v" : /い$/.test(k) ? "i" : "n");

  // Las palabras que se preguntan: las que tienen TODOS sus kanji entre los configurados (los ya vistos).
  // 々 no cuenta: solo repite el kanji de delante (人々)
  function activasAhora() {
    const activos = new Set(kanjiActivos().map((x) => x.k));
    return palabras().filter((w) => w.kanjis.every((c) => c === "々" || activos.has(c)));
  }
  const cuantas = () => activasAhora().length * 3; // para el desplegable, sin tener que preparar las preguntas

  function preguntas() {
    const todas = palabras(), activas = activasAhora();
    const fondo = activas.length >= 40 ? activas : todas; // con pocas palabras, las erróneas salen de todas
    // Banco de lecturas de trozos de kanji, para las respuestas ajenas
    const banco = fondo.flatMap((w) => {
      const lecturas = lecturasDeTrozos(w);
      return lecturas ? trozosDe(w.k).map((t, i) => ({ t, l: lecturas[i] })).filter((b) => ES_KANJI.test(b.t)) : [];
    });
    return activas.flatMap((w) => {
      const otras = fondo.filter((o) => o.k !== w.k && o.jp !== w.jp && !seParecen(o, w));
      const iguales = otras.filter((o) => forma(o.k) === forma(w.k));
      const malas = (iguales.length >= 3 ? iguales : otras);
      // En español → japonés, una de las erróneas comparte kanji con la buena (si la hay): 歌手 y 切手
      const parecida = distractores(malas.filter((o) => o.kanjis.some((c) => w.kanjis.includes(c))).map((o) => o.k), [w.k], 1);
      const comunes = { palabra: w, tema: "Kanji" }; // "palabra" sirve para enseñarla entera al contestar
      // 一日 es ついたち (día 1) y también いちにち (un día): en esas se dice por cuál se pregunta
      const doble = todas.some((o) => o !== w && o.k === w.k);
      return [
        { ...comunes, pregunta: doble ? `¿Qué significa ${w.k} (${w.jp})?` : `¿Qué significa ${w.k}?`, correcta: w.es,
          incorrectas: distractores(malas.map((o) => o.es), [w.es]) },
        { ...comunes, pregunta: `¿Cómo se dice «${w.es}»?`, correcta: w.k,
          incorrectas: [...parecida, ...distractores(malas.map((o) => o.k), [w.k, ...parecida], 3 - parecida.length)] },
        { ...comunes, pregunta: doble ? `¿Cómo se lee ${w.k} («${w.es}»)?` : `¿Cómo se lee ${w.k}?`, correcta: w.jp,
          incorrectas: opcionesLectura(w, banco) }
      ];
    });
  }

  return { palabras, preguntas, cuantas };
})();
