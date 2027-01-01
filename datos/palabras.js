// NOMBRES Y VERBOS VISTOS EN CLASE (y sus generadores de frases)
//
// Este archivo tiene tres partes:
//   1. NOMBRES_CLASE: los sustantivos de los apuntes, por grupos, con su traducción.
//   2. VERBOS_CLASE: los verbos de los apuntes, con su raíz (la forma ます sin ます) y su grupo.
//   3. generarNombres y generarVerbos: crean ejercicios de huecos (como adjetivos.js) para
//      "Frases con nombres" y "Frases con verbos".
// app.js usa estas listas en los grupos de menú "Nombres" y "Verbos", y en Test, Tarjetas y Unir.

// ===================== 1. NOMBRES =====================
// [grupo, [[japonés, español], ...]]. El grupo sirve para ordenar la lista de "Elegir nombres".
// Cuando una palabra tiene dos significados (はな: nariz y flor), sale dos veces con su aclaración.
const NOMBRES_CLASE = [
  ["Personas y familia", [
    ["がくせい", "estudiante"], ["せんせい", "profesor"], ["きょうし", "profesor (de profesión)"], ["いしゃ", "médico"],
    ["べんごし", "abogado"], ["かんごし", "enfermero"], ["かいしゃいん", "oficinista"], ["てんいん", "dependiente"],
    ["りょうりにん", "cocinero"], ["しゃちょう", "presidente de empresa"], ["えきいん", "empleado de estación"],
    ["アナウンサー", "presentador"], ["かしゅ", "cantante"], ["ボランティア", "voluntario"], ["ユーザー", "usuario"],
    ["ママ", "mamá"], ["パパ", "papá"], ["ベビー", "bebé"], ["かた", "persona (formal)"], ["みんな", "todos"],
    ["ともだち", "amigo"], ["ゆうじん", "amigo (formal)"], ["しんゆう", "mejor amigo"], ["ひと", "persona"], ["ひとびと", "gente"],
    ["おとうさん", "padre"], ["おかあさん", "madre"], ["おじいさん", "abuelo"], ["おばあさん", "abuela"],
    ["おじさん", "tío"], ["おばさん", "tía"], ["おねえさん", "hermana mayor (de otro)"], ["あに", "hermano mayor (mío)"],
    ["あね", "hermana mayor (mía)"], ["いもうと", "hermana pequeña"], ["むすこ", "hijo"], ["むすめ", "hija"],
    ["こども", "niño"], ["おんなのこ", "niña"], ["おんな", "mujer"], ["おとこ", "hombre"], ["ろうじん", "anciano"],
    ["かぞく", "familia"], ["わたし", "yo"], ["わたしたち", "nosotros"], ["あなた", "tú, usted"], ["きみ", "tú (informal)"],
    ["かれ", "él"], ["かのじょ", "ella"], ["こいびと", "pareja (persona amada)"], ["おや", "padres"],
    ["ちょうなん", "primer hijo varón"], ["おとこのひと", "hombre (persona)"], ["おんなのひと", "mujer (persona)"],
    ["だんせい", "caballero"], ["じょせい", "dama"], ["おうさま", "rey (con respeto)"], ["おうじ", "príncipe"]]],
  ["Cuerpo", [
    ["かお", "cara"], ["て", "mano"], ["くち", "boca"], ["した", "lengua"], ["こし", "cintura"], ["はな", "nariz"],
    ["め", "ojo"], ["ひざ", "rodilla"], ["あし", "pie, pierna"], ["こころ", "corazón (sentimientos)"],
    ["しんぞう", "corazón (órgano)"], ["あたま", "cabeza"], ["かみ", "pelo"], ["みみ", "oreja"], ["おなか", "barriga"],
    ["こえ", "voz"], ["せ", "estatura"]]],
  ["Animales", [
    ["どうぶつ", "animal"], ["ペット", "mascota"], ["いぬ", "perro"], ["ねこ", "gato"], ["こねこ", "gatito"],
    ["とり", "pájaro"], ["さかな", "pez, pescado"], ["きんぎょ", "pez dorado"], ["たこ", "pulpo"], ["いか", "calamar"],
    ["かに", "cangrejo"], ["かい", "concha, marisco"], ["へび", "serpiente"], ["ぞう", "elefante"], ["たぬき", "tanuki (mapache japonés)"],
    ["きつね", "zorro"], ["うま", "caballo"], ["うさぎ", "conejo"], ["とら", "tigre"], ["わに", "cocodrilo"],
    ["うし", "vaca"], ["ねずみ", "ratón"], ["たつ", "dragón"], ["さる", "mono (animal)"], ["ひつじ", "oveja"],
    ["いのしし", "jabalí"], ["こいぬ", "cachorro"]]],
  ["Comida y bebida", [
    ["たべもの", "comida"], ["のみもの", "bebida"], ["りょうり", "cocina (platos)"], ["ごはん", "arroz cocido"],
    ["こめ", "arroz (grano)"], ["すし", "sushi"], ["てっかまき", "rollito de atún"], ["たこやき", "takoyaki"],
    ["うどん", "udon"], ["ラーメン", "ramen"], ["めん", "fideos"], ["ぎょうざ", "gyoza"], ["にく", "carne"],
    ["たまご", "huevo"], ["やさい", "verdura"], ["なす", "berenjena"], ["こんぶ", "alga kombu"], ["わかめ", "alga wakame"],
    ["だし", "caldo dashi"], ["しお", "sal"], ["わさび", "wasabi"], ["こうじ", "koji (fermento)"], ["あずき", "judía roja (azuki)"],
    ["うめぼし", "ciruela encurtida"], ["おかし", "dulces"], ["せんべい", "galleta de arroz"], ["おだんご", "dango (bolitas dulces)"],
    ["もち", "mochi (pastel de arroz)"], ["おやつ", "merienda"], ["デザート", "postre"], ["ケーキ", "tarta"],
    ["アップルパイ", "tarta de manzana"], ["アイス", "helado"], ["ヨーグルト", "yogur"], ["チーズ", "queso"],
    ["りんご", "manzana"], ["みかん", "mandarina"], ["もも", "melocotón"], ["すいか", "sandía"], ["ココナッツ", "coco"],
    ["パスタ", "pasta"], ["ペスト", "pesto"], ["ソース", "salsa"], ["フライドポテト", "patatas fritas"],
    ["ムールがい", "mejillón"], ["みず", "agua"], ["おゆ", "agua caliente"], ["ちゃ", "té"], ["ウーロンちゃ", "té oolong"],
    ["ジュース", "zumo"], ["ドリンク", "refresco"], ["ココア", "cacao"], ["ホットココア", "chocolate caliente"],
    ["アイスコーヒー", "café con hielo"], ["おさけ", "sake, alcohol"], ["ウイスキー", "whisky"],
    ["おやこどん", "oyakodon (arroz con pollo y huevo)"], ["メニュー", "carta (menú)"], ["セット", "menú (combinado)"], ["たんぴん", "plato suelto"]]],
  ["Lugares", [
    ["ところ", "lugar"], ["いえ", "casa"], ["うち", "mi casa"], ["へや", "habitación"], ["げんかん", "recibidor"],
    ["おてあらい", "servicio (lavabo)"], ["トイレ", "váter"], ["けしょうしつ", "aseo"], ["いりぐち", "entrada"], ["でぐち", "salida"],
    ["まち", "ciudad"], ["みち", "calle, camino"], ["えき", "estación"], ["くうこう", "aeropuerto"], ["こうえん", "parque"],
    ["がっこう", "escuela"], ["こうこう", "instituto"], ["だいがく", "universidad"], ["きょうしつ", "aula"],
    ["としょかん", "biblioteca"], ["しょくどう", "comedor"], ["きっさてん", "cafetería"], ["レストラン", "restaurante"],
    ["バー", "bar"], ["みせ", "tienda"], ["コンビニ", "tienda 24 horas"], ["ほんや", "librería"], ["くすりや", "farmacia"],
    ["パンや", "panadería"], ["さかなや", "pescadería"], ["にくや", "carnicería"], ["はなや", "floristería"],
    ["びょういん", "hospital"], ["びよういん", "peluquería"], ["かいしゃ", "empresa"], ["えいがかん", "cine"],
    ["プール", "piscina"], ["ちゅうしゃじょう", "aparcamiento"], ["パーキング", "parking"], ["カーサービス", "taller de coches"],
    ["テレビとう", "torre de televisión"], ["おてら", "templo"], ["じんじゃ", "santuario"], ["とりい", "torii (puerta del santuario)"],
    ["もり", "bosque"], ["いけ", "estanque"], ["たんぼ", "arrozal"], ["すいでん", "arrozal inundado"], ["とち", "terreno"],
    ["くに", "país"], ["がいこく", "país extranjero"], ["かいがい", "ultramar"], ["とうきょう", "Tokio"], ["きょうと", "Kioto"],
    ["ちゅうごく", "China"], ["かんこく", "Corea del Sur"], ["イギリス", "Reino Unido"], ["スイス", "Suiza"],
    ["ドイツ", "Alemania"], ["ベルギー", "Bélgica"]]],
  ["Cosas", [
    ["もの", "cosa"], ["ほん", "libro"], ["ざっし", "revista"], ["じしょ", "diccionario"], ["ノート", "cuaderno"],
    ["てちょう", "agenda"], ["えんぴつ", "lápiz"], ["まんねんひつ", "pluma estilográfica"], ["けしゴム", "goma de borrar"],
    ["かばん", "mochila, bolso"], ["つくえ", "mesa, escritorio"], ["いす", "silla"], ["ベッド", "cama"], ["ふとん", "futón"],
    ["まど", "ventana"], ["ドア", "puerta"], ["かぎ", "llave"], ["とけい", "reloj"], ["うでどけい", "reloj de pulsera"],
    ["れいぞうこ", "nevera"], ["かびん", "jarrón"], ["しょくぶつ", "planta"], ["え", "dibujo, cuadro"], ["しゃしん", "foto"],
    ["ちず", "mapa"], ["きっぷ", "billete"], ["きって", "sello"], ["カード", "tarjeta"], ["めいし", "tarjeta de visita"],
    ["ステッカー", "pegatina"], ["おかね", "dinero"], ["くすり", "medicina"], ["こおり", "hielo"], ["おはし", "palillos"],
    ["かさ", "paraguas"], ["ぼうし", "sombrero, gorro"], ["ふく", "ropa"], ["きもの", "kimono"], ["ゆかた", "yukata"],
    ["Tシャツ", "camiseta"], ["セーター", "jersey"], ["コート", "abrigo"], ["ずぼん", "pantalones"], ["くつ", "zapatos"],
    ["ネクタイ", "corbata"], ["テレビ", "televisión"], ["パソコン", "ordenador portátil"], ["コンピュータ", "ordenador"],
    ["カメラ", "cámara"], ["ロボット", "robot"], ["たいこ", "tambor"], ["がっき", "instrumento musical"], ["ギター", "guitarra"],
    ["ぼくとう", "espada de madera"], ["くるま", "coche"], ["タクシー", "taxi"], ["バス", "autobús"], ["でんしゃ", "tren"],
    ["ちかてつ", "metro"], ["バイク", "moto"], ["じてんしゃ", "bicicleta"], ["タイヤ", "neumático"], ["ひこうき", "avión"],
    ["ふね", "barco"], ["カヌー", "canoa"], ["はし", "puente"], ["ポスト", "buzón"]]],
  ["Tiempo", [
    ["いま", "ahora"], ["きょう", "hoy"], ["あした", "mañana (día)"], ["あさって", "pasado mañana"], ["きのう", "ayer"],
    ["おととい", "anteayer"], ["まいにち", "todos los días"], ["あさ", "mañana (parte del día)"], ["けさ", "esta mañana"],
    ["ひる", "mediodía"], ["よる", "noche"], ["ゆうべ", "anoche"], ["ごぜん", "por la mañana (a. m.)"], ["ごご", "por la tarde (p. m.)"],
    ["はん", "y media"], ["まえ", "antes"], ["あさごはん", "desayuno"], ["ひるごはん", "almuerzo"],
    ["ようび", "día de la semana"], ["げつようび", "lunes"], ["かようび", "martes"], ["すいようび", "miércoles"],
    ["もくようび", "jueves"], ["きんようび", "viernes"], ["どようび", "sábado"], ["にちようび", "domingo"],
    ["ついたち", "día 1 del mes"], ["みっか", "día 3 del mes"], ["むいか", "día 6 del mes"], ["ここのか", "día 9 del mes"],
    ["きゅうじつ", "festivo"], ["やすみ", "descanso, vacaciones"], ["たんじょうび", "cumpleaños"],
    ["こんしゅう", "esta semana"], ["らいしゅう", "la semana que viene"], ["せんしゅう", "la semana pasada"],
    ["こんげつ", "este mes"], ["らいげつ", "el mes que viene"], ["せんげつ", "el mes pasado"],
    ["ことし", "este año"], ["らいねん", "el año que viene"], ["きょねん", "el año pasado"], ["しんねん", "año nuevo"],
    ["いちがつ", "enero"], ["しがつ", "abril"], ["がっき", "semestre"], ["きせつ", "estación del año"],
    ["はる", "primavera"], ["あき", "otoño"], ["ふゆ", "invierno"], ["むかし", "antiguamente"]]],
  ["Naturaleza", [
    ["そら", "cielo"], ["ほし", "estrella"], ["つき", "luna"], ["き", "árbol"], ["はな", "flor"], ["くさ", "hierba"],
    ["すすき", "susuki (hierba de otoño)"], ["かふん", "polen"], ["やま", "montaña"], ["かざん", "volcán"], ["かわ", "río"],
    ["うみ", "mar"], ["つち", "tierra"], ["ひ", "fuego"], ["かぜ", "viento"], ["あめ", "lluvia"], ["おおあめ", "lluvia fuerte"],
    ["ゆき", "nieve"], ["てんき", "tiempo (clima)"], ["じしん", "terremoto"], ["きん", "oro"], ["にし", "oeste"],
    ["きた", "norte"], ["ひだり", "izquierda"], ["みぎ", "derecha"], ["うえ", "arriba, encima"], ["した", "abajo, debajo"],
    ["なか", "dentro"]]],
  ["Aficiones y estudios", [
    ["しごと", "trabajo"], ["べんきょう", "estudio"], ["れんしゅう", "práctica, entrenamiento"], ["テスト", "examen"],
    ["クイズ", "concurso de preguntas"], ["えいご", "inglés (idioma)"], ["げんご", "idioma"], ["たんご", "vocabulario"],
    ["すうがく", "matemáticas"], ["びじゅつ", "bellas artes"], ["アート", "arte"], ["どくしょ", "lectura"], ["まんが", "manga"],
    ["えいが", "película"], ["うた", "canción"], ["ダンス", "baile"], ["ミュージカル", "musical"], ["スポーツ", "deporte"],
    ["テニス", "tenis"], ["スキー", "esquí"], ["からて", "kárate"], ["ゲーム", "videojuego"], ["パチンコ", "pachinko"],
    ["あそび", "juego, entretenimiento"], ["きんぎょすくい", "pesca de peces dorados"], ["さんぽ", "paseo"],
    ["そうじ", "limpieza"], ["かつどう", "actividad"], ["パーティー", "fiesta"], ["まつり", "festival"],
    ["ゆきまつり", "festival de nieve"], ["ネット", "internet"], ["サイト", "página web"], ["ページ", "página"]]],
  ["Navidad y Año Nuevo", [
    ["サンタクロース", "Papá Noel"], ["ゆきだるま", "muñeco de nieve"], ["そり", "trineo"], ["くつした", "calcetines"],
    ["えんとつ", "chimenea"], ["トナカイ", "reno"], ["プレゼント", "regalo"], ["すず", "cascabel"], ["ろうそく", "vela"],
    ["サンタぼうし", "gorro de Papá Noel"], ["マフラー", "bufanda"], ["てぶくろ", "guantes"], ["ローストチキン", "pollo asado"]]],
  ["Otros", [
    ["あい", "amor"], ["へいわ", "paz"], ["ピース", "gesto de la paz (V)"], ["ゆうき", "valentía"], ["せいこう", "éxito"],
    ["ひみつ", "secreto"], ["キス", "beso"], ["せかい", "mundo"], ["くうき", "aire, ambiente"], ["におい", "olor"],
    ["いみ", "significado"], ["れい", "ejemplo"], ["かず", "número"], ["せいかい", "respuesta correcta"],
    ["るす", "estar fuera de casa"], ["おう", "rey"], ["えん", "yen"], ["はんえん", "semicírculo"], ["だんじょ", "unisex"], ["モンスター", "monstruo"], ["ももたろう", "Momotarō (cuento)"],
    ["にんぎょ", "sirena"], ["えと", "horóscopo chino"], ["じんこう", "población"], ["サイズ", "talla"], ["キロ", "kilo"],
    ["リットル", "litro"], ["ちゃいろ", "marrón"], ["ブルー", "azul (blue)"], ["ネオン", "neón"], ["ボイス", "voz (voice)"],
    ["コピー", "copia"], ["サービス", "servicio"], ["セーフティ", "seguridad"], ["マナーモード", "modo silencio"],
    ["くちばっかり", "solo palabras (hablar sin hacer)"]]]
];

