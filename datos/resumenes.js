// RESÚMENES: los datos de Teoría → Resúmenes (las fichas las dibuja js/resumenes.js).
//
// Aquí solo está el contenido. Tiene tres partes:
//   1. CONTADORES: cada contador con sus lecturas del 1 al 10.
//   2. NUMEROS: cada número con sus lecturas y las palabras sueltas donde aparece.
//   3. numeroEnKana / numeroEnKanji: escriben cualquier cifra (365 → さんびゃくろくじゅうご / 三百六十五).
//
// Las fichas de los números se rellenan solas a partir de CONTADORES: si añades un contador, aparece
// también en la ficha del 1, del 2, del 3... No hay que escribir nada dos veces.
//
// Fuentes: los apuntes de clase y, para completar las tablas, los PDF del curso "CONTADORES ESPECÍFICOS",
// "TABLAS DE CONTADORES_ANEXO" y "GRAMÁTICA BÁSICA". Lo que no salía en ellos (円, 番, 年, 時間, ヶ月 del 1 al 10
// y algunas segundas lecturas) son las lecturas habituales.

// ===================== 1. CONTADORES =====================
// Para añadir uno, copia un bloque { ... } y cambia sus datos:
//   id:        nombre corto y único, sin espacios
//   kanji:     cómo se escribe detrás del número (一本 → "本")      kana: cómo se lee (sin cambios de sonido)
//   para:      qué cuenta      icono: un emoji      grupo: uno de GRUPOS_CONTADORES
//   pregunta:  cómo se pregunta "¿cuántos?"
//   lecturas:  las 10 primeras, en orden. Si hay dos válidas van separadas por / y primero la más habitual.
//              La app marca sola en naranja las que cambian (las que no son "número normal + contador").
//   mas:       (opcional) otras que hay que saber, de más de 10: [cifra, kanji, lectura]
//   nota:      (opcional) una aclaración      ejemplos: (opcional) [frase, traducción]
const GRUPOS_CONTADORES = ["Cosas", "Personas y animales", "Tiempo", "Edad, dinero, orden y veces"];

