/* PRÁCTICA EVALUABLE 1 (A1.1): los ejercicios del PDF, para repasarlos en la pestaña "Práctica".
   Se carga antes de app.js. La redacción (じこしょうかい) no está: en la app no tiene sentido.
   Cada parte tiene un "tipo":
     "kana"    -> te dan una palabra y la escribes en japonés. r = respuesta; alt = otras respuestas válidas.
                  "destino" dice en qué se escribe: "hiragana", "katakana" o "kanji".
                  Se puede contestar a mano (con el dedo, ver escritura.js) o con el teclado
                  (en romaji, que se convierte solo a kana; con kanji hace falta el teclado japonés).
     "romaji"  -> te dan kana y escribes el romaji
     "opcion"  -> elección múltiple: { pregunta, correcta, incorrectas }
     "ordenar" -> forma la frase con fichas: { es, frase: [...], intrusos: [...], otras: [[...]] }
   "jp" (opcional) es la misma frase con la lectura de sus kanji, como en frases.js: "五{いつ}つ の ほん が あります。"
   Hace falta en las frases con kanji para poder tocar cada palabra al ver la solución.
   "es" en las palabras es solo el significado, que se enseña después de contestar.
   Para cambiar algo, edita este archivo y recarga la página. */

// Baraja local (este archivo se carga antes que app.js, así que no puede usar mezclar())
function _baraja(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Palabras de la parte 4: [kana, kanji correcto, significado, [kanji parecidos o de otras palabras]]
// Las usan la parte 4 (elegir) y la 4b (escribir a mano).
const PALABRAS_KANJI = [
  ["きんようび", "金曜日", "Viernes", ["木曜日", "土曜日", "火曜日"]],
  ["ここのつ", "九つ", "Nueve (cosas)", ["六つ", "七つ", "八つ"]],
  ["かざん", "火山", "Volcán", ["水山", "大山", "火川"]],
  ["きょう", "今日", "Hoy", ["明日", "昨日", "本日"]],
  ["じゅうにがつ", "十二月", "Diciembre", ["十一月", "二月", "十月"]],
  ["そら", "空", "Cielo", ["雨", "海", "山"]],
  ["はなび", "花火", "Fuegos artificiales", ["火花", "花見", "花水"]],
  ["いちおく", "一億", "Cien millones", ["一万", "一千", "十億"]],
  ["ふたり", "二人", "Dos personas", ["一人", "三人", "二八"]],
  ["にんぎょ", "人魚", "Sirena", ["金魚", "魚人", "人貝"]],
  ["あめ", "雨", "Lluvia", ["雪", "雲", "水"]],
  ["さんびゃく", "三百", "Trescientos", ["三千", "二百", "三十"]],
  ["しがつ", "四月", "Abril", ["三月", "九月", "西月"]],
  ["うみ", "海", "Mar", ["毎", "梅", "河"]],
  ["ついたち", "一日", "El día uno (el primero) del mes", ["二日", "一月", "一年"]],
  ["むっつ", "六つ", "Seis (cosas)", ["五つ", "七つ", "八つ"]],
  ["みず", "水", "Agua", ["氷", "木", "火"]],
  ["かわ", "川", "Río", ["山", "小", "三"]],
  ["にせんにじゅうななねん", "二千二十七年", "El año 2027", ["二千二十年", "二千十七年", "二百二十七年"]]
];

const PRACTICA = {
  // ---------- Primera parte, ejercicio 1: transcribe a hiragana ----------
  p1: {
    titulo: "1. Romaji → hiragana", tipo: "kana", destino: "hiragana",
    ayuda: "Transcribe a hiragana. A mano: escribe cada carácter en el recuadro y toca la sugerencia correcta. Con teclado: escribe en romaji y se convierte solo.",
    items: [
      { p: "TOSHOKAN", r: "としょかん", es: "biblioteca" }, { p: "GAKKOU", r: "がっこう", es: "escuela" },
      { p: "GAKUSEI", r: "がくせい", es: "estudiante" }, { p: "DAIGAKU", r: "だいがく", es: "universidad" },
      { p: "EKI", r: "えき", es: "estación" }, { p: "BYOUIN", r: "びょういん", es: "hospital" },
      { p: "NIHONJIN", r: "にほんじん", es: "japonés/japonesa (persona)" }, { p: "BIYOUIN", r: "びよういん", es: "peluquería, salón de belleza" },
      { p: "KOUEN", r: "こうえん", es: "parque" }, { p: "KODOMO", r: "こども", es: "niño/a" },
      { p: "OTOKO", r: "おとこ", es: "hombre" }, { p: "ONNA", r: "おんな", es: "mujer" },
      { p: "HITO", r: "ひと", es: "persona" }, { p: "TSUKUE", r: "つくえ", es: "mesa, escritorio" },
      { p: "KABAN", r: "かばん", es: "bolso, mochila" }, { p: "AKAI", r: "あかい", es: "rojo" },
      { p: "AOI", r: "あおい", es: "azul" }, { p: "KURUMA", r: "くるま", es: "coche" },
      { p: "JITENSHA", r: "じてんしゃ", es: "bicicleta" }, { p: "HIKOUKI", r: "ひこうき", es: "avión" },
      { p: "DENSHA", r: "でんしゃ", es: "tren" }, { p: "CHIISAI", r: "ちいさい", es: "pequeño" },
      { p: "OOKII", r: "おおきい", es: "grande" }, { p: "HIDARI", r: "ひだり", es: "izquierda" },
      { p: "MIGI", r: "みぎ", es: "derecha" }, { p: "UE", r: "うえ", es: "arriba, encima" },
      { p: "SHITA", r: "した", es: "abajo, debajo" }, { p: "SOTO", r: "そと", es: "fuera, exterior" },
      { p: "NAKA", r: "なか", es: "dentro, interior" }, { p: "CHUUGOKU", r: "ちゅうごく", es: "China" }
    ]
  },

  // ---------- Primera parte, ejercicio 2: transcribe a romaji (Hepburn) ----------
  p2: {
    titulo: "2. Hiragana → romaji", tipo: "romaji",
    ayuda: "Transcribe a romaji (Hepburn, como en clase): las vocales largas se escriben como en kana (おう = ou, ゆう = uu).",
    items: [
      { p: "いえ", r: "ie", es: "casa" }, { p: "かさ", r: "kasa", es: "paraguas" }, { p: "さかな", r: "sakana", es: "pescado, pez" },
      { p: "ことし", r: "kotoshi", es: "este año" }, { p: "ざっし", r: "zasshi", es: "revista" },
      { p: "うんどうかい", r: "undoukai", es: "festival deportivo" }, { p: "そら", r: "sora", es: "cielo" },
      { p: "がくせい", r: "gakusei", es: "estudiante" }, { p: "だいがく", r: "daigaku", es: "universidad" },
      { p: "ぶんか", r: "bunka", es: "cultura" }, { p: "えんぴつ", r: "enpitsu", alt: ["empitsu"], es: "lápiz" },
      { p: "かばん", r: "kaban", es: "bolso, mochila" }, { p: "おしょうがつ", r: "oshougatsu", es: "Año Nuevo" },
      { p: "おとうさん", r: "otousan", es: "padre" }, { p: "おかあさん", r: "okaasan", es: "madre" },
      { p: "すみません", r: "sumimasen", es: "disculpe, perdón" }, { p: "とけい", r: "tokei", es: "reloj" },
      { p: "ときどき", r: "tokidoki", es: "a veces" }, { p: "すうじ", r: "suuji", es: "número, cifra" },
      { p: "げつようび", r: "getsuyoubi", es: "lunes" }, { p: "しちがつ", r: "shichigatsu", es: "julio" },
      { p: "ひとつ", r: "hitotsu", es: "uno (cosa)" }, { p: "みっか", r: "mikka", es: "día tres, tres días" },
      { p: "いちおくえん", r: "ichiokuen", es: "cien millones de yenes" }, { p: "つくえ", r: "tsukue", es: "mesa, escritorio" },
      { p: "いす", r: "isu", es: "silla" }, { p: "かぎ", r: "kagi", es: "llave" }, { p: "とうきょう", r: "toukyou", es: "Tokio" },
      { p: "ゆうびんきょく", r: "yuubinkyoku", es: "oficina de correos" }, { p: "きって", r: "kitte", es: "sello" },
      { p: "さいご", r: "saigo", es: "último, final" }, { p: "みらい", r: "mirai", es: "futuro" },
      { p: "となり", r: "tonari", es: "al lado, vecino" }, { p: "なつ", r: "natsu", es: "verano" },
      { p: "つなみ", r: "tsunami", es: "tsunami" }, { p: "じしん", r: "jishin", es: "terremoto" }
    ]
  },

  // ---------- Primera parte, ejercicio 3: transcribe a katakana ----------
  p3: {
    titulo: "3. Romaji → katakana", tipo: "kana", destino: "katakana",
    ayuda: "Transcribe a katakana. A mano: la raya ー es un trazo horizontal, y 小 hace pequeño el último carácter (ャ, ッ...). Con teclado: la vocal larga se escribe repitiendo la vocal (aa, ii...) y sale ー.",
    items: [
      { p: "PASUPOOTO", r: "パスポート", es: "pasaporte" }, { p: "NEKUTAI", r: "ネクタイ", es: "corbata" },
      { p: "KANTORII", r: "カントリー", es: "country, campo" },
      { p: "PUREYAA", r: "プレーヤー", alt: ["プレヤー", "プレイヤー"], es: "jugador, reproductor" },
      { p: "SHABON", r: "シャボン", es: "jabón (pompa)" }, { p: "TEEBURU", r: "テーブル", es: "mesa" },
      { p: "JUUSU", r: "ジュース", es: "zumo" }, { p: "CHIIZU", r: "チーズ", es: "queso" },
      { p: "KURASHIKKU", r: "クラシック", es: "clásico" }, { p: "APAATO", r: "アパート", es: "apartamento" },
      { p: "SURIPPA", r: "スリッパ", es: "zapatillas de casa" }, { p: "CHOKOREETO", r: "チョコレート", es: "chocolate" },
      { p: "SHATSU", r: "シャツ", es: "camisa" }, { p: "RIMOKON", r: "リモコン", es: "mando a distancia" },
      { p: "RAAMEN", r: "ラーメン", es: "ramen" }, { p: "SUTOOBU", r: "ストーブ", es: "estufa" },
      { p: "CHIIMU", r: "チーム", es: "equipo" }, { p: "KYARAMERU", r: "キャラメル", es: "caramelo" },
      { p: "NYUUSU", r: "ニュース", es: "noticias" }, { p: "TAWAA", r: "タワー", es: "torre" }
    ]
  },

  // ---------- Primera parte, ejercicio 4: kana -> kanji y significado ----------
  // Cada palabra da dos preguntas: cómo se escribe en kanji y qué significa.
  // [kana, kanji correcto, significado, [kanji parecidos o de otras palabras]]
  p4: {
    titulo: "4. Kana → kanji y significado", tipo: "opcion",
    ayuda: "Cada palabra sale dos veces: una para elegir su kanji y otra para elegir su significado.",
    items: () => {
      const T = PALABRAS_KANJI;
      const lista = [];
      T.forEach(([kana, kanji, es, malos], i) => {
        lista.push({ pregunta: `${kana} → ¿cómo se escribe en kanji?`, correcta: kanji, incorrectas: malos });
        const otros = _baraja(T.filter((_, j) => j !== i)).slice(0, 3).map((x) => x[2]);
        lista.push({ pregunta: `${kana} (${kanji}) → ¿qué significa?`, correcta: es, incorrectas: otros });
      });
      return lista;
    }
  },

  // ---------- Parte 4 escrita: kana -> kanji, escribiendo el kanji a mano ----------
  p4b: {
    titulo: "4b. Kana → kanji (escribir)", tipo: "kana", destino: "kanji",
    ayuda: "Escribe la palabra en kanji, carácter a carácter (si lleva kana, como 九つ, también se escribe).",
    items: PALABRAS_KANJI.map(([kana, kanji, es]) => ({ p: kana, r: kanji, es }))
  },

  // ---------- Tercera parte: traduce al japonés (se hace ordenando fichas) ----------
  p5: {
    titulo: "5. Español → japonés (ordenar)", tipo: "ordenar",
    items: [
      { es: "¿Qué es esto?", frase: ["これ", "は", "なん", "です", "か"], intrusos: ["それ", "が"] },
      { es: "Eso es un libro.", frase: ["それ", "は", "ほん", "です"], intrusos: ["これ", "か"] },
      { es: "El señor Yamada es profesor de japonés.", frase: ["やまだ", "さん", "は", "にほんご", "の", "せんせい", "です"], intrusos: ["が", "ほん"] },
      { es: "Eso no es una escuela.", frase: ["それ", "は", "がっこう", "では", "ありません"], intrusos: ["じゃ", "です"],
        otras: [["それ", "は", "がっこう", "じゃ", "ありません"]] },
      { es: "Aquella es mi mochila.", frase: ["あれ", "は", "わたし", "の", "かばん", "です"], intrusos: ["それ", "が"] },
      { es: "¿Es usted chino?", frase: ["あなた", "は", "ちゅうごくじん", "です", "か"], intrusos: ["にほんじん", "が"] },
      { es: "Esto es un libro de coreano.", frase: ["これ", "は", "かんこくご", "の", "ほん", "です"], intrusos: ["にほんご", "を"] },
      { es: "Esa estación (de transporte) es bonita.", frase: ["その", "えき", "は", "きれい", "です"], intrusos: ["この", "な"] }
    ]
  },

  // ---------- Tercera parte: traduce al español (se elige la traducción) ----------
  p6: {
    titulo: "6. Japonés → español", tipo: "opcion",
    ayuda: "Elige la traducción correcta de cada frase.",
    items: [
      { pregunta: "これ は えんぴつ です。", correcta: "Esto es un lápiz.",
        incorrectas: ["Esto es un libro.", "Eso es un lápiz.", "¿Esto es un lápiz?"] },
      { pregunta: "あなた は にほんじん です か。", correcta: "¿Es usted japonés?",
        incorrectas: ["Usted es japonés.", "¿Es usted chino?", "¿Es ella japonesa?"] },
      { pregunta: "この ほん は ふるい です。", correcta: "Este libro es viejo.",
        incorrectas: ["Este libro es nuevo.", "Ese libro es viejo.", "Este libro es mío."] },
      { pregunta: "その がっこう の なまえ は 「さくら」 です。", correcta: "El nombre de esa escuela es «Sakura».",
        incorrectas: ["El nombre de esa persona es «Sakura».", "Esa escuela se llama «Tanaka».", "Esa escuela está en «Sakura»."] },
      { pregunta: "おやすみなさい。", correcta: "Buenas noches (que descanses).",
        incorrectas: ["Buenos días.", "Hasta luego.", "Bienvenido."] },
      { pregunta: "それ は にほんご の ざっし です。", correcta: "Eso es una revista de japonés.",
        incorrectas: ["Esto es una revista de japonés.", "Eso es un libro de japonés.", "Eso es una revista de coreano."] },
      { pregunta: "五つ の ほん が あります。", jp: "五{いつ}つ の ほん が あります。", correcta: "Hay cinco libros.",
        incorrectas: ["Hay tres libros.", "Hay cinco lápices.", "Tengo cinco libros nuevos."] },
      { pregunta: "その人 は たなかさん の おかあさん です。", jp: "その 人{ひと} は たなか さん の おかあさん です。", correcta: "Esa persona es la madre del señor Tanaka.",
        incorrectas: ["Esa persona es el padre del señor Tanaka.", "El señor Tanaka es su madre.", "Esa persona es la profesora del señor Tanaka."] },
      { pregunta: "バス で だいがく へ いきます。", correcta: "Voy a la universidad en autobús.",
        incorrectas: ["Voy a la universidad en tren.", "Vengo de la universidad en autobús.", "Voy al hospital en autobús."] },
      { pregunta: "きょう は なんようび ですか。", correcta: "¿Qué día de la semana es hoy?",
        incorrectas: ["¿Qué día del mes es hoy?", "¿Qué día de la semana es mañana?", "¿Hoy es viernes?"] },
      { pregunta: "土曜日 は にほんご の クラス が ありますか。", jp: "土曜日{どようび} は にほんご の クラス が あります か。", correcta: "¿Hay clase de japonés el sábado?",
        incorrectas: ["¿Hay clase de japonés el domingo?", "El sábado hay clase de japonés.", "¿Hay clase de coreano el sábado?"] },
      { pregunta: "五月 一日 は わたし の たんじょうび です。", jp: "五月{ごがつ} 一日{ついたち} は わたし の たんじょうび です。", correcta: "El uno de mayo es mi cumpleaños.",
        incorrectas: ["El cinco de enero es mi cumpleaños.", "El uno de mayo es tu cumpleaños.", "Mi cumpleaños es en mayo y en junio."] },
      { pregunta: "三人 の がくせい は きっさてん に います。", jp: "三人{さんにん} の がくせい は きっさてん に います。", correcta: "Los tres estudiantes están en la cafetería.",
        incorrectas: ["Hay tres estudiantes en la universidad.", "Los dos estudiantes están en la cafetería.", "Los tres profesores están en la cafetería."] },
      { pregunta: "おんがく が すきですか。", correcta: "¿Te gusta la música?",
        incorrectas: ["No me gusta la música.", "¿Te gustan los deportes?", "¿Tienes música?"] },
      { pregunta: "スポーツは あまり すきではありません。", correcta: "No me gustan mucho los deportes.",
        incorrectas: ["Me gustan mucho los deportes.", "No me gusta nada la música.", "No hay deportes."] }
    ]
  },

  // ---------- Tercera parte: ordena las palabras (y mira qué significa) ----------
  p7: {
    titulo: "7. Ordena la frase y traduce", tipo: "ordenar",
    items: [
      { es: "Hay dos gatos.", frase: ["二", "ひき", "の", "ねこ", "が", "います"], intrusos: [], oculta: true, jp: "二{に}ひき の ねこ が います。" },
      { es: "Allí hay un coche rojo y nuevo.", frase: ["あそこ", "に", "あか", "くて", "あたらしい", "くるま", "が", "あります"], intrusos: [], oculta: true,
        otras: [["あか", "くて", "あたらしい", "くるま", "が", "あそこ", "に", "あります"]] },
      { es: "Ese bolso cuesta trescientos euros.", frase: ["その", "かばん", "は", "三百ユーロ", "です"], intrusos: [], oculta: true, jp: "その かばん は 三百{さんびゃく} ユーロ です。" },
      { es: "En la clase hay también mesas y sillas.", frase: ["クラス", "に", "つくえ", "も", "いす", "も", "あります"], intrusos: [], oculta: true,
        otras: [["クラス", "に", "いす", "も", "つくえ", "も", "あります"]] },
      { es: "El cumpleaños de Carolina es el 9 de octubre.", frase: ["カロリナ", "さん", "の", "たんじょうび", "は", "十月", "九日", "です"], intrusos: [], oculta: true, jp: "カロリナ さん の たんじょうび は 十月{じゅうがつ} 九日{ここのか} です。" },
      { es: "Mi amigo (o amiga) vive en Málaga.", frase: ["わたし", "の", "ともだち", "は", "マラガ", "に", "すんでいます"], intrusos: [], oculta: true,
        otras: [["マラガ", "に", "わたし", "の", "ともだち", "は", "すんでいます"]] }
    ]
  },

  // ---------- Tercera parte: forma MASU de los verbos ----------
  p8: {
    titulo: "8. Forma MASU", tipo: "opcion",
    ayuda: "Elige la forma en ます de cada verbo (de la forma del diccionario).",
    items: [
      ["あげる", "あげます", ["あげります", "あげいます", "あげるます"]],
      ["はなす", "はなします", ["はなすます", "はなしります", "はなせます"]],
      ["もつ", "もちます", ["もつます", "もてます", "もります"]],
      ["かう", "かいます", ["かうます", "かります", "かえます"]],
      ["のむ", "のみます", ["のむます", "のんます", "のめます"]],
      ["みる", "みます", ["みるます", "みいます", "みります"]],
      ["くる", "きます", ["くます", "くるます", "こます"]],
      ["たべる", "たべます", ["たべるます", "たべいます", "たべります"]],
      ["およぐ", "およぎます", ["およぐます", "およぎります", "およいます"]],
      ["はしる", "はしります", ["はします", "はしるます", "はしいます"]],
      ["する", "します", ["するます", "すます", "しります"]],
      ["いく", "いきます", ["いくます", "いきります", "いいます"]],
      ["べんきょうする", "べんきょうします", ["べんきょうするます", "べんきょうすます", "べんきょうしります"]]
    ].map(([verbo, ok, mal]) => ({ pregunta: `${verbo} → forma ます`, correcta: ok, incorrectas: mal }))
  }
};
// Orden en que salen en el desplegable
const PARTES_PRACTICA = ["p1", "p2", "p3", "p4", "p4b", "p5", "p6", "p7", "p8"];