// ===================== 2. VERBOS =====================
// [diccionario, raíz (forma ます sin ます), español, grupo]
//   Grupo 1: la "u" final pasa a "i" + ます (かう → かいます)
//   Grupo 2: se quita el る + ます (たべる → たべます)
//   Grupo 3: irregulares: する → します, くる → きます (y los que acaban en する)
// きる e いる salen dos veces: cada significado es de un grupo distinto.
const VERBOS_CLASE = [
  ["ある", "あり", "haber, tener (cosas)", 1], ["いる", "い", "estar, haber (personas y animales)", 2],
  ["いく", "いき", "ir", 1], ["くる", "き", "venir", 3], ["かえる", "かえり", "volver", 1],
  ["たべる", "たべ", "comer", 2], ["のむ", "のみ", "beber", 1], ["みる", "み", "ver, mirar", 2],
  ["よむ", "よみ", "leer", 1], ["はなす", "はなし", "hablar", 1], ["かう", "かい", "comprar", 1],
  ["まつ", "まち", "esperar", 1], ["およぐ", "およぎ", "nadar", 1], ["ねる", "ね", "dormir, acostarse", 2],
  ["おきる", "おき", "levantarse, despertarse", 2], ["する", "し", "hacer", 3], ["きる", "きり", "cortar", 1],
  ["きる", "き", "ponerse (ropa de arriba)", 2], ["いる", "いり", "necesitar", 1], ["はしる", "はしり", "correr", 1],
  ["あるく", "あるき", "caminar", 1], ["わたる", "わたり", "cruzar", 1], ["たつ", "たち", "ponerse de pie", 1],
  ["かりる", "かり", "tomar prestado", 2], ["かえす", "かえし", "devolver", 1], ["てつだう", "てつだい", "ayudar", 1],
  ["はたらく", "はたらき", "trabajar", 1], ["やすむ", "やすみ", "descansar", 1], ["つける", "つけ", "encender", 2],
  ["のぼる", "のぼり", "subir, escalar", 1], ["あらう", "あらい", "lavar", 1], ["あげる", "あげ", "levantar (la mano)", 2],
  ["たりる", "たり", "bastar, ser suficiente", 2], ["たす", "たし", "sumar", 1], ["なる", "なり", "convertirse", 1],
  ["うまれる", "うまれ", "nacer", 2], ["ふる", "ふり", "caer (lluvia, nieve)", 1], ["とぶ", "とび", "volar", 1],
  ["あく", "あき", "quedar libre", 1], ["あう", "あい", "encontrarse con", 1], ["すむ", "すみ", "vivir (en un sitio)", 1],
  ["たてる", "たて", "edificar", 2], ["ちぢむ", "ちぢみ", "encogerse", 1], ["つづく", "つづき", "continuar", 1],
  ["べんきょうする", "べんきょうし", "estudiar", 3], ["れんしゅうする", "れんしゅうし", "practicar", 3],
  ["さんぽする", "さんぽし", "pasear", 3], ["そつぎょうする", "そつぎょうし", "graduarse", 3],
  ["ゲームする", "ゲームし", "jugar a videojuegos", 3]
];
// La raíz de cada verbo escrita con kanji, para "Forma -masu": ahí vale たべます y también 食べます.
// La clave es "diccionario|raíz". Si hay varias, valen todas y se enseña la primera. Sin kanji: する y ゲームする.
const KANJI_VERBOS = {
  "ある|あり": ["有り", "在り"], "いる|い": ["居"], "いく|いき": ["行き"], "くる|き": ["来"], "かえる|かえり": ["帰り"],
  "たべる|たべ": ["食べ"], "のむ|のみ": ["飲み"], "みる|み": ["見"], "よむ|よみ": ["読み"], "はなす|はなし": ["話し"], "かう|かい": ["買い"],
  "まつ|まち": ["待ち"], "およぐ|およぎ": ["泳ぎ"], "ねる|ね": ["寝"], "おきる|おき": ["起き"], "きる|きり": ["切り"], "きる|き": ["着"],
  "いる|いり": ["要り"], "はしる|はしり": ["走り"], "あるく|あるき": ["歩き"], "わたる|わたり": ["渡り"], "たつ|たち": ["立ち"],
  "かりる|かり": ["借り"], "かえす|かえし": ["返し"], "てつだう|てつだい": ["手伝い"], "はたらく|はたらき": ["働き"], "やすむ|やすみ": ["休み"],
  "つける|つけ": ["付け", "点け"], "のぼる|のぼり": ["登り", "上り", "昇り"], "あらう|あらい": ["洗い"], "あげる|あげ": ["上げ", "挙げ"],
  "たりる|たり": ["足り"], "たす|たし": ["足し"], "なる|なり": ["成り"], "うまれる|うまれ": ["生まれ", "産まれ"], "ふる|ふり": ["降り"],
  "とぶ|とび": ["飛び"], "あく|あき": ["空き"], "あう|あい": ["会い"], "すむ|すみ": ["住み"], "たてる|たて": ["建て"], "ちぢむ|ちぢみ": ["縮み"],
  "つづく|つづき": ["続き"], "べんきょうする|べんきょうし": ["勉強し"], "れんしゅうする|れんしゅうし": ["練習し"],
  "さんぽする|さんぽし": ["散歩し"], "そつぎょうする|そつぎょうし": ["卒業し"]
};
// Las cuatro formas ます que se han visto: [terminación, nombre]
const FORMAS_MASU = [["ます", "presente afirmativo"], ["ません", "presente negativo"],
  ["ました", "pasado afirmativo"], ["ませんでした", "pasado negativo"]];