const CONTADORES = [
  // ----- Cosas -----
  { id: "tsu", kanji: "つ", kana: "つ", icono: "🔢", grupo: "Cosas", para: "cosas en general (contador genérico)", pregunta: "いくつ",
    lecturas: ["ひとつ", "ふたつ", "みっつ", "よっつ", "いつつ", "むっつ", "ななつ", "やっつ", "ここのつ", "とお"],
    nota: "Usa la lectura japonesa de los números. El 10 (とお) no lleva つ. Sirve cuando no sabes qué contador toca.",
    ejemplos: [["りんごがいつつあります。", "Hay 5 manzanas."], ["ひとつのかばんがあります。", "Hay una mochila."]] },
  { id: "ko", kanji: "個", kana: "こ", icono: "🍎", grupo: "Cosas", para: "cosas pequeñas que caben en la mano: manzanas, huevos, caramelos, llaves", pregunta: "なんこ",
    lecturas: ["いっこ", "にこ", "さんこ", "よんこ", "ごこ", "ろっこ", "ななこ", "はっこ", "きゅうこ", "じゅっこ"],
    ejemplos: [["いっこのりんごがあります。", "Hay una manzana."]] },
  { id: "mai", kanji: "枚", kana: "まい", icono: "📄", grupo: "Cosas", para: "cosas planas y finas: papel, billetes, tarjetas, sellos", pregunta: "なんまい",
    lecturas: ["いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい/しちまい", "はちまい", "きゅうまい", "じゅうまい"],
    nota: "Es de los fáciles: nunca cambia el sonido.",
    ejemplos: [["ろくまいのきってがあります。", "Hay 6 sellos."]] },
  { id: "hon", kanji: "本", kana: "ほん", icono: "✏️", grupo: "Cosas", para: "cosas alargadas y finas: lápices, bolis, plátanos, zanahorias", pregunta: "なんぼん",
    lecturas: ["いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん/しちほん", "はっぽん", "きゅうほん", "じゅっぽん"],
    nota: "ぽん con 1, 6, 8 y 10; ぼん con 3 y en la pregunta. No es el contador de los libros: ese es さつ." },
  { id: "satsu", kanji: "冊", kana: "さつ", icono: "📚", grupo: "Cosas", para: "libros, cuadernos, revistas, diccionarios, agendas", pregunta: "なんさつ",
    lecturas: ["いっさつ", "にさつ", "さんさつ", "よんさつ", "ごさつ", "ろくさつ", "ななさつ", "はっさつ", "きゅうさつ", "じゅっさつ"],
    ejemplos: [["さんさつのほんがあります。", "Hay 3 libros."], ["ごさつのノートがあります。", "Hay 5 cuadernos."]] },
  { id: "hai", kanji: "杯", kana: "はい", icono: "🥤", grupo: "Cosas", para: "recipientes de comida o bebida: vasos, tazas, cuencos", pregunta: "なんばい",
    lecturas: ["いっぱい", "にはい", "さんばい", "よんはい", "ごはい", "ろっぱい", "ななはい", "はっぱい", "きゅうはい", "じゅっぱい"],
    nota: "Cambia igual que ほん y ひき: ぱい con 1, 6, 8 y 10; ばい con 3." },
  { id: "dai", kanji: "台", kana: "だい", icono: "🚗", grupo: "Cosas", para: "máquinas, electrodomésticos y vehículos", pregunta: "なんだい",
    lecturas: ["いちだい", "にだい", "さんだい", "よんだい", "ごだい", "ろくだい", "ななだい/しちだい", "はちだい", "きゅうだい", "じゅうだい"],
    nota: "Es de los fáciles: nunca cambia el sonido.",
    ejemplos: [["にだいのくるまがあります。", "Hay 2 coches."]] },
  { id: "kyaku", kanji: "脚", kana: "きゃく", icono: "🪑", grupo: "Cosas", para: "muebles con patas: sillas, sofás", pregunta: "なんきゃく",
    lecturas: ["いっきゃく", "にきゃく", "さんきゃく", "よんきゃく", "ごきゃく", "ろっきゃく", "ななきゃく", "はちきゃく/はっきゃく", "きゅうきゃく", "じゅっきゃく"] },
  { id: "chaku", kanji: "着", kana: "ちゃく", icono: "👕", grupo: "Cosas", para: "prendas de ropa", pregunta: "なんちゃく",
    lecturas: ["いっちゃく", "にちゃく", "さんちゃく", "よんちゃく", "ごちゃく", "ろくちゃく", "ななちゃく", "はっちゃく", "きゅうちゃく", "じゅっちゃく"] },
  { id: "soku", kanji: "足", kana: "そく", icono: "👟", grupo: "Cosas", para: "pares de zapatos o calcetines", pregunta: "なんぞく",
    lecturas: ["いっそく", "にそく", "さんぞく/さんそく", "よんそく", "ごそく", "ろくそく", "ななそく", "はっそく", "きゅうそく", "じゅっそく"],
    nota: "En el 3, la tabla de clase pone さんぞく y el anexo, さんそく.",
    ejemplos: [["いっそくのくつがあります。", "Hay un par de zapatos."]] },
  { id: "ken", kanji: "軒", kana: "けん", icono: "🏠", grupo: "Cosas", para: "casas y edificios completos", pregunta: "なんげん",
    lecturas: ["いっけん", "にけん", "さんげん/さんけん", "よんけん", "ごけん", "ろっけん", "ななけん", "はっけん", "きゅうけん", "じゅっけん"],
    nota: "En el 3, la tabla de clase pone さんげん y el anexo, さんけん." },
  { id: "kai-planta", kanji: "階", kana: "かい", icono: "🏢", grupo: "Cosas", para: "plantas de un edificio", pregunta: "なんがい",
    lecturas: ["いっかい", "にかい", "さんがい", "よんかい", "ごかい", "ろっかい", "ななかい/しちかい", "はっかい", "きゅうかい", "じゅっかい"],
    nota: "いっかい es la planta calle. Se distingue de 回 (veces) en el 3: さんがい = tercera planta, さんかい = tres veces." },

  // ----- Personas y animales -----
  { id: "nin", kanji: "人", kana: "にん", icono: "🧑", grupo: "Personas y animales", para: "personas", pregunta: "なんにん",
    lecturas: ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "しちにん/ななにん", "はちにん", "きゅうにん", "じゅうにん"],
    mas: [[11, "十一人", "じゅういちにん"]],
    nota: "Solo 1 y 2 son especiales. En el 11 ya no: じゅういちにん.",
    ejemplos: [["クラスにがくせいが五人(ごにん)います。", "En clase hay 5 estudiantes."], ["三人(さんにん)のこどもがいます。", "Hay 3 niños."]] },
  { id: "hiki", kanji: "匹", kana: "ひき", icono: "🐈", grupo: "Personas y animales", para: "animales pequeños: perros, gatos, peces, insectos", pregunta: "なんびき",
    lecturas: ["いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき/しちひき", "はっぴき", "きゅうひき", "じゅっぴき"],
    nota: "ぴき con 1, 6, 8 y 10; びき con 3 y en la pregunta.",
    ejemplos: [["いっぴきのねこがいます。", "Hay un gato."]] },
  { id: "tou", kanji: "頭", kana: "とう", icono: "🐘", grupo: "Personas y animales", para: "animales grandes: caballos, vacas, elefantes", pregunta: "なんとう",
    lecturas: ["いっとう", "にとう", "さんとう", "よんとう", "ごとう", "ろくとう", "ななとう/しちとう", "はっとう", "きゅうとう", "じゅっとう"] },
  { id: "wa", kanji: "羽", kana: "わ", icono: "🐦", grupo: "Personas y animales", para: "pájaros y conejos", pregunta: "なんわ",
    lecturas: ["いちわ", "にわ", "さんわ", "よんわ", "ごわ", "ろくわ", "ななわ/しちわ", "はちわ", "きゅうわ", "じゅうわ"],
    nota: "羽 es «ala, pluma». Una teoría dice que los conejos se cuentan así porque sus orejas recuerdan a unas alas.",
    ejemplos: [["ごわのうさぎがいます。", "Hay 5 conejos."]] },

  // ----- Tiempo -----
  { id: "ji", kanji: "時", kana: "じ", icono: "🕐", grupo: "Tiempo", para: "la hora del reloj", pregunta: "なんじ",
    lecturas: ["いちじ", "にじ", "さんじ", "よじ", "ごじ", "ろくじ", "しちじ", "はちじ", "くじ", "じゅうじ"],
    mas: [[11, "十一時", "じゅういちじ"], [12, "十二時", "じゅうにじ"]],
    nota: "Ojo con 4, 7 y 9. «Y media» es はん: しちじはん = 7:30.",
    ejemplos: [["わたしは7じにおきます。", "Me levanto a las 7."]] },
  { id: "fun", kanji: "分", kana: "ふん", icono: "⏱️", grupo: "Tiempo", para: "minutos", pregunta: "なんぷん",
    lecturas: ["いっぷん", "にふん", "さんぷん", "よんぷん/よんふん", "ごふん", "ろっぷん", "ななふん", "はっぷん/はちふん", "きゅうふん", "じゅっぷん"],
    mas: [[15, "十五分", "じゅうごふん"], [20, "二十分", "にじゅっぷん"], [30, "三十分", "さんじゅっぷん"]],
    nota: "Todos los que acaban en 0 terminan en じゅっぷん. En el 4, el anexo del curso pone よんふん; lo más habitual es よんぷん.",
    ejemplos: [["うちからだいがくまで二十分(にじゅっぷん)です。", "Hay 20 minutos desde mi casa a la universidad."]] },
  { id: "jikan", kanji: "時間", kana: "じかん", icono: "⏳", grupo: "Tiempo", para: "horas de duración", pregunta: "なんじかん",
    lecturas: ["いちじかん", "にじかん", "さんじかん", "よじかん", "ごじかん", "ろくじかん", "しちじかん/ななじかん", "はちじかん", "くじかん", "じゅうじかん"],
    nota: "いちじ es la una; いちじかん es una hora de duración.",
    ejemplos: [["いちじかんぐらい", "Una hora más o menos."]] },
  { id: "nichi", kanji: "日", kana: "にち", icono: "📅", grupo: "Tiempo", para: "días del mes", pregunta: "なんにち",
    lecturas: ["ついたち", "ふつか", "みっか", "よっか", "いつか", "むいか", "なのか", "ようか", "ここのか", "とおか"],
    mas: [[11, "十一日", "じゅういちにち"], [14, "十四日", "じゅうよっか"], [17, "十七日", "じゅうしちにち"], [19, "十九日", "じゅうくにち"],
      [20, "二十日", "はつか"], [24, "二十四日", "にじゅうよっか"]],
    nota: "Del 1 al 10 hay que aprenderlos. Del 11 al 31 es número + にち, menos 14, 20 y 24. En 17, 19, 27 y 29 se usan しち y く.",
    ejemplos: [["今日(きょう)は五日(いつか)です。", "Hoy es día 5."]] },
  { id: "gatsu", kanji: "月", kana: "がつ", icono: "🗓️", grupo: "Tiempo", para: "los meses del año", pregunta: "なんがつ",
    lecturas: ["いちがつ", "にがつ", "さんがつ", "しがつ", "ごがつ", "ろくがつ", "しちがつ", "はちがつ", "くがつ", "じゅうがつ"],
    mas: [[11, "十一月", "じゅういちがつ"], [12, "十二月", "じゅうにがつ"]],
    nota: "Ojo con abril (しがつ), julio (しちがつ) y septiembre (くがつ).",
    ejemplos: [["九月(くがつ)の月(つき)はとてもきれいです。", "La luna de septiembre es muy bonita."]] },
  { id: "kagetsu", kanji: "ヶ月", kana: "かげつ", icono: "🌙", grupo: "Tiempo", para: "meses de duración", pregunta: "なんかげつ",
    lecturas: ["いっかげつ", "にかげつ", "さんかげつ", "よんかげつ", "ごかげつ", "ろっかげつ", "ななかげつ", "はっかげつ/はちかげつ", "きゅうかげつ", "じゅっかげつ"],
    nota: "La ヶ también se escribe ケ, カ o か, pero siempre se lee か. いちがつ es enero; いっかげつ es un mes de duración." },
  { id: "nen", kanji: "年", kana: "ねん", icono: "🎍", grupo: "Tiempo", para: "años (no de edad)", pregunta: "なんねん",
    lecturas: ["いちねん", "にねん", "さんねん", "よねん", "ごねん", "ろくねん", "ななねん/しちねん", "はちねん", "きゅうねん", "じゅうねん"],
    ejemplos: [["二年前(にねんまえ)大学(だいがく)をそつぎょうしました。", "Me gradué en la universidad hace dos años."]] },

  // ----- Edad, dinero, orden y veces -----
  { id: "sai", kanji: "歳", kana: "さい", icono: "🎂", grupo: "Edad, dinero, orden y veces", para: "la edad (también se escribe 才)", pregunta: "なんさい",
    lecturas: ["いっさい", "にさい", "さんさい", "よんさい", "ごさい", "ろくさい", "ななさい", "はっさい", "きゅうさい", "じゅっさい/じっさい"],
    mas: [[20, "二十歳", "はたち"]],
    nota: "20 años es はたち, sin さい. Para preguntar con más respeto: おいくつですか。",
    ejemplos: [["いもうとは六才(ろくさい)です。", "Mi hermana pequeña tiene 6 años."]] },
  { id: "en", kanji: "円", kana: "えん", icono: "💴", grupo: "Edad, dinero, orden y veces", para: "yenes", pregunta: "いくら",
    lecturas: ["いちえん", "にえん", "さんえん", "よえん/よんえん", "ごえん", "ろくえん", "ななえん", "はちえん", "きゅうえん", "じゅうえん"],
    mas: [[100, "百円", "ひゃくえん"], [1000, "千円", "せんえん"], [10000, "一万円", "いちまんえん"]],
    nota: "Para preguntar un precio no se usa なんえん sino いくら.",
    ejemplos: [["九千円(きゅうせんえん)です。", "Son 9000 yenes."]] },
  { id: "ban", kanji: "番", kana: "ばん", icono: "🥇", grupo: "Edad, dinero, orden y veces", para: "el orden o el turno: el n.º 1, el n.º 2...", pregunta: "なんばん",
    lecturas: ["いちばん", "にばん", "さんばん", "よんばん", "ごばん", "ろくばん", "ななばん", "はちばん", "きゅうばん", "じゅうばん"],
    nota: "いちばん significa también «el más...»." },
  { id: "kai-vez", kanji: "回", kana: "かい", icono: "🔁", grupo: "Edad, dinero, orden y veces", para: "número de veces", pregunta: "なんかい",
    lecturas: ["いっかい", "にかい", "さんかい", "よんかい", "ごかい", "ろっかい", "ななかい/しちかい", "はっかい", "きゅうかい", "じゅっかい"],
    nota: "Casi igual que 階 (plantas), pero el 3 no cambia: さんかい." },
  { id: "do", kanji: "度", kana: "ど", icono: "🔂", grupo: "Edad, dinero, orden y veces", para: "número de veces o de sucesos", pregunta: "なんど",
    lecturas: ["いちど", "にど", "さんど", "よんど", "ごど", "ろくど", "ななど/しちど", "はちど", "きゅうど", "じゅうど"] }
];

