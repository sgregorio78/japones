/* PALABRAS PARA EL TEST "KANJI EXTENDIDO" (las prepara js/kanji-extendido.js).

   Casi todas las palabras con kanji del test salen solas de otros archivos: las fichas de diccionario.js y las
   tarjetas de ejemplos.js que tienen su kanji puesto. Aquí solo están las que faltaban:

   PALABRAS_EXTRA_KANJI: [con kanji, lectura, español]. Son palabras de clase que en las otras listas están solo en
     hiragana y palabras sueltas del documento de kanji del curso.
     Para añadir una, copia un trozo y cámbialo: entrará en el test cuando alguno de sus kanji esté entre los
     configurados (Configuración → Kanji).
   OTRAS_LECTURAS: otras lecturas que también valen para una palabra. No se ponen nunca como respuesta errónea.
   NO_PREGUNTAR: palabras de las otras listas que no entran en este test, como "con kanji|lectura".
   SIN_DIBUJO: palabras cuyo dibujo (iconos.js) es de otra que suena igual. */
const PALABRAS_EXTRA_KANJI = [
  // ----- Personas -----
  ["店員", "てんいん", "dependiente/a"], ["料理人", "りょうりにん", "cocinero/a"], ["社長", "しゃちょう", "presidente/a de empresa"],
  ["駅員", "えきいん", "empleado/a de estación"], ["銀行員", "ぎんこういん", "empleado/a de banco"], ["親友", "しんゆう", "mejor amigo/a"],
  ["人々", "ひとびと", "gente"], ["老人", "ろうじん", "anciano/a"], ["恋人", "こいびと", "pareja (persona amada)"], ["お祖母さん", "おばあさん", "abuela"],
  ["男の人", "おとこのひと", "hombre (persona)"], ["男性", "だんせい", "caballero, varón"], ["女性", "じょせい", "dama, mujer"],
  ["男女", "だんじょ", "hombres y mujeres, unisex"], ["父母", "ふぼ", "padre y madre"], ["専門家", "せんもんか", "especialista, experto/a"],
  // ----- Animales y comida -----
  ["子犬", "こいぬ", "cachorro"], ["親子丼", "おやこどん", "oyakodon (arroz con pollo y huevo)"], ["小豆", "あずき", "judía roja (azuki)"],
  ["月見うどん", "つきみうどん", "udon con huevo"],
  // ----- Lugares y cosas -----
  ["駐車場", "ちゅうしゃじょう", "aparcamiento"], ["田んぼ", "たんぼ", "arrozal"], ["大使館", "たいしかん", "embajada"], ["下町", "したまち", "barrio popular antiguo"],
  ["半島", "はんとう", "península"], ["赤道", "せきどう", "ecuador (línea de la Tierra)"], ["東西南北", "とうざいなんぼく", "los cuatro puntos cardinales"],
  ["自転車", "じてんしゃ", "bicicleta"], ["自動車", "じどうしゃ", "automóvil"], ["飛行機", "ひこうき", "avión"], ["腕時計", "うでどけい", "reloj de pulsera"],
  ["名刺", "めいし", "tarjeta de visita"], ["葉書", "はがき", "tarjeta postal"], ["手袋", "てぶくろ", "guantes"], ["花火", "はなび", "fuegos artificiales"],
  ["花見", "はなみ", "contemplar los cerezos en flor"], ["雨量計", "うりょうけい", "pluviómetro"], ["耳鼻科", "じびか", "otorrinolaringología"],
  // ----- Estudio y otras -----
  ["数学", "すうがく", "matemáticas"], ["学期", "がっき", "semestre, periodo del curso"], ["言葉", "ことば", "palabra, lenguaje"], ["早口", "はやくち", "hablar deprisa"],
  ["片仮名", "かたかな", "katakana"], ["目的", "もくてき", "objetivo, finalidad"], ["勇気", "ゆうき", "valentía"], ["電子", "でんし", "electrón, electrónico"],
  ["空白", "くうはく", "espacio en blanco"], ["赤字", "あかじ", "números rojos, déficit"], ["売買", "ばいばい", "compraventa"], ["半円", "はんえん", "semicírculo"],
  ["合気道", "あいきどう", "aikido"], ["弓道", "きゅうどう", "tiro con arco japonés"], ["柔道", "じゅうどう", "judo"],
  ["十二支", "じゅうにし", "los doce animales del horóscopo chino"], ["午年", "うまどし", "año del caballo"],
  // ----- Adjetivos, adverbios y verbos -----
  ["大切", "たいせつ", "importante, valioso"], ["大変", "たいへん", "duro, grave; muy"], ["大丈夫", "だいじょうぶ", "sin problemas, tranquilo"],
  ["立派", "りっぱ", "espléndido, magnífico"], ["大抵", "たいてい", "generalmente, por lo común"], ["手伝う", "てつだう", "ayudar, echar una mano"],
  // ----- Tiempo -----
  ["曜日", "ようび", "día de la semana"], ["明後日", "あさって", "pasado mañana"], ["一昨日", "おととい", "anteayer"],
  ["一昨年", "おととし", "hace dos años, el año antepasado"], ["再来年", "さらいねん", "dentro de dos años"],
  ["一月", "いちがつ", "enero"], ["二月", "にがつ", "febrero"], ["三月", "さんがつ", "marzo"], ["六月", "ろくがつ", "junio"], ["七月", "しちがつ", "julio"],
  ["八月", "はちがつ", "agosto"], ["十月", "じゅうがつ", "octubre"], ["十一月", "じゅういちがつ", "noviembre"], ["十二月", "じゅうにがつ", "diciembre"],
  // ----- Números y contadores con lectura especial -----
  ["六百", "ろっぴゃく", "seiscientos"], ["八百", "はっぴゃく", "ochocientos"], ["三千", "さんぜん", "tres mil"], ["八千", "はっせん", "ocho mil"],
  ["一個", "いっこ", "uno (cosa pequeña)"], ["一本", "いっぽん", "uno (objeto alargado)"], ["一分", "いっぷん", "un minuto"],
  ["一回", "いっかい", "una vez"], ["一才", "いっさい", "un año (edad)"], ["八才", "はっさい", "ocho años (edad)"]
];