// ===================== 3. GENERADORES DE FRASES =====================
// Las dos funciones devuelven ejercicios de huecos como los de ejemplos.js:
//   { frase: "[すし][を] [たべ][ます]。", traduccion: "Como sushi.", extras: [palabras que sobran] }
// Igual que en adjetivos.js, todo va dentro de una función que se ejecuta al momento, para que los
// nombres de dentro no choquen con los de app.js. Solo se publican generarNombres y generarVerbos.
const { generarNombres, generarVerbos } = (() => {
  const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];
  const si = (probabilidad) => Math.random() < probabilidad;
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const minus = (t) => t.charAt(0).toLowerCase() + t.slice(1);
  const hueco = (t) => `[${t}]`;
  const piezas = (frase) => [...frase.matchAll(/\[(.+?)\]/g)].map((m) => m[1]); // lo que hay entre corchetes
  // n elementos distintos al azar, sin contar los de "excluir"
  const varios = (lista, n, excluir = []) => mezclar([...new Set(lista)].filter((x) => !excluir.includes(x))).slice(0, n);

  // Crea la lista de ejercicios sin repetir frases. "plantillas" son funciones que devuelven un ejercicio
  // (o null si con las palabras marcadas no pueden hacer ninguno).
  function generar(cantidad, plantillas) {
    const lista = [], vistas = new Set();
    let intentos = 0;
    while (lista.length < cantidad && intentos < cantidad * 40) { // el límite evita un bucle infinito
      intentos++;
      const ej = azar(plantillas)();
      if (!ej || vistas.has(ej.traduccion)) continue;
      vistas.add(ej.traduccion);
      lista.push(ej);
    }
    return lista;
  }

  // ---------------- Frases con nombres ----------------
  // Sustantivos para las plantillas: [japonés, español, género]. Género: m / f (un, el / una, la);
  // m0 / f0 = sin "un" (agua, sushi...): "Hay agua". fe = femenina que lleva "el" y "un" (el aula, un aula).
  const N = Object.fromEntries([
    ["ほん", "libro", "m"], ["ざっし", "revista", "f"], ["じしょ", "diccionario", "m"], ["ノート", "cuaderno", "m"],
    ["えんぴつ", "lápiz", "m"], ["まんねんひつ", "pluma", "f"], ["けしゴム", "goma de borrar", "f"], ["かばん", "mochila", "f"],
    ["つくえ", "mesa", "f"], ["いす", "silla", "f"], ["ベッド", "cama", "f"], ["まど", "ventana", "f"], ["ドア", "puerta", "f"],
    ["とけい", "reloj", "m"], ["テレビ", "televisión", "f"], ["パソコン", "ordenador", "m"], ["カメラ", "cámara", "f"],
    ["かさ", "paraguas", "m"], ["ぼうし", "sombrero", "m"], ["しゃしん", "foto", "f"], ["ちず", "mapa", "m"],
    ["てちょう", "agenda", "f"], ["くつ", "zapatos", "mp"], ["くるま", "coche", "m"], ["じてんしゃ", "bicicleta", "f"],
    ["れいぞうこ", "nevera", "f"], ["かびん", "jarrón", "m"], ["しょくぶつ", "planta", "f"], ["かぎ", "llave", "f"],
    ["がくせい", "estudiante", "m"], ["せんせい", "profesor", "m"], ["いしゃ", "médico", "m"], ["かんごし", "enfermero", "m"],
    ["てんいん", "dependiente", "m"], ["えきいん", "empleado", "m"], ["こども", "niño", "m"], ["ひと", "persona", "f"],
    ["ともだち", "amigo", "m"], ["いぬ", "perro", "m"], ["ねこ", "gato", "m"], ["とり", "pájaro", "m"], ["さかな", "pez", "m"],
    ["きんぎょ", "pez dorado", "m"], ["たこ", "pulpo", "m"], ["かに", "cangrejo", "m"], ["へび", "serpiente", "f"],
    ["きつね", "zorro", "m"], ["たぬき", "tanuki", "m"], ["うさぎ", "conejo", "m"], ["き", "árbol", "m"], ["はな", "flor", "f"],
    ["たまご", "huevo", "m"], ["チーズ", "queso", "m0"], ["ジュース", "zumo", "m0"], ["みず", "agua", "f0"], ["ケーキ", "tarta", "f"],
    ["りんご", "manzana", "f"], ["みかん", "mandarina", "f"], ["すし", "sushi", "m0"], ["ラーメン", "ramen", "m0"],
    ["ぎょうざ", "gyoza", "f0"], ["こうえん", "parque", "m"], ["がっこう", "escuela", "f"], ["きょうしつ", "aula", "fe"],
    ["へや", "habitación", "f"], ["もり", "bosque", "m"], ["ほんや", "librería", "f"], ["びょういん", "hospital", "m"],
    ["えき", "estación", "f"], ["いけ", "estanque", "m"], ["うみ", "mar", "m"], ["かわ", "río", "m"], ["いえ", "casa", "f"],
    ["みせ", "tienda", "f"], ["えいがかん", "cine", "m"], ["としょかん", "biblioteca", "f"], ["だいがく", "universidad", "f"],
    ["きっさてん", "cafetería", "f"], ["くうこう", "aeropuerto", "m"], ["おてら", "templo", "m"]
  ].map(([jp, es, g]) => [jp, { jp, es, g }]));
  const un = (n) => (n.g === "mp" ? "unos " : n.g.endsWith("0") ? "" : n.g === "m" || n.g === "fe" ? "un " : "una ") + n.es;
  const el = (n) => (n.g === "mp" ? "los " : n.g.startsWith("m") || n.g === "fe" ? "el " : "la ") + n.es;
  const en = (n) => (n.jp === "いえ" ? "en casa" : "en " + el(n)); // "en casa", no "en la casa"

  // Lugares y lo que puede haber en ellos (ある para cosas, いる para personas y animales)
  const LUGARES = {
    がっこう: { seres: ["がくせい", "せんせい", "こども"], cosas: ["としょかん", "きょうしつ"] },
    きょうしつ: { seres: ["がくせい", "せんせい"], cosas: ["つくえ", "いす", "まど", "ドア", "とけい", "テレビ", "ちず"] },
    へや: { seres: ["ねこ", "いぬ", "こども"], cosas: ["ベッド", "つくえ", "いす", "テレビ", "まど", "パソコン", "しょくぶつ", "かびん"] },
    こうえん: { seres: ["いぬ", "ねこ", "とり", "こども", "うさぎ"], cosas: ["き", "はな", "いけ"] },
    もり: { seres: ["きつね", "へび", "とり", "たぬき", "うさぎ"], cosas: ["き", "はな"] },
    ほんや: { seres: ["てんいん"], cosas: ["ほん", "ざっし", "じしょ", "ちず", "ノート"] },
    つくえ: { seres: ["ねこ"], cosas: ["ほん", "えんぴつ", "まんねんひつ", "けしゴム", "ノート", "かばん", "パソコン", "とけい", "かぎ", "てちょう"] },
    びょういん: { seres: ["いしゃ", "かんごし", "こども"], cosas: [] },
    えき: { seres: ["えきいん", "ひと", "ともだち"], cosas: ["とけい"] },
    いけ: { seres: ["さかな", "きんぎょ"], cosas: ["はな"] },
    うみ: { seres: ["さかな", "たこ", "かに"], cosas: [] },
    かわ: { seres: ["さかな"], cosas: [] },
    れいぞうこ: { seres: [], cosas: ["たまご", "チーズ", "ジュース", "みず", "ケーキ", "りんご", "みかん"] },
    いえ: { seres: ["ねこ", "いぬ", "ともだち"], cosas: ["テレビ", "れいぞうこ", "ベッド", "パソコン"] }
  };
  const PROFESIONES = [["がくせい", "estudiante"], ["せんせい", "profesor"], ["いしゃ", "médico"], ["べんごし", "abogado"],
    ["かんごし", "enfermero"], ["かいしゃいん", "oficinista"], ["てんいん", "dependiente"], ["りょうりにん", "cocinero"],
    ["アナウンサー", "presentador"], ["かしゅ", "cantante"]];
  // Apellidos (en español no cambian el género de la profesión)
  const PERSONAS = [["たなかさん", "Tanaka"], ["やまださん", "Yamada"], ["うえださん", "Ueda"]];
  // Dueños para "el libro de...": [japonés, español detrás de "de"]
  const DUENOS = [["せんせい", "del profesor"], ["ともだち", "de mi amigo"], ["おかあさん", "de mi madre"],
    ["おとうさん", "de mi padre"], ["いもうと", "de mi hermana pequeña"], ["あに", "de mi hermano mayor"], ["わたし", "mío"]];
  const COSAS_DUENO = ["ほん", "かばん", "かさ", "くつ", "くるま", "じしょ", "カメラ", "てちょう", "パソコン", "とけい", "ぼうし", "しゃしん"];
  // Cosas que gustan: [japonés, español con artículo]
  const GUSTOS = [["すし", "el sushi"], ["ラーメン", "el ramen"], ["ケーキ", "la tarta"], ["りんご", "la manzana"],
    ["テニス", "el tenis"], ["スキー", "el esquí"], ["まんが", "el manga"], ["ダンス", "el baile"], ["からて", "el kárate"],
    ["さかな", "el pescado"], ["チーズ", "el queso"], ["ゲーム", "los videojuegos"], ["うた", "las canciones"], ["スポーツ", "el deporte"],
    ["どくしょ", "la lectura"], ["えいが", "el cine"]];
  const COSAS_ESTO = ["ほん", "ざっし", "じしょ", "えんぴつ", "かばん", "かさ", "とけい", "カメラ", "ちず", "しゃしん", "れいぞうこ",
    "くるま", "じてんしゃ", "いす", "つくえ", "がっこう", "えき", "びょういん", "こうえん", "おてら", "としょかん", "いぬ", "ねこ",
    "さかな", "すし", "ぎょうざ", "ケーキ", "りんご", "みかん"];
  const DEMOS = [["これ", "Esto"], ["それ", "Eso"], ["あれ", "Aquello"]];
  const PARTICULAS_N = ["は", "が", "の", "に", "と", "を"];
  const VERBOS_N = ["です", "でした", "ではありません", "あります", "います"];

  let vale = () => true; // ¿se puede usar este nombre? (lo cambia generarNombres con los marcados)
  const ok = (jp) => vale(jp);
  function crearN(es, frase, extraNombres = 2) {
    const usadas = piezas(frase);
    const sobran = [...PARTICULAS_N, ...VERBOS_N].filter((t) => !usadas.includes(t));
    const relleno = varios(Object.keys(N), extraNombres, usadas);
    return { frase, traduccion: cap(es), extras: [...varios(sobran, 4), ...relleno] };
  }

  // 1. "Esto es un libro."  これは [ほん][です]。
  function esto() {
    const opciones = COSAS_ESTO.filter(ok);
    if (!opciones.length) return null;
    const n = N[azar(opciones)], [dj, de] = azar(DEMOS);
    return crearN(`${de} es ${un(n)}.`, `${dj}は ${hueco(n.jp)}${hueco("です")}。`);
  }
  // 2. "Tanaka es médico." / "Tanaka no es médico." / "Tanaka era médico."
  function profesion() {
    const opciones = PROFESIONES.filter(([jp]) => ok(jp));
    if (!opciones.length) return null;
    const [pj, pe] = azar(opciones), [nj, ne] = azar(PERSONAS);
    const forma = azar([["です", "es"], ["でした", "era"], ["ではありません", "no es"]]);
    return crearN(`${ne} ${forma[1]} ${pe}.`, `${nj}は ${hueco(pj)}${hueco(forma[0])}。`);
  }
  // 3. "Esto es el libro del profesor."  これは [せんせい][の] [ほん]です。
  function posesion() {
    const cosas = COSAS_DUENO.filter(ok), duenos = DUENOS.filter(([jp]) => ok(jp));
    if (!cosas.length || !duenos.length) return null;
    const n = N[azar(cosas)], [dj, de] = azar(duenos);
    if (dj === "わたし") { // "Esta mochila es mía."  この [かばん]は [わたし][の]です。
      const este = n.g === "mp" ? "Estos" : n.g.startsWith("m") ? "Este" : "Esta";
      return crearN(`${este} ${n.es} ${n.g === "mp" ? "son míos" : n.g.startsWith("m") ? "es mío" : "es mía"}.`,
        `この${hueco(n.jp)}は ${hueco("わたし")}${hueco("の")}です。`);
    }
    return crearN(`${n.g === "mp" ? "Estos son" : "Esto es"} ${el(n)} ${de}.`, `これは ${hueco(dj)}${hueco("の")} ${hueco(n.jp)}です。`);
  }
  // 4. "En el parque hay un perro."  [こうえん][に] [いぬ][が] [います]。  (ある: cosas; いる: seres vivos)
  function existencia() {
    const lugares = Object.keys(LUGARES).filter(ok);
    if (!lugares.length) return null;
    const l = azar(lugares), vivo = LUGARES[l].seres.length && (!LUGARES[l].cosas.length || si(0.5));
    const opciones = (vivo ? LUGARES[l].seres : LUGARES[l].cosas).filter(ok);
    if (!opciones.length) return null;
    const n = N[azar(opciones)], lugar = N[l], negativo = si(0.25);
    const verbo = vivo ? (negativo ? "いません" : "います") : (negativo ? "ありません" : "あります");
    const donde = l === "つくえ" ? "En la mesa" : l === "れいぞうこ" ? "En la nevera" : cap(en(lugar));
    // En negativo se dice "no hay perro" (sin "un")
    return crearN(`${donde} ${negativo ? "no hay" : "hay"} ${negativo ? n.es : un(n)}.`,
      `${hueco(l)}${hueco("に")} ${hueco(n.jp)}${hueco("が")} ${verbo}。`);
  }
  // 5. "En el aula hay una mesa y una silla."  きょうしつに [つくえ][と][いす]が あります。
  function lista() {
    const lugares = Object.keys(LUGARES).filter(ok);
    if (!lugares.length) return null;
    const l = azar(lugares);
    const grupos = [["います", LUGARES[l].seres.filter(ok)], ["あります", LUGARES[l].cosas.filter(ok)]].filter(([, g]) => g.length >= 2);
    if (!grupos.length) return null;
    const [verbo, g] = azar(grupos), [a, b] = varios(g, 2).map((x) => N[x]);
    const donde = l === "つくえ" ? "En la mesa" : l === "れいぞうこ" ? "En la nevera" : cap(en(N[l]));
    return crearN(`${donde} hay ${un(a)} y ${un(b)}.`, `${l}に ${hueco(a.jp)}${hueco("と")}${hueco(b.jp)}が ${verbo}。`);
  }
  // 6. "Me gusta el sushi."  [すし][が] すきです。
  function gusto() {
    const opciones = GUSTOS.filter(([jp]) => ok(jp));
    if (!opciones.length) return null;
    const [jp, es] = azar(opciones);
    const plural = /^(los|las) /.test(es);
    return crearN(`Me ${plural ? "gustan" : "gusta"} ${es}.`, `${hueco(jp)}${hueco("が")} すきです。`);
  }

  // Frases de clase con nombres: [frase con huecos, traducción]
  const FRASES_CLASE_NOMBRES = [
    ["さくらさんは [がくせい][です]。", "Sakura es estudiante."],
    ["わたしたちは [ともだち][です]。", "Nosotros somos amigos."],
    ["かのじょは [べんごし][です]。", "Ella es abogada."],
    ["たなかさんは [せんせい][ではありません]。", "Tanaka no es profesor."],
    ["うえださんは [いしゃ][ではありません]。", "Ueda no es médico."],
    ["[おとうさん][は] [せんせい][でした]。", "Mi padre era profesor."],
    ["これは [えんぴつ][です]。", "Esto es un lápiz."],
    ["それは [かばん][です]。", "Eso es una mochila."],
    ["あれは [がっこう][です]。", "Aquello es una escuela."],
    ["あのひとは [せんせい][です]。", "Aquella persona es profesora."],
    ["あれは [くるま][です]。", "Aquello es un coche."],
    ["あれは [いえ][ではありません]。[えき][です]。", "Aquello no es una casa. Es una estación."],
    ["それは [ぎょうざ][です]。", "Eso es gyoza."],
    ["それは [きょうと][の] [しゃしん][です]。", "Eso es una foto de Kioto."],
    ["それは [びょういん][です]。", "Eso es un hospital."],
    ["あれは [がっこう][の] [しょくどう][です]。", "Aquello es el comedor del colegio."],
    ["あれは [ともだち][の] [てちょう][です]。", "Aquello es la agenda de mi amigo."],
    ["あれは [りょうり][の] [ほん][です]。", "Aquello es un libro de cocina."],
    ["この[くつ]は くみこさん[の]です。", "Estos zapatos son de Kumiko."],
    ["これは さちこさん[の] [ほん][です]。", "Esto es el libro de Sachiko."],
    ["これは [れいぞうこ][です]。", "Esto es una nevera."],
    ["[はな][が] [あります]。", "Hay una flor (tengo flores)."],
    ["[ねこ][が] [います]。", "Hay un gato (tengo gatos)."],
    ["[かばん][が] [ありません]。", "No hay mochila."],
    ["[せんせい][が] [います]。", "Hay un profesor."],
    ["[がっこう][に] [きょうしつ][が] [あります]。", "En el colegio hay aulas."],
    ["[がっこう][に] [がくせい][が] [います]。", "En el colegio hay estudiantes."],
    ["[きょうしつ][に] [つくえ][と][いす]が [あります]。", "En la clase hay una mesa y una silla."],
    ["[いえ][に] [いもうと][と][あね]が [います]。", "En casa están mi hermana pequeña y mi hermana mayor."],
    ["[ほんや][に] [ほん][と][ざっし]が [あります]。", "En la librería hay libros y revistas."],
    ["[つくえ][に] [えんぴつ][と][まんねんひつ]が [あります]。", "En el escritorio hay un lápiz y una pluma."],
    ["[もり][に] [き][と][はな]が [あります]。", "En el bosque hay árboles y flores."],
    ["[こうえん][に] [いぬ]と[ねこ]と[へび]が [います]。", "En el parque hay perros, gatos y serpientes."],
    ["[びょういん][に] [ねこ]と[さかな]が [いません]。", "En el hospital no hay gatos ni peces."],
    ["[もり][に] [きつね]や[へび]などが [います]。", "En el bosque hay zorros, serpientes, etc."],
    ["[つくえ][に] なにが [あります]か。[ほん]と[コンピュータ]が [あります]。", "¿Qué hay en el escritorio? Un libro y un ordenador."],
    ["[きょうしつ][に] [まど]が [あります]か。", "¿Hay ventanas en el aula?"],
    ["[へや][に] なにが [います]か。[ねこ]が [います]。", "¿Qué animal hay en la habitación? Hay un gato."],
    ["[ほん]は どこに [あります]か。", "¿Dónde está el libro?"],
    ["[こうえん][と][テレビとう]が [あります]。", "Hay un parque y una torre de televisión."],
    ["ふじさんは [かざん][です]。", "El monte Fuji es un volcán."],
    ["そのひとは たなかさん[の] [おかあさん][です]。", "Esa persona es la madre de Tanaka."],
    ["かれは [かしゅ][です]。", "Él es cantante."],
    ["たなかさんは [ゆうじん][です]。", "Tanaka es un amigo."],
    ["むかし [かい]は [おかね][でした]。", "Antiguamente las conchas eran dinero."],
    ["[さかな][が] だいすきです。", "Me encanta el pescado."],
    ["[おうじ]は [おうさま][の] [むすこ][です]。", "El príncipe es el hijo del rey."],
    ["きょうは [やすみ][の] [ひ][です]。", "Hoy es día de descanso."]
  ];
  const deClaseN = ([frase, es]) => crearN(es, frase);

  // tipo: "mezcla", "basicas" (esto es, profesiones, posesión, gustos), "existencia" (hay... en...) o "clase"
  // permitidos (opcional): Set con los nombres marcados (en japonés). Sin él, se usan todos.
  function generarNombres(cantidad, tipo = "mezcla", permitidos = null) {
    vale = (jp) => !permitidos || permitidos.has(jp);
    if (tipo === "clase") return mezclar(FRASES_CLASE_NOMBRES).map(deClaseN);
    const plantillas = {
      basicas: [esto, profesion, posesion, gusto],
      existencia: [existencia, existencia, lista],
      mezcla: [esto, profesion, posesion, gusto, existencia, existencia, lista, () => deClaseN(azar(FRASES_CLASE_NOMBRES))]
    }[tipo] || [esto, existencia];
    return generar(cantidad, plantillas);
  }

  // ---------------- Frases con verbos ----------------
  // Cada verbo con sus usos. Clave: "diccionario|raíz" (きる e いる tienen dos verbos distintos).
  //   es: [presente, pasado] en primera persona ("yo como", "yo comí")
  //   p: partícula   n: [[japonés, español], ...] lo que va con la partícula
  //   Si el español de un sustantivo es una lista [presente, pasado], es la frase entera (ふる: "llueve").
  //   Si la lista tiene 4 frases, son las cuatro formas: [presente, presente negativo, pasado, pasado negativo].
  const USOS = {
    "たべる|たべ": { es: ["Como", "Comí"], p: "を", n: [["すし", "sushi"], ["ラーメン", "ramen"], ["ケーキ", "tarta"], ["りんご", "una manzana"],
      ["さかな", "pescado"], ["にく", "carne"], ["やさい", "verdura"], ["たまご", "un huevo"], ["うどん", "udon"], ["ぎょうざ", "gyoza"], ["ごはん", "arroz"]] },
    "のむ|のみ": { es: ["Bebo", "Bebí"], p: "を", n: [["みず", "agua"], ["ちゃ", "té"], ["ジュース", "zumo"], ["ココア", "cacao"], ["おさけ", "sake"]] },
    "よむ|よみ": { es: ["Leo", "Leí"], p: "を", n: [["ほん", "un libro"], ["ざっし", "una revista"], ["まんが", "un manga"], ["メニュー", "la carta"]] },
    "みる|み": { es: ["Veo", "Vi"], p: "を", n: [["テレビ", "la tele"], ["えいが", "una película"], ["しゃしん", "una foto"], ["ちず", "el mapa"], ["ミュージカル", "un musical"]] },
    "かう|かい": { es: ["Compro", "Compré"], p: "を", n: [["ほん", "un libro"], ["かさ", "un paraguas"], ["くつ", "zapatos"], ["Tシャツ", "una camiseta"],
      ["りんご", "manzanas"], ["カメラ", "una cámara"], ["きって", "sellos"], ["きっぷ", "un billete"], ["くすり", "medicina"]] },
    "かりる|かり": { es: ["Tomo prestado", "Tomé prestado"], p: "を", n: [["ほん", "un libro"], ["かさ", "un paraguas"], ["じしょ", "un diccionario"], ["くるま", "un coche"]] },
    "かえす|かえし": { es: ["Devuelvo", "Devolví"], p: "を", n: [["ほん", "el libro"], ["かさ", "el paraguas"], ["じしょ", "el diccionario"], ["かぎ", "la llave"]] },
    "あらう|あらい": { es: ["Lavo", "Lavé"], p: "を", n: [["くるま", "el coche"], ["ふく", "la ropa"], ["やさい", "la verdura"],
      ["て", ["Me lavo las manos", "Me lavé las manos"]], ["かお", ["Me lavo la cara", "Me lavé la cara"]]] },
    "はなす|はなし": { es: ["Hablo", "Hablé"], p: "を", n: [["えいご", "inglés"]] },
    "する|し": { es: ["Hago", "Hice"], p: "を", n: [["テニス", ["Juego al tenis", "Jugué al tenis"]], ["そうじ", "la limpieza"], ["スキー", ["Esquío", "Esquié"]],
      ["ダンス", ["Bailo", "Bailé"]], ["べんきょう", ["Estudio", "Estudié"]], ["からて", "kárate"], ["スポーツ", "deporte"], ["しごと", ["Trabajo", "Trabajé"]]] },
    "れんしゅうする|れんしゅうし": { es: ["Practico", "Practiqué"], p: "を", n: [["からて", "kárate"], ["ギター", "la guitarra"], ["テニス", "tenis"], ["ダンス", "baile"], ["えいご", "inglés"]] },
    "きる|きり": { es: ["Corto", "Corté"], p: "を", n: [["かみ", ["Me corto el pelo", "Me corté el pelo"]], ["やさい", "la verdura"], ["にく", "la carne"]] },
    "きる|き": { es: ["Me pongo", "Me puse"], p: "を", n: [["コート", "el abrigo"], ["セーター", "el jersey"], ["Tシャツ", "una camiseta"], ["きもの", "un kimono"], ["ゆかた", "un yukata"]] },
    "つける|つけ": { es: ["Enciendo", "Encendí"], p: "を", n: [["テレビ", "la tele"], ["パソコン", "el ordenador"], ["ひ", "el fuego"]] },
    "まつ|まち": { es: ["Espero", "Esperé"], p: "を", n: [["ともだち", "a mi amigo"], ["バス", "el autobús"], ["タクシー", "un taxi"], ["せんせい", "al profesor"]] },
    "てつだう|てつだい": { es: ["Ayudo", "Ayudé"], p: "を", n: [["ともだち", "a mi amigo"], ["おかあさん", "a mi madre"], ["かぞく", "a mi familia"]] },
    "わたる|わたり": { es: ["Cruzo", "Crucé"], p: "を", n: [["みち", "la calle"], ["かわ", "el río"], ["はし", "el puente"]] },
    "あるく|あるき": { es: ["Camino", "Caminé"], p: "を", n: [["こうえん", "por el parque"], ["みち", "por la calle"], ["もり", "por el bosque"]] },
    "さんぽする|さんぽし": { es: ["Paseo", "Paseé"], p: "を", n: [["こうえん", "por el parque"], ["まち", "por la ciudad"], ["もり", "por el bosque"]] },
    "そつぎょうする|そつぎょうし": { es: ["Me gradúo en", "Me gradué en"], p: "を", n: [["だいがく", "la universidad"], ["こうこう", "el instituto"]] },
    "いく|いき": { es: ["Voy", "Fui"], p: "へ", n: [["がっこう", "a la escuela"], ["えき", "a la estación"], ["こうえん", "al parque"], ["としょかん", "a la biblioteca"],
      ["えいがかん", "al cine"], ["レストラン", "al restaurante"], ["びょういん", "al hospital"], ["くうこう", "al aeropuerto"], ["かいがい", "al extranjero"]] },
    "くる|き": { es: ["Vengo", "Vine"], p: "に", n: [["がっこう", "a la escuela"], ["だいがく", "a la universidad"], ["としょかん", "a la biblioteca"], ["きょうしつ", "al aula"]] },
    "かえる|かえり": { es: ["Vuelvo", "Volví"], p: "に", n: [["うち", "a casa"], ["くに", "a mi país"], ["へや", "a la habitación"]] },
    "のぼる|のぼり": { es: ["Subo", "Subí"], p: "に", n: [["やま", "a la montaña"], ["かざん", "al volcán"]] },
    "あう|あい": { es: ["Me encuentro con", "Me encontré con"], p: "に", n: [["ともだち", "un amigo"], ["せんせい", "el profesor"], ["かぞく", "mi familia"]] },
    "およぐ|およぎ": { es: ["Nado", "Nadé"], p: "で", n: [["かわ", "en el río"], ["うみ", "en el mar"], ["プール", "en la piscina"]] },
    "はしる|はしり": { es: ["Corro", "Corrí"], p: "で", n: [["こうえん", "en el parque"], ["もり", "en el bosque"]] },
    "はたらく|はたらき": { es: ["Trabajo", "Trabajé"], p: "で", n: [["かいしゃ", "en una empresa"], ["びょういん", "en un hospital"], ["みせ", "en una tienda"],
      ["コンビニ", "en una tienda 24 horas"], ["レストラン", "en un restaurante"]] },
    "べんきょうする|べんきょうし": { es: ["Estudio", "Estudié"], p: "で", n: [["としょかん", "en la biblioteca"], ["へや", "en mi habitación"], ["きっさてん", "en una cafetería"], ["がっこう", "en la escuela"]] },
    "やすむ|やすみ": { es: ["Descanso", "Descansé"], p: "で", n: [["うち", "en casa"], ["へや", "en mi habitación"], ["こうえん", "en el parque"]] },
    "ふる|ふり": { p: "が", n: [["あめ", ["Llueve", "Llovió"]], ["ゆき", ["Nieva", "Nevó"]]] },
    "とぶ|とび": { p: "が", n: [["とり", ["El pájaro vuela", "El pájaro no vuela", "El pájaro voló", "El pájaro no voló"]],
      ["ひこうき", ["El avión vuela", "El avión no vuela", "El avión voló", "El avión no voló"]]] },
    "たりる|たり": { p: "が", n: [["みず", ["Hay suficiente agua", "Hubo suficiente agua"]], ["おかね", ["Hay suficiente dinero", "Hubo suficiente dinero"]]] },
    "いる|いり": { p: "が", n: [["おかね", ["Necesito dinero", "Necesité dinero"]], ["かさ", ["Necesito un paraguas", "Necesité un paraguas"]], ["くすり", ["Necesito medicina", "Necesité medicina"]]] }
  };
  // Horas para おきる y ねる: [japonés, español]
  const HORAS = [["ろくじ", "a las seis"], ["しちじ", "a las siete"], ["はちじ", "a las ocho"], ["じゅうじ", "a las diez"],
    ["じゅういちじ", "a las once"], ["じゅうにじ", "a las doce"]];
  const USOS_HORA = { "おきる|おき": ["Me levanto", "Me levanté"], "ねる|ね": ["Me acuesto", "Me acosté"] };
  const PARTICULAS_V = ["を", "に", "で", "へ", "が"];
  const TERMINACIONES_V = FORMAS_MASU.map(([t]) => t);
  const clave = (v) => v[0] + "|" + v[1];

  let VERBOS = VERBOS_CLASE; // los marcados (lo cambia generarVerbos)
  function crearV(es, frase) {
    const usadas = piezas(frase);
    const sobran = [...TERMINACIONES_V, ...PARTICULAS_V].filter((t) => !usadas.includes(t));
    const raices = varios(VERBOS_CLASE.map((v) => v[1]).filter((r) => r.length > 1), 2, usadas); // raíces de relleno
    return { frase, traduccion: cap(es), extras: [...sobran, ...raices] };
  }
  // Español con la forma elegida: f = 0 presente, 1 presente negativo, 2 pasado, 3 pasado negativo
  function espanol(base, f) {
    if (base.length === 4) return base[f]; // las cuatro formas ya escritas
    const t = base[f >= 2 ? 1 : 0];
    return f % 2 ? "No " + minus(t) : t;
  }

  // 1. Verbo con su complemento: "No comí sushi."  [すし][を] [たべ][ませんでした]。
  function accion() {
    const opciones = VERBOS.filter((v) => USOS[clave(v)]);
    if (!opciones.length) return null;
    const v = azar(opciones), uso = USOS[clave(v)], [nj, ne] = azar(uso.n), f = Math.floor(Math.random() * 4);
    const es = Array.isArray(ne) ? espanol(ne, f) : `${espanol(uso.es, f)} ${ne}`;
    return crearV(`${es}.`, `${hueco(nj)}${hueco(uso.p)} ${hueco(v[1])}${hueco(TERMINACIONES_V[f])}。`);
  }
  // 2. A qué hora: "Me levanté a las siete."  [しちじ][に] [おき][ました]。
  function hora() {
    const opciones = VERBOS.filter((v) => USOS_HORA[clave(v)]);
    if (!opciones.length) return null;
    const v = azar(opciones), [hj, he] = azar(HORAS), f = azar([0, 2, 3]);
    return crearV(`${espanol(USOS_HORA[clave(v)], f)} ${he}.`, `${hj}${hueco("に")} ${hueco(v[1])}${hueco(TERMINACIONES_V[f])}。`);
  }
  // 3. Existencia: "No había perro."  いぬが [い][ませんでした]。
  function hay() {
    const opciones = VERBOS.filter((v) => v[0] === "ある" || (v[0] === "いる" && v[1] === "い"));
    if (!opciones.length) return null;
    const v = azar(opciones), vivo = v[1] === "い", f = Math.floor(Math.random() * 4);
    const [nj, ne] = azar(vivo ? [["いぬ", "un perro"], ["ねこ", "un gato"], ["せんせい", "un profesor"], ["こども", "un niño"]]
      : [["ほん", "un libro"], ["かばん", "una mochila"], ["テスト", "un examen"], ["き", "un árbol"]]);
    const hayes = ["Hay", "No hay", "Había", "No había"][f];
    return crearV(`${hayes} ${f % 2 ? ne.replace(/^una? /, "") : ne}.`, `${nj}${hueco("が")} ${hueco(v[1])}${hueco(TERMINACIONES_V[f])}。`);
  }

  // Frases de clase con verbos: [frase con huecos, traducción]
  const FRASES_CLASE_VERBOS = [
    ["わたしは [みず][を] [のみ][ます]。", "Yo bebo agua."],
    ["さやかさんは [こうえん][を] [あるき][ます]。", "Sayaka camina por el parque."],
    ["はな[が] [あり][ます]。", "Hay una flor (tengo flores)."],
    ["ねこ[が] [い][ます]。", "Hay un gato (tengo gatos)."],
    ["かばん[が] [あり][ません]。", "No hay mochila."],
    ["いぬ[が] [い][ませんでした]。", "No había perro."],
    ["このひとは いぬ[が] [い][ません]。", "Esta persona no tiene perro."],
    ["かのじょは いつつの かばん[が] [あり][ました]。", "Ella tenía 5 mochilas."],
    ["[さかな][を] [たべ][ません]。", "No como pescado."],
    ["[テレビ][を] [み][ました]。", "Vi la tele."],
    ["[かみ][を] [きり][ます]。", "Corto el pelo (o el papel)."],
    ["[コート][を] [き][ます]。", "Me pongo el abrigo."],
    ["[おかね][が] [いり][ます]。", "Necesito dinero."],
    ["わたしは 7じ[に] [おき][ます]。", "Me levanto a las 7."],
    ["わたしは 11じ[に] [ね][ます]。", "Me duermo a las 11."],
    ["なんじ[に] [おき][ます]か。", "¿A qué hora te levantas?"],
    ["きのうは 8じ[に] [おき][ました]。", "Ayer me levanté a las 8."],
    ["3じに [ひるごはん][を] [たべ][ました]。", "Comí a las 3."],
    ["4じ[から] [はたらき][ました]。", "Trabajé desde las 4."],
    ["12じ[に] [ね][ました]。", "Me dormí a las 12."],
    ["7じごろに [おき][ました]。", "Me he levantado sobre las 7."],
    ["5じごろに [おやつ][を] [たべ][ます]。", "Meriendo sobre las 5."],
    ["2リットルぐらいの [みず][を] [のみ][ました]。", "He bebido unos 2 litros de agua."],
    ["もくようびは [テニス][を] [し][ます]。", "El jueves juego al tenis."],
    ["にほん[で] [ぼくとう][を] [かい][ました]。", "Compré una espada de madera en Japón."],
    ["クラス[で] [たべ][ます]。", "Como en clase."],
    ["どようびの よる [レストラン][へ] [いき][ます]。", "El sábado por la noche voy al restaurante."],
    ["ともだちと [こうえん][を] [さんぽし][ました]。", "Paseé por el parque con amigos."],
    ["にねんまえ [だいがく][を] [そつぎょうし][ました]。", "Me gradué en la universidad hace dos años."],
    ["すいでんに [とり][が] [い][ました]。", "Había pájaros en el arrozal."],
    ["せんしゅう [やま][に] [のぼり][ました]。", "La semana pasada subí a la montaña."],
    ["[かわ][で] [およぎ][ます]。", "Nado en el río."],
    ["[かわ][に] [い][ます]。", "Estoy en el río."],
    ["あおい [Tシャツ][を] [かい][ました]。", "Me compré una camiseta azul."],
    ["ベルギー[で] [ムールがい][を] [たべ][ました]。", "Comí mejillones en Bélgica."],
    ["さやかさんは にんぎょのように [およぎ][ます]。", "Sayaka nada como una sirena."],
    ["[からて][を] [れんしゅうし][ます]。", "Practico kárate."],
    ["くうこうまで [タクシー][で] [いき][ました]。", "Fui al aeropuerto en taxi."],
    ["[て][を] [あらい][ました]。", "Me he lavado las manos."],
    ["[みず][が] [たり][ません]。", "No hay suficiente agua."],
    ["ひと[が] たくさん [い][ます]。", "Hay mucha gente."],
    ["ゆき[が] たくさん [ふり][ます]。", "Nieva mucho."],
    ["おいしいですから、よく [たべ][ます]。", "Como está rico, lo como a menudo."],
    ["がくせいが ひゃくにん [き][ました]。", "Vinieron 100 estudiantes."],
    ["パソコンの うえに [みず][が] [あり][ます]。", "Hay agua encima del portátil."],
    ["きのしたに にひきの こねこ[が] [い][ます]。", "Hay 2 gatitos debajo del árbol."],
    ["いけの なかに きんぎょ[が] [い][ます]。", "Hay un pez dorado en el estanque."],
    ["かようびの あさ テスト[が] [あり][ます]。", "Hay examen el martes por la mañana."]
  ];
  const deClaseV = ([frase, es]) => crearV(es, frase);

  // tipo: "mezcla", "accion" (verbo + complemento), "hora" (a qué hora), "existencia" (ある / いる) o "clase"
  // permitidos (opcional): Set con las claves "diccionario|raíz" de los verbos marcados
  function generarVerbos(cantidad, tipo = "mezcla", permitidos = null) {
    VERBOS = VERBOS_CLASE.filter((v) => !permitidos || permitidos.has(clave(v)));
    if (tipo === "clase") return mezclar(FRASES_CLASE_VERBOS).map(deClaseV);
    const plantillas = {
      accion: [accion], hora: [hora], existencia: [hay],
      mezcla: [accion, accion, accion, hora, hay, () => deClaseV(azar(FRASES_CLASE_VERBOS))]
    }[tipo] || [accion];
    return generar(cantidad, plantillas);
  }

  generarNombres.clase = FRASES_CLASE_NOMBRES; // para poder contarlas desde fuera
  generarVerbos.clase = FRASES_CLASE_VERBOS;
  return { generarNombres, generarVerbos };
})();