// ===================== 2. NÚMEROS =====================
//   n: el número    kanji: cómo se escribe    lecturas: cómo se lee al contar (primero la más habitual)
//   kun: (opcional) la raíz de la lectura japonesa, la de ひとつ, ふたつ...
//   cifras: números más grandes donde aparece (la lectura la calcula numeroEnKana)
//   nota: (opcional) cuándo se usa cada lectura
//   palabras: otras palabras donde sale, que no son contadores: [kanji, lectura, español]
const NUMEROS = [
  { n: 0, kanji: "〇", lecturas: ["ゼロ", "れい"], cifras: [], palabras: [],
    nota: "〇 es la forma simplificada; el kanji es 零 (れい). Se usa al escribir los años cifra a cifra: 二〇二六年 (にせんにじゅうろくねん)." },
  { n: 1, kanji: "一", lecturas: ["いち"], kun: "ひと", cifras: [11, 10000, 100000000],
    nota: "Delante de muchos contadores se acorta en いっ (いっぽん, いっさつ). Ni 10, ni 100, ni 1000 llevan 一 delante, pero 10.000 sí.",
    palabras: [["一番", "いちばん", "el más..., el número 1"], ["一日", "いちにち", "un día entero (ついたち es el día 1)"],
      ["一日中", "いちにちじゅう", "todo el día"], ["一月", "ひとつき", "un mes de duración (いちがつ es enero)"], ["一緒", "いっしょ", "junto"]] },
  { n: 2, kanji: "二", lecturas: ["に"], kun: "ふた", cifras: [12, 20, 200, 2000, 20000],
    nota: "Es muy regular: solo cambia en ふたつ, ふたり, ふつか, はつか y はたち.",
    palabras: [["二分の一", "にぶんのいち", "un medio (1/2)"]] },
  { n: 3, kanji: "三", lecturas: ["さん"], kun: "み", cifras: [13, 30, 300, 3000, 30000],
    nota: "El número no cambia, pero a veces hace sonar distinto lo que va detrás: さんびゃく, さんぜん, さんぼん, さんびき.",
    palabras: [["三百六十五日", "さんびゃくろくじゅうごにち", "365 días"]] },
  { n: 4, kanji: "四", lecturas: ["よん", "し"], kun: "よ", cifras: [14, 40, 400, 4000, 40000],
    nota: "Lo normal es よん. Es よ en よじ, よにん, よねん y よえん, y し en しがつ (abril).", palabras: [] },
  { n: 5, kanji: "五", lecturas: ["ご"], kun: "いつ", cifras: [15, 50, 500, 5000, 50000],
    nota: "El más fácil: siempre ご, menos en いつつ y いつか (día 5).", palabras: [] },
  { n: 6, kanji: "六", lecturas: ["ろく"], kun: "む", cifras: [16, 60, 600, 6000, 60000],
    nota: "Se acorta en ろっ delante de k, h y p: ろっこ, ろっぽん, ろっぴゃく.", palabras: [] },
  { n: 7, kanji: "七", lecturas: ["なな", "しち"], kun: "なな", cifras: [17, 70, 700, 7000, 70000],
    nota: "Lo normal es なな. Es しち en しちじ (las 7), しちがつ (julio) y しちにん.", palabras: [] },
  { n: 8, kanji: "八", lecturas: ["はち"], kun: "や", cifras: [18, 80, 800, 8000, 80000],
    nota: "Se acorta en はっ delante de muchos contadores: はっさい, はっぽん, はっぴゃく, はっせん.",
    palabras: [["八百屋", "やおや", "verdulería"]] },
  { n: 9, kanji: "九", lecturas: ["きゅう", "く"], kun: "ここの", cifras: [19, 90, 900, 9000, 90000],
    nota: "Lo normal es きゅう. Es く en くじ (las 9), くじかん, くがつ (septiembre) y じゅうくにち (día 19).", palabras: [] },
  { n: 10, kanji: "十", lecturas: ["じゅう"], kun: "とお", cifras: [11, 20, 30, 40, 50, 60, 70, 80, 90, 100000],
    nota: "Se acorta en じゅっ delante de muchos contadores (じゅっこ, じゅっぷん). También existe じっ, más formal: じっさい.",
    palabras: [["十二支", "じゅうにし", "los 12 animales del zodiaco"]] },
  { n: 100, kanji: "百", lecturas: ["ひゃく"], cifras: [200, 300, 400, 500, 600, 700, 800, 900, 1000000],
    nota: "Cambian 300, 600 y 800. No lleva 一 delante.", palabras: [["百人", "ひゃくにん", "100 personas"], ["百円", "ひゃくえん", "100 yenes"]] },
  { n: 1000, kanji: "千", lecturas: ["せん"], cifras: [2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000],
    nota: "Cambian 3000 y 8000. No lleva 一 delante.", palabras: [["千円", "せんえん", "1000 yenes"]] },
  { n: 10000, kanji: "万", lecturas: ["まん"], cifras: [10000, 20000, 30000, 100000, 1000000],
    nota: "Nunca va solo: 10.000 es いちまん. En japonés se agrupa de cuatro en cuatro ceros: 100.000 son «diez 万».",
    palabras: [["一万円", "いちまんえん", "10.000 yenes"], ["百万円", "ひゃくまんえん", "un millón de yenes"], ["万年筆", "まんねんひつ", "pluma estilográfica"]] },
  { n: 100000000, kanji: "億", lecturas: ["おく"], cifras: [100000000, 200000000],
    nota: "Cien millones. Tampoco va solo: いちおく.", palabras: [["一億円", "いちおくえん", "cien millones de yenes"]] }
];

