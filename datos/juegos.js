// JUEGOS: el contenido de los ejercicios del menú "Juegos" (la lógica está en js/juegos.js).
//
// Los números y los contadores NO están aquí: salen de datos/resumenes.js (CONTADORES, NUMEROS), los mismos
// que se ven en Teoría → Resúmenes. Las palabras de "Las cestas" y de "La carrera del えと" salen de tus listas
// de nombres, verbos y adjetivos.

// ===================== ¿CON QUÉ LO CUENTO? =====================
// [dibujo (un emoji), japonés, español, contador, (opcional) contadores que no se ofrecen porque también valdrían]
// El contador es el "id" de datos/resumenes.js. Para añadir una cosa, copia una línea.
const COSAS_CONTAR = [
  ["✏️", "えんぴつ", "lápiz", "hon"], ["🖊️", "ペン", "bolígrafo", "hon"], ["🍌", "バナナ", "plátano", "hon"],
  ["🥕", "にんじん", "zanahoria", "hon"], ["☂️", "かさ", "paraguas", "hon"], ["🌳", "き", "árbol", "hon"], ["🕯️", "ろうそく", "vela", "hon"],
  ["📄", "かみ", "papel", "mai"], ["🎫", "きっぷ", "billete, entrada", "mai"], ["💳", "カード", "tarjeta", "mai"],
  ["🗺️", "ちず", "mapa", "mai"], ["🍘", "せんべい", "galleta de arroz", "mai", ["ko"]],
  ["📕", "ほん", "libro", "satsu"], ["📓", "ノート", "cuaderno", "satsu"], ["📖", "じしょ", "diccionario", "satsu"], ["📒", "てちょう", "agenda", "satsu"],
  ["🍎", "りんご", "manzana", "ko"], ["🥚", "たまご", "huevo", "ko"], ["🍊", "みかん", "mandarina", "ko"], ["🍑", "もも", "melocotón", "ko"],
  ["🍙", "おにぎり", "bola de arroz", "ko"], ["🍬", "あめ", "caramelo", "ko"],
  ["☕", "コーヒー", "café", "hai"], ["🍵", "おちゃ", "té", "hai"], ["🥤", "ジュース", "zumo", "hai", ["hon"]],
  ["🍜", "ラーメン", "ramen", "hai"], ["🍚", "ごはん", "arroz cocido", "hai"],
  ["🚗", "くるま", "coche", "dai"], ["📺", "テレビ", "televisión", "dai"], ["🚌", "バス", "autobús", "dai"], ["🚲", "じてんしゃ", "bicicleta", "dai"],
  ["📷", "カメラ", "cámara", "dai", ["ko"]], ["💻", "パソコン", "ordenador portátil", "dai"], ["🏍️", "バイク", "moto", "dai"],
  ["🪑", "いす", "silla", "kyaku", ["dai", "ko"]], ["🛋️", "ソファ", "sofá", "kyaku", ["dai", "ko"]],
  ["🧥", "コート", "abrigo", "chaku", ["mai"]], ["👘", "きもの", "kimono", "chaku", ["mai"]], ["👗", "ドレス", "vestido", "chaku", ["mai"]],
  ["👟", "くつ", "zapatos", "soku"], ["🧦", "くつした", "calcetines", "soku", ["mai"]],
  ["🏠", "いえ", "casa", "ken"], ["🏪", "みせ", "tienda", "ken"],
  ["🧑‍🏫", "せんせい", "profesor", "nin"], ["🧒", "こども", "niño", "nin"], ["🧑‍⚕️", "いしゃ", "médico", "nin"], ["🧑‍🍳", "りょうりにん", "cocinero", "nin"],
  ["🐈", "ねこ", "gato", "hiki"], ["🐕", "いぬ", "perro", "hiki"], ["🐟", "さかな", "pez", "hiki"], ["🐍", "へび", "serpiente", "hiki"],
  ["🐁", "ねずみ", "ratón", "hiki"], ["🦊", "きつね", "zorro", "hiki"], ["🐒", "さる", "mono", "hiki", ["tou"]],
  ["🐎", "うま", "caballo", "tou"], ["🐄", "うし", "vaca", "tou"], ["🐘", "ぞう", "elefante", "tou"], ["🐅", "とら", "tigre", "tou"],
  ["🐦", "とり", "pájaro", "wa"], ["🐇", "うさぎ", "conejo", "wa", ["hiki"]], ["🐧", "ペンギン", "pingüino", "wa"]
];

// ===================== LAS CESTAS =====================
// Palabras que no salen en "Lugares, animales, comida..." o en ある / いる porque podrían ir en dos cestas
// (たこ es un animal y también comida; un robot puede ir con ある o con いる).
const DUDOSAS_CESTAS = ["さかな", "とり", "たこ", "いか", "かに", "かい", "うし", "ムールがい", "ペット", "ロボット", "もの", "ところ",
  "レストラン", "しょくぶつ", "タクシー", "バス", "でんしゃ", "ちかてつ", "メニュー", "かみ", "はな", "した", "わたしたち", "みんな", "かぞく"];

// ===================== EL KONBINI =====================
// precio en yenes; contador = id de datos/resumenes.js
const PRODUCTOS_KONBINI = [
  { icono: "🍎", jp: "りんご", es: "manzana", precio: 120, contador: "ko" },
  { icono: "🍊", jp: "みかん", es: "mandarina", precio: 80, contador: "ko" },
  { icono: "🍙", jp: "おにぎり", es: "bola de arroz", precio: 150, contador: "ko" },
  { icono: "🥚", jp: "たまご", es: "huevo", precio: 30, contador: "ko" },
  { icono: "☕", jp: "コーヒー", es: "café", precio: 180, contador: "hai" },
  { icono: "🍜", jp: "ラーメン", es: "ramen", precio: 460, contador: "hai" },
  { icono: "🍌", jp: "バナナ", es: "plátano", precio: 60, contador: "hon" },
  { icono: "✏️", jp: "えんぴつ", es: "lápiz", precio: 90, contador: "hon" },
  { icono: "☂️", jp: "かさ", es: "paraguas", precio: 550, contador: "hon" },
  { icono: "📓", jp: "ノート", es: "cuaderno", precio: 210, contador: "satsu" },
  { icono: "🍘", jp: "せんべい", es: "galleta de arroz", precio: 50, contador: "mai" },
  { icono: "🎫", jp: "きっぷ", es: "billete, entrada", precio: 800, contador: "mai" }
];
const CLIENTES_KONBINI = ["👵", "🧑‍🎓", "👨‍🍳", "👩‍⚕️", "🧔", "👧", "🤖", "🥷", "🧑‍🚀", "👽"];

// ===================== DETECTIVE =====================
const SOSPECHOSOS = ["たなか", "やまだ", "さとう", "すずき", "さやか", "けん", "ゆき", "もり", "ももこ"];

// ===================== LA CARRERA DEL えと =====================
// En el orden del horóscopo chino: el año 2020 fue el del ratón, el 2021 el de la vaca...
const ANIMALES_ETO = [
  ["🐀", "ねずみ", "ratón"], ["🐂", "うし", "vaca"], ["🐅", "とら", "tigre"], ["🐇", "うさぎ", "conejo"],
  ["🐉", "たつ", "dragón"], ["🐍", "へび", "serpiente"], ["🐎", "うま", "caballo"], ["🐑", "ひつじ", "oveja"],
  ["🐒", "さる", "mono"], ["🐓", "とり", "gallo"], ["🐕", "いぬ", "perro"], ["🐗", "いのしし", "jabalí"]
];