// ===================== CATEGORÍAS EN HIRAGANA =====================
// Palabras que salen en los nombres de las categorías ("Lugares y edificios", "Comida"...) y cómo se dicen en japonés.
// Solo están las que han salido en clase (apuntes). Cuando veas otra, añade aquí una línea: [español, japonés].
// La función conHiragana (app.js) las pone entre paréntesis: "Lugares y edificios" → "Lugares (ところ) y edificios".
// El español va en minúsculas; si cambia en plural, se ponen las dos formas separadas por "|".
const CATEGORIAS_HIRAGANA = [
  ["número|números", "かず"], ["lugar|lugares", "ところ"], ["animal|animales", "どうぶつ"],
  ["persona|personas", "ひと"], ["familia", "かぞく"], ["cosa|cosas", "もの"],
  ["comida", "たべもの"], ["bebida|bebidas", "のみもの"], ["ropa", "ふく"],
  ["casa", "いえ"], ["habitaciones", "へや"], ["escuela", "がっこう"],
  ["estudio|estudios", "べんきょう"], ["trabajo", "しごと"], ["dinero", "おかね"], ["arte", "びじゅつ"],
  ["días de la semana", "ようび"], ["estaciones", "きせつ"], ["clima", "てんき"], ["reloj", "とけい"],
  ["hoy", "きょう"], ["ayer", "きのう"], ["mañana", "あした"], ["año nuevo", "しんねん"],
  ["adjetivo|adjetivos", "けいようし"], ["vocabulario", "たんご"], ["kanji", "かんじ"]
];