// ===================== 3. ESCRIBIR CUALQUIER CIFRA =====================
const UNIDADES_KANA = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
const UNIDADES_KANJI = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
// Las centenas y los millares que cambian de sonido
const CENTENAS_RARAS = { 1: "ひゃく", 3: "さんびゃく", 6: "ろっぴゃく", 8: "はっぴゃく" };
const MILLARES_RAROS = { 1: "せん", 3: "さんぜん", 8: "はっせん" };

// Separa un número de hasta 4 cifras en millares, centenas, decenas y unidades: 365 → [0, 3, 6, 5]
const cuatroCifras = (n) => [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
function grupoEnKana(n) {
  const [m, c, d, u] = cuatroCifras(n);
  return (m ? MILLARES_RAROS[m] || UNIDADES_KANA[m] + "せん" : "")
    + (c ? CENTENAS_RARAS[c] || UNIDADES_KANA[c] + "ひゃく" : "")
    + (d ? (d === 1 ? "" : UNIDADES_KANA[d]) + "じゅう" : "") + UNIDADES_KANA[u];
}
function grupoEnKanji(n) {
  const [m, c, d, u] = cuatroCifras(n);
  const con = (x, signo) => (x ? (x === 1 ? "" : UNIDADES_KANJI[x]) + signo : ""); // el 1 no se escribe: 百, no 一百
  return con(m, "千") + con(c, "百") + con(d, "十") + UNIDADES_KANJI[u];
}
// En japonés se agrupa de 4 en 4 cifras: 億 (cien millones), 万 (diez mil) y el resto. Vale de 0 a 999.999.999.999.
function numeroEnKana(n) {
  if (n === 0) return "ゼロ";
  const oku = Math.floor(n / 1e8), man = Math.floor(n / 1e4) % 1e4;
  // 1000 solo es せん, pero delante de 万 y 億 se dice いっせん (いっせんまん)
  const delante = (x) => (Math.floor(x / 1000) === 1 ? "いっ" : "") + grupoEnKana(x);
  return (oku ? delante(oku) + "おく" : "") + (man ? delante(man) + "まん" : "") + grupoEnKana(n % 1e4);
}
function numeroEnKanji(n) {
  if (n === 0) return "〇";
  const oku = Math.floor(n / 1e8), man = Math.floor(n / 1e4) % 1e4;
  const delante = (x) => (Math.floor(x / 1000) === 1 ? "一" : "") + grupoEnKanji(x);
  return (oku ? delante(oku) + "億" : "") + (man ? delante(man) + "万" : "") + grupoEnKanji(n % 1e4);
}
