/* FICHA DE PALABRA: separa las frases de frases.js en palabras y enseña la ficha de cada una en una ventana.

     Palabras.separar("水{みず} を のみます。")   // la frase en trozos, cada uno con su entrada del diccionario
     Palabras.separarLibre("これは ほんです。", "Esto es un libro.")   // lo mismo con una frase de cualquier otro ejercicio
     Palabras.html(trozos, { recuadros: true })    // la frase en HTML, con furigana y un recuadro por palabra
     Palabras.enlazar(elemento, trozos)            // hace que al tocar un recuadro se abra su ficha
     Palabras.abrir(trozo)                         // abre la ficha: si es un kanji solo, la del kanji (ficha-kanji.js)
     Palabras.deTarjeta(tarjeta)                   // el trozo de la palabra de una tarjeta, o null si no tiene ficha

   El significado y el tipo de cada palabra salen de diccionario.js. Allí los verbos y los adjetivos están
   solo en forma de diccionario (たべる); aquí se calculan todas sus formas (たべます, たべました...) y así se
   sabe que たべました es たべる en pasado sin tener que escribirlo en cada frase.
   Usa cosas de app.js (esc, hablar, iconoDe, limpiar, aHiragana, romajiAKana, frasesTraducir), kanjis.js (KANJIS) y ficha-kanji.js (FichaKanji). */
"use strict";