const OTRAS_LECTURAS = {
  今日: ["こんにち"], 明日: ["あす", "みょうにち"], 昨日: ["さくじつ"], 今朝: ["こんちょう"], 今年: ["こんねん"], 明後日: ["みょうごにち"],
  一昨日: ["いっさくじつ"], 一昨年: ["いっさくねん"], 毎月: ["まいつき"], 毎年: ["まいとし"], 一日: ["いちじつ"], 一月: ["いちげつ"],
  七人: ["しちにん"], 九人: ["くにん"], 十人: ["とにん"], 七時: ["ななじ"], 七月: ["なながつ"], 七匹: ["しちひき"], 十匹: ["じっぴき"], 十分: ["じっぷん", "じゅうぶん"],
  二十分: ["にじっぷん"], 五十才: ["ごじっさい"], 八十才: ["はちじっさい"], 二十歳: ["にじゅっさい", "にじっさい"], 四匹: ["よんぴき", "しひき"],
  何人: ["なにじん", "なんびと"], 日本: ["にっぽん"], 日本人: ["にっぽんじん"], 日本語: ["にっぽんご"], 行く: ["ゆく"], 入る: ["いる"], 入れる: ["はいれる"],
  上手: ["うわて", "かみて"], 下手: ["したて", "しもて"], 大人: ["たいじん", "だいにん"], 人気: ["ひとけ", "じんき"], 一人: ["いちにん"], 二人: ["ににん"],
  父母: ["ちちはは"], 男女: ["なんにょ"], 茶道: ["ちゃどう"], 大勢: ["たいせい"], 生魚: ["せいぎょ"], 青空: ["せいくう"], 小豆: ["しょうず"],
  大雨: ["たいう"], 一時: ["いっとき", "ひととき"], 一日中: ["いちにちちゅう"], 水田: ["みずた"], 上田: ["うえた"], 山田: ["やまた"], 高田: ["たかた"]
};

const NO_PREGUNTAR = [
  "六つ|むつ",        // lo normal es むっつ
  "七人|しちにん",    // se pregunta con ななにん, que dice lo mismo
  "歩いて|あるいて",  // es una forma de 歩く
  "ヶ月|かげつ"       // se pregunta en 三か月
];

const SIN_DIBUJO = ["学期"]; // el dibujo de がっき es el de 楽器, instrumento musical