const Palabras = (() => {
  const ES_KANJI = /[\u4e00-\u9fff]/;

  // ================= 1. FORMAS DE VERBOS Y ADJETIVOS =================
  // Cada función devuelve una lista de [forma, explicación]. La "raíz" es la forma ます sin ます.

  // Verbos del grupo 1: la última sílaba cambia de vocal. FILAS["む"] = ["ま", "み"] → のまない, のみます
  const FILAS = { う: "わい", く: "かき", ぐ: "がぎ", す: "さし", つ: "たち", ぬ: "なに", ぶ: "ばび", む: "まみ", る: "らり" };
  // ...y la forma て depende también de esa última sílaba (のむ → のんで)
  const TE = { う: "って", つ: "って", る: "って", む: "んで", ぶ: "んで", ぬ: "んで", く: "いて", ぐ: "いで", す: "して" };

  function partesVerbo(dic, grupo) {
    const base = dic.slice(0, -1), final = dic.at(-1);
    if (grupo === 2) return { raiz: base, nai: base, te: base + "て" };        // たべる → たべ
    if (grupo === 3) {                                                          // する y くる, irregulares
      const antes = dic.slice(0, -2);
      const r = antes + (dic.endsWith("する") ? "し" : "き");
      return { raiz: r, nai: dic.endsWith("する") ? r : antes + "こ", te: r + "て" };
    }
    if (dic === "いく") return { raiz: "いき", nai: "いか", te: "いって" };      // la única excepción de く
    // ある es especial: su negativo informal es ない, no "あらない"
    return { raiz: base + FILAS[final][1], nai: dic === "ある" ? "" : base + FILAS[final][0], te: base + TE[final] };
  }
  function formasVerbo(dic, grupo) {
    const { raiz, nai, te } = partesVerbo(dic, grupo);
    const ta = te.slice(0, -1) + (te.endsWith("で") ? "だ" : "た"); // のんで → のんだ, たべて → たべた
    return [
      [dic, "forma de diccionario (presente informal)"],
      [raiz + "ます", "presente afirmativo"], [raiz + "ません", "presente negativo"],
      [raiz + "ました", "pasado afirmativo"], [raiz + "ませんでした", "pasado negativo"],
      [raiz + "ましょう", "propuesta: «¡vamos a...!»"],
      [raiz + "たい", "querer hacer algo: «quiero...»"],
      [te, "forma て (para pedir algo con ください o unir acciones)"],
      [te + "います", "forma て + います: acción en curso o estado que dura"],
      [te + "いる", "forma て + いる: acción en curso o estado que dura (informal)"],
      [ta, "pasado afirmativo informal"],
      [nai + "ない", "presente negativo informal"],
      [nai + "ないで", "forma ないで (para pedir que no se haga algo, con ください)"],
      [nai + "なければならない", "obligación: «tener que...» (informal)"],
      [nai + "なければなりません", "obligación: «tener que...»"],
      [raiz, "raíz de la forma ます"]
    ];
  }
  function formasAdjI(dic) {
    const r = dic === "いい" ? "よ" : dic.slice(0, -1); // いい es especial: よくない, よかった...
    return [[dic, "presente afirmativo"], [r + "くない", "presente negativo"], [r + "かった", "pasado afirmativo"],
      [r + "くなかった", "pasado negativo"], [r + "くて", "forma くて: une con lo que viene detrás («y»)"],
      [r + "くも", "forma くも: une en negativo («ni... ni...»)"], [r + "く", "forma く: adverbio, o delante de なる"]];
  }
  const formasAdjNa = (dic) => [[dic, "sin な (delante de です)"], [dic + "な", "con な, porque va delante de un nombre"],
    [dic + "で", "forma で: une con lo que viene detrás («y»)"], [dic + "に", "forma に: adverbio, o delante de なる"]];
  const FORMAS_DESU = [["です", "presente afirmativo"], ["ではありません", "presente negativo"],
    ["でした", "pasado afirmativo"], ["ではありませんでした", "pasado negativo"]];

  // Todas las formas de una entrada del diccionario (vacío si la palabra no cambia)
  function formasDe(p) {
    if (p.tipo === "verbo") return formasVerbo(p.jp, p.grupo);
    if (p.tipo === "adjetivoI") return formasAdjI(p.jp);
    if (p.tipo === "adjetivoNa") return formasAdjNa(p.jp);
    if (p.tipo === "copula") return FORMAS_DESU;
    return [];
  }

  // ================= 2. BUSCAR UNA PALABRA =================
  // entradas: clave → { clave, jp, kanji, es, tipo, grupo, nota }.   porForma: "たべました" → [{ p, forma }]
  const entradas = new Map(), porForma = new Map();
  for (const tipo in DICCIONARIO) {
    for (const [clave, [kanji, es, a, b]] of Object.entries(DICCIONARIO[tipo])) {
      const verbo = tipo === "verbo"; // en los verbos, el tercer dato es el grupo; en los demás, la nota
      const p = { clave, jp: clave.replace(/\d+$/, ""), kanji, es, tipo, grupo: verbo ? a : 0, nota: verbo ? b : a };
      entradas.set(clave, p);
      formasDe(p).forEach(([forma, texto]) => {
        if (!porForma.has(forma)) porForma.set(forma, []);
        porForma.get(forma).push({ p, forma: texto });
      });
    }
  }
  // Devuelve { p, forma } o null si no está. "clave" es la que se ha indicado con la barra en frases.js (たべます/たべる)
  function buscar(lectura, clave) {
    if (clave) {
      const p = entradas.get(clave);
      if (!p) return null;
      const f = formasDe(p).find(([forma]) => forma === lectura);
      return { p, forma: f ? f[1] : "" };
    }
    // Primero la palabra tal cual (así よく es el adverbio y no una forma de いい) y después las formas
    const opciones = porForma.get(lectura) || [];
    if (entradas.has(lectura)) {
      const p = entradas.get(lectura);
      return { p, forma: (opciones.find((o) => o.p === p) || {}).forma || "" };
    }
    return opciones[0] || null;
  }

  // Tarjetas cuya palabra se escribe igual que una del diccionario pero es OTRA palabra: no tienen ficha.
  // Cada una es "anverso|reverso". Si se añade la palabra a diccionario.js (はな2: ["鼻", "nariz"]), se quita de aquí.
  const OTRA_PALABRA = new Set(["あの|Esto...", "かい|Vez/veces (sufijo)", "かい|Planta, piso", "こ|Sufijo general para contar",
    "はい|Sufijo para contar vasos, copas, tazas...", "や|Sufijo que indica establecimiento", "じ|Sufijo para indicar la hora",
    "はな|Nariz", "ご|Idioma", "は|Diente", "かみ|Dios", "と|Puerta", "した|Lengua", "たつ|Dragón"]);
  // La palabra de una tarjeta { anverso, reverso, kanji }, lista para abrir(), o null si no está en el diccionario
  function deTarjeta(t) {
    if (OTRA_PALABRA.has(`${t.anverso}|${t.reverso}`)) return null;
    const jp = t.anverso.replace(/\s*\(.*\)\s*$/, ""); // sin aclaraciones como "(animal)"
    // Si hay varias que se escriben igual (きる: cortar y ponerse ropa), la que más se parezca en significado y kanji
    const palabras = (es) => es.toLowerCase().split(/[^\p{L}]+/u).filter((w) => w.length > 2);
    const propias = palabras(t.reverso);
    const parecido = (p) => (palabras(p.es).some((w) => propias.includes(w)) ? 1 : 0) + (t.kanji && p.kanji === t.kanji ? 1 : 0);
    const iguales = [...entradas.values()].filter((p) => p.jp === jp).sort((a, b) => parecido(b) - parecido(a));
    // Si no está tal cual, puede ser una forma (のみます). Solo las que no se confunden con otra palabra:
    // みせ (tienda) es también la raíz de みせる, y きた (norte), el pasado de くる
    const hallada = iguales.length ? { p: iguales[0], forma: "" } : /(ます|ません|ました|でした|ない)$/.test(jp) ? buscar(jp) : null;
    return hallada && { marcado: jp, texto: jp, lectura: jp, suelta: true, ...hallada };
  }

  // ================= 3. SEPARAR LA FRASE =================
  const LECTURA = /([\u4e00-\u9fff々〇0-9０-９]+)\{([^}]+)\}/g; // 食{た}, 7{しち}
  const SIGNOS = /([。、？！?!「」])/;
  // Devuelve los trozos: { signo: "。" } o { texto: "食べました", lectura: "たべました", marcado: "食{た}べました", p, forma }
  function separar(frase) {
    return frase.split(/\s+/).flatMap((trozo) => trozo.split(SIGNOS).filter(Boolean).map((t) => {
      if (SIGNOS.test(t)) return { signo: t };
      const [marcado, clave] = t.split("/");
      const lectura = marcado.replace(LECTURA, "$2");
      return { marcado, texto: marcado.replace(LECTURA, "$1"), lectura, ...(buscar(lectura, clave) || { p: null, forma: "" }) };
    }));
  }
  // ----- Frases de los demás ejercicios (huecos, ordenar, hablar...) -----
  // No están escritas palabra a palabra como las de frases.js ("あかくなかったです"), así que hay que buscar los cortes.
  // Además del diccionario se usan las listas de adjetivos, nombres y verbos de la app y las tarjetas.
  let vocabulario = null, conocidas = null; // se preparan la primera vez que hacen falta
  function prepararVocabulario() {
    vocabulario = new Map(); // forma → [{ p, forma, extra }]
    const anadir = (forma, dato) => { if (!vocabulario.has(forma)) vocabulario.set(forma, []); vocabulario.get(forma).push(dato); };
    entradas.forEach((p) => { if (!formasDe(p).some(([f]) => f === p.jp)) anadir(p.jp, { p, forma: "" }); });
    porForma.forEach((lista, forma) => lista.forEach((d) => anadir(forma, d)));
    const extra = (jp, es, kanji, tipo, grupo = 0) => {
      const ya = (vocabulario.get(jp) || []).some(({ p }) => p.jp === jp && p.es.toLowerCase() === es.toLowerCase());
      if (ya) return;
      const p = { clave: jp, jp, kanji: kanji || "", es, tipo, grupo, nota: "" }, formas = formasDe(p);
      (formas.length ? formas : [[jp, ""]]).forEach(([forma, texto]) => anadir(forma, { p, forma: texto, extra: true }));
    };
    listaAdjetivos().forEach((a) => extra(a.jp, a.es, a.kanji, a.tipo === "i" ? "adjetivoI" : "adjetivoNa"));
    PALABRAS.nombres.lista().forEach((n) => extra(n.jp, n.es, n.kanji, "nombre"));
    PALABRAS.verbos.lista().forEach((v) => extra(v.jp, v.es, v.kanji, "verbo", v.g));
    // Las tarjetas no dicen qué tipo de palabra son. Las de una letra no: は (diente) se confundiría con la partícula.
    // Y las que son una frase (げんきです) tampoco: se cortan como las demás.
    datos.tarjetas.forEach((t) => {
      const jp = t.anverso.replace(/\s*\(.*\)\s*$/, "");
      if (jp.length > 1 && !/です| /.test(jp) && !vocabulario.has(jp)) extra(jp, t.reverso.split(" · ")[0], t.kanji, "otra");
    });
    // Precios: さんじゅうごえん → 三十五円
    const CIFRA = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
    for (let n = 1; n < 100; n++) {
      const d = Math.floor(n / 10), u = n % 10;
      const jp = (d > 1 ? CIFRA[d] : "") + (d ? "じゅう" : "") + (u === 4 ? "よ" : CIFRA[u]) + "えん"; // 4 yenes: よえん
      extra(jp, `${n} ${n === 1 ? "yen" : "yenes"}`, aNumeroKanji(n) + "円", "numero");
    }
  }
  // Principio de cada palabra española: así "Necesito" se parece a "necesitar"
  const raices = (es) => es.toLowerCase().split(/[^\p{L}]+/u).filter((w) => w.length > 3).map((w) => w.slice(0, 5));
  // Corta un trozo sin espacios en palabras, eligiendo el reparto más barato: pocas palabras, conocidas y en un
  // orden normal (las partículas detrás). "pistas" son las raíces de la traducción, para elegir entre las que se
  // escriben igual (はし: puente o palillos); "antes" es la palabra anterior de la frase.
  function cortar(t, pistas, antes) {
    const mejor = [{ coste: 0, trozos: [] }];
    for (let i = 0; i < t.length; i++) {
      const base = mejor[i];
      const probar = (fin, coste, trozo) => {
        if (!mejor[fin] || base.coste + coste < mejor[fin].coste) mejor[fin] = { coste: base.coste + coste, trozos: [...base.trozos, trozo] };
      };
      const ultimo = base.trozos.at(-1);
      // Letra desconocida: se junta con las desconocidas de al lado
      if (ultimo && !ultimo.p) {
        if (!mejor[i + 1] || base.coste + 4 < mejor[i + 1].coste) {
          mejor[i + 1] = { coste: base.coste + 4, trozos: [...base.trozos.slice(0, -1), { p: null, forma: "", lectura: ultimo.lectura + t[i] }] };
        }
      } else probar(i + 1, 6, { p: null, forma: "", lectura: t[i] });
      for (let fin = i + 1; fin <= t.length; fin++) {
        const lectura = t.slice(i, fin);
        (vocabulario.get(lectura) || []).forEach(({ p, forma, extra }) => {
          const detras = PEGADOS.includes(p.tipo);
          const previa = (ultimo || antes || {}).lectura;
          let coste = 1 + (extra ? 0.2 : 0);
          if (forma.startsWith("raíz")) coste += 2;               // みせ es «tienda», no la raíz de みせる
          if (detras && i === 0 && fin < t.length) coste += 3;    // una partícula no empieza la palabra
          if (detras && i === 0 && (!antes || antes.signo)) coste += 1; // ni la frase: いち、に、さん
          if (!detras && i > 0) coste += 1.5;                     // ni hay dos palabras seguidas sin espacio
          if (raices(p.es).some((r) => pistas.includes(r))) coste -= 0.6;
          if (p.clave === "きる2" && previa === "を") coste -= 0.5; // コートを きます: ponerse, no venir
          probar(fin, coste, { p, forma, lectura });
        });
      }
    }
    return mejor[t.length].trozos.map((x) => ({ marcado: x.lectura, texto: x.lectura, ...x }));
  }
  // "frase" puede llevar los [corchetes] de los huecos. "es" es su traducción (opcional).
  function separarLibre(frase, es = "") {
    if (!vocabulario) prepararVocabulario();
    if (frase.includes("{")) { // escrita como las de frases.js
      return separar(frase.replace(/\}(?=です)/g, "} ").replace(/\}を/g, "} を ")).flatMap((t) => {
        if (t.signo || t.p) return [t];
        if (vocabulario.has(t.lectura)) return [{ ...t, ...vocabulario.get(t.lectura)[0] }];
        return t.texto === t.lectura ? cortar(t.lectura, raices(es), null) : [t]; // sin kanji (たんじょうびは): se puede cortar
      });
    }
    const clave = (t) => aHiragana(limpiar(t));
    if (!conocidas) {
      conocidas = new Map();
      frasesTraducir().forEach((f) => [f.lectura, texto(f.trozos)].forEach((t) => conocidas.set(clave(t), f.trozos)));
    }
    const limpia = frase.replace(/[\[\]]/g, "");
    const conocida = conocidas.get(clave(limpia)); // la misma frase está en frases.js: allí los cortes están hechos a mano
    if (conocida) return conocida;
    const pistas = raices(es), trozos = [];
    limpia.replace(/(では|じゃ) (?=ありません)/g, "$1").replace(/ (?=くて)/g, "") // fichas sueltas: では ありません, あか くて
      .replace(/(?<=^|\s)((?:いち|に|さん|よん|ご|ろく|なな|はち|きゅう|じゅう) )+よ?えん(?=\s|$)/g, (t) => t.replace(/ /g, "")) // fichas de los precios
      .split(/\s+/).forEach((t) => t.split(SIGNOS).filter(Boolean).forEach((x) => {
        if (SIGNOS.test(x)) trozos.push({ signo: x });
        else trozos.push(...cortar(x, pistas, trozos.at(-1)));
      }));
    return trozos;
  }

  const texto = (trozos) => trozos.map((t) => t.signo || t.texto).join("");     // 水をのみます。
  const lectura = (trozos) => trozos.map((t) => t.signo || t.lectura).join(""); // みずをのみます。

  // ¿Es la misma frase? Cada palabra se puede escribir como en la frase, en kana o con sus kanji:
  // para ねこがいます valen también 猫がいます y ネコがいます. "dada" es lo que ha escrito el usuario.
  function escrituras(t) {
    const lista = [t.texto, t.lectura];
    if (t.p && t.p.kanji) {
      t.p.kanji.split(" / ").forEach((k) => {
        // Se quita lo que coincide al final (食べる / たべる → 食 / た) y se cambia solo el principio: たべました → 食べました
        let a = k, b = t.p.jp;
        while (a.length > 1 && b.length > 1 && a.at(-1) === b.at(-1)) { a = a.slice(0, -1); b = b.slice(0, -1); }
        if (t.lectura.startsWith(b)) lista.push(a + t.lectura.slice(b.length));
        else if (t.p.jp === "くる") lista.push("来" + t.lectura.slice(1)); // くる cambia de vocal: きました → 来ました
      });
    }
    return lista;
  }
  const CIFRAS = "〇一二三四五六七八九";
  // 7 → 七, 11 → 十一, 365 → 三百六十五 (hasta 9999)
  const aNumeroKanji = (n) => [[1000, "千"], [100, "百"], [10, "十"], [1, ""]].map(([v, k]) => {
    const d = Math.floor(n / v) % 10;
    return !d ? "" : (d === 1 && k ? "" : CIFRAS[d]) + k;
  }).join("");
  function coincide(trozos, dada) {
    const palabras = trozos.filter((t) => !t.signo);
    const patron = (extra) => new RegExp("^" + palabras.map((t) =>
      "(?:" + [...escrituras(t), ...extra(t)].map((x) => aHiragana(limpiar(x))).join("|") + ")").join("") + "$", "i");
    const normal = patron(() => []);
    const escrita = limpiar(dada);
    const intentos = [escrita, escrita.replace(/\d+/g, (n) => aNumeroKanji(+n))];
    if (intentos.some((x) => normal.test(aHiragana(x)))) return true;
    // En romaji, las partículas は, へ y を se suelen escribir como suenan: wa, e, o
    const SUENAN = { は: "わ", へ: "え", を: "お" };
    return /[a-z]/i.test(dada) && patron((t) => (SUENAN[t.lectura] ? [SUENAN[t.lectura]] : t.p && t.p.jp === "です" ? [t.lectura.replace("では", "でわ")] : []))
      .test(aHiragana(limpiar(romajiAKana(dada, false))));
  }

  // Partículas, です y sufijos van pegados a la palabra de delante: así la frase se lee como en los apuntes
  const PEGADOS = ["particula", "copula", "sufijo"];
  const pegado = (trozos, i) => i === 0 || trozos[i - 1].signo === "「" || !!(trozos[i].p && PEGADOS.includes(trozos[i].p.tipo));
  // La frase en kana y con espacios, para leerla en voz alta: "みずを のみます。"
  const paraVoz = (trozos) => trozos.map((t, i) => t.signo || (pegado(trozos, i) ? "" : " ") + t.lectura).join("");
  const furigana = (marcado) => esc(marcado).replace(LECTURA, "<ruby>$1<rt>$2</rt></ruby>");

  // Si el trozo es un solo kanji y está en tu lista, su ficha es la del kanji
  const esKanjiSolo = (t) => t.texto.length === 1 && KANJIS.some((x) => x.k === t.texto);

  // recuadros: true → cada palabra en un recuadro (botón si tiene ficha); false → la frase normal, con espacios
  function html(trozos, { recuadros = false } = {}) {
    return trozos.map((t, i) => {
      if (t.signo) return `<span class="signo">${esc(t.signo)}</span>`;
      if (!recuadros) {
        return (pegado(trozos, i) ? "" : " ") + furigana(t.marcado);
      }
      if (!t.p && !esKanjiSolo(t)) return `<span class="pal pal-sin">${furigana(t.marcado)}</span>`;
      return `<button type="button" class="pal pal-${t.p ? t.p.tipo : "nombre"}" data-i="${i}">${furigana(t.marcado)}</button>`;
    }).join("");
  }
  function enlazar(elemento, trozos) {
    elemento.addEventListener("click", (e) => {
      const b = e.target.closest(".pal[data-i]");
      if (b) abrir(trozos[b.dataset.i]);
    });
  }

  // ================= 4. LA FICHA =================
  const TIPOS = { nombre: "Nombre", propio: "Nombre propio", pronombre: "Pronombre", demostrativo: "Demostrativo", pregunta: "Palabra para preguntar",
    verbo: "Verbo", copula: "Verbo ser", adjetivoI: "Adjetivo en い", adjetivoNa: "Adjetivo en な", adverbio: "Adverbio", particula: "Partícula",
    conector: "Conector", numero: "Número y contador", sufijo: "Sufijo", expresion: "Expresión", otra: "Palabra" };
  const GRUPOS = { 1: "grupo 1", 2: "grupo 2", 3: "grupo 3 (irregular)" };

  // Tabla con las cuatro formas básicas: [afirmativo, negativo] en presente y en pasado
  function tablaFormas(p) {
    const f = formasDe(p).map(([forma]) => forma);
    const celdas = p.tipo === "verbo" ? [f[1], f[2], f[3], f[4]]
      : p.tipo === "adjetivoI" ? f.slice(0, 4).map((x) => x + "です")
      : p.tipo === "adjetivoNa" ? FORMAS_DESU.map(([d]) => p.jp + d)
      : p.tipo === "copula" ? f : null;
    if (!celdas) return "";
    return `<h3>Formas</h3><table class="tabla-masu"><tr><th></th><th>afirmativo</th><th>negativo</th></tr>
      <tr><th>presente</th><td lang="ja">${celdas[0]}</td><td lang="ja">${celdas[1]}</td></tr>
      <tr><th>pasado</th><td lang="ja">${celdas[2]}</td><td lang="ja">${celdas[3]}</td></tr></table>`;
  }
  // Otras frases del ejercicio donde sale la misma palabra (hasta 3, sin repetir la que tienes delante)
  let ventana = null, fraseActual = "";
  function otrasFrases(p, suelta) { // suelta: la palabra viene de una tarjeta, no de una frase
    return frasesTraducir().filter((f) => (suelta || f.lectura !== fraseActual) && f.trozos.some((t) => t.p === p)).slice(0, 3);
  }

  function abrir(t) {
    if (esKanjiSolo(t)) return FichaKanji.abrir(t.texto);
    const p = t.p;
    if (!p) return;
    if (!ventana) {
      ventana = document.createElement("dialog"); // misma ventana y mismos estilos que la ficha de kanji
      ventana.className = "fk-ventana";
      ventana.setAttribute("aria-label", "Ficha de palabra");
      document.body.appendChild(ventana);
      ventana.addEventListener("click", (e) => { if (e.target === ventana) ventana.close(); });
    }
    const kanjis = [...new Set([...(t.texto + p.kanji)].filter((c) => ES_KANJI.test(c)))].filter((c) => KANJIS.some((x) => x.k === c));
    const frases = otrasFrases(p, t.suelta);
    const cambia = t.forma && t.lectura !== p.jp; // está conjugada: se explica la forma
    // Sin dibujo en las partículas, los sufijos y las palabras repetidas (las que llevan número en el diccionario):
    // iconoDe busca por la palabra japonesa y saldría el de otra que se escribe igual (は también es «diente»)
    const dibujo = PEGADOS.includes(p.tipo) || p.clave !== p.jp ? "" : iconoDe(p.jp, p.es);
    ventana.innerHTML = `
      <div class="fk-contenido">
        <button type="button" class="fk-cerrar" aria-label="Cerrar">✕</button>
        <p class="fp-tipo"><span class="etiqueta pal-${p.tipo}">${TIPOS[p.tipo]}</span> ${GRUPOS[p.grupo] || ""}</p>
        <p class="fp-palabra" lang="ja">${furigana(t.marcado)} <button type="button" class="fk-voz" aria-label="Escuchar">🔊</button></p>
        <p class="fk-significado">${esc(p.es)}</p>
        ${dibujo}
        ${cambia ? `<p>${t.suelta ? "Forma" : "En esta frase"}: <b>${esc(t.forma)}</b>.<br>Viene de <b lang="ja">${esc(p.jp)}</b>.</p>` : ""}
        ${p.nota ? `<p>${esc(p.nota)}</p>` : ""}
        ${p.kanji ? `<p>Con kanji: <span class="fp-kanji" lang="ja">${esc(p.kanji)}</span></p>` : ""}
        ${kanjis.length ? `<div class="fila">${kanjis.map((k) => `<button type="button" class="fp-ver-kanji" data-k="${k}">Ficha de <span lang="ja">${k}</span></button>`).join("")}</div>` : ""}
        ${tablaFormas(p)}
        ${frases.length ? `<h3>${t.suelta ? "Frases" : "Otras frases"}</h3><ul class="fk-frases">${frases.map((f) =>
          `<li><span lang="ja">${html(f.trozos)}</span><br><small>${esc(f.es[0])}</small></li>`).join("")}</ul>` : ""}
      </div>`;
    ventana.querySelector(".fk-cerrar").onclick = () => ventana.close();
    ventana.querySelector(".fk-voz").onclick = () => hablar(t.lectura);
    ventana.querySelectorAll(".fp-ver-kanji").forEach((b) => { b.onclick = () => FichaKanji.abrir(b.dataset.k); });
    if (!ventana.open) ventana.showModal();
    ventana.scrollTop = 0;
  }

  return { separar, separarLibre, texto, lectura, paraVoz, coincide, html, enlazar, abrir, deTarjeta, fraseEnPantalla: (l) => { fraseActual = l; } };
})();
