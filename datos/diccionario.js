/* DICCIONARIO de las palabras que salen en frases.js, por tipos. Lo usa ficha-palabra.js para la ficha de cada palabra.

   Cada palabra es:   lectura: ["con kanji", "español", "nota (opcional)"]
     - Si no se suele escribir con kanji, el primer texto va vacío: "".
     - Verbos: lectura: ["con kanji", "español", grupo (1, 2 o 3), "nota (opcional)"]
     - Verbos y adjetivos van en forma de diccionario (たべる, たかい). Sus demás formas las calcula la app.
     - Si dos palabras se escriben igual, la segunda lleva un número: ある (haber) y ある2 (cierto). En frases.js
       se indica cuál es con la barra: ある/ある2.
   Para que una palabra nueva se pueda tocar en el ejercicio, basta con añadirla aquí. */
const DICCIONARIO = {
  nombre: {
    // De los ejercicios de ordenar y de huecos
    たな: ["", "estantería"], スマホ: ["", "móvil, smartphone"], サラダ: ["", "ensalada"], バナナ: ["", "plátano"], あまのがわ: ["天の川", "la Vía Láctea"], あかちゃん: ["赤ちゃん", "bebé"], かえる2: ["", "rana"], かんこくご: ["韓国語", "coreano (idioma)", "País + ご = idioma de ese país."], ちゅうごくじん: ["中国人", "chino/a (persona)", "País + じん = persona de ese país."],
    // Personas y familia
    ひと: ["人", "persona"], かた: ["方", "persona (respetuoso)"], がくせい: ["学生", "estudiante"], せんせい: ["先生", "profesor/a"],
    べんごし: ["弁護士", "abogado/a"], いしゃ: ["医者", "médico/a"], かいしゃいん: ["会社員", "oficinista"], かしゅ: ["歌手", "cantante"],
    ボランティア: ["", "voluntario/a"], さむらい: ["侍", "samurái"], ともだち: ["友だち", "amigo/a"], ゆうじん: ["友人", "amigo/a (algo más formal)"],
    ちじん: ["知人", "conocido/a"], かぞく: ["家族", "familia"], おとうさん: ["お父さん", "padre"], おかあさん: ["お母さん", "madre"],
    ちち: ["父", "mi padre"], はは: ["母", "mi madre"], あに: ["兄", "mi hermano mayor"], あね: ["姉", "mi hermana mayor"], いもうと: ["妹", "hermana pequeña"],
    むすこ: ["息子", "hijo"], ちょうなん: ["長男", "hijo mayor (primer hijo varón)"], ちょうじょ: ["長女", "hija mayor (primera hija)"],
    こ: ["子", "niño/a, chico/a"], こども: ["子ども", "niño/a, hijo/a"], おんなのこ: ["女の子", "niña, chica"], おとこのこ: ["男の子", "niño, chico"],
    おんなのひと: ["女の人", "mujer"], しょうじょ: ["少女", "chica joven", "少女まんが es el manga pensado para chicas (shojo)."],
    しょうねん: ["少年", "chico joven", "少年まんが es el manga pensado para chicos (shonen)."], せいねん: ["青年", "joven, persona joven"],
    おうさま: ["王さま", "rey"], じょおうさま: ["女王さま", "reina"], おうじ: ["王子", "príncipe"], こうちょう: ["校長", "director/a de escuela"],
    こうこうせい: ["高校生", "estudiante de instituto"], だいがくせい: ["大学生", "estudiante universitario/a"], てんさい: ["天才", "genio"],
    がいこくじん: ["外国人", "extranjero/a"], スペインじん: ["スペイン人", "español/a (persona)", "País + じん = persona de ese país."],
    にほんじん: ["日本人", "japonés/a (persona)", "País + じん = persona de ese país."],
    // Cuerpo
    かみ: ["髪 / 紙", "pelo; papel", "Se leen igual: 髪 es «pelo» y 紙 es «papel»."], かお: ["顔", "cara"], め: ["目", "ojo"], みみ: ["耳", "oreja"], くち: ["口", "boca"],
    て: ["手", "mano"], あし: ["足", "pie, pierna"], あしもと: ["足元", "el suelo que pisas, a tus pies"], せ: ["背", "estatura"], むしば: ["虫歯", "caries"],
    // Animales
    いぬ: ["犬", "perro"], ねこ: ["猫", "gato"], こねこ: ["子猫", "gatito"], へび: ["蛇", "serpiente"], さかな: ["魚", "pez, pescado"], きんぎょ: ["金魚", "pez dorado"],
    たこ: ["", "pulpo"], ひつじ: ["羊", "oveja"], きつね: ["", "zorro"], とり: ["鳥", "pájaro"], むし: ["虫", "insecto, bicho"], けむし: ["毛虫", "oruga (con pelos)"],
    にんぎょ: ["人魚", "sirena"],
    // Comida y bebida
    たこやき: ["たこ焼き", "takoyaki (bolitas de pulpo)"], ぎょうざ: ["", "gyoza"], ラーメン: ["", "ramen"], りょうり: ["料理", "cocina, plato"], みかん: ["", "mandarina"],
    りんご: ["", "manzana"], おにぎり: ["", "bola de arroz"], ココナッツ: ["", "coco"], ケーキ: ["", "tarta, pastel"], たまご: ["玉子", "huevo"], ムールがい: ["ムール貝", "mejillón"], なまざかな: ["生魚", "pescado crudo"],
    たべもの: ["食べもの", "comida"], のみもの: ["飲みもの", "bebida"], しょくじ: ["食事", "comida (el acto de comer)"], あさごはん: ["朝ごはん", "desayuno"], ひるごはん: ["昼ごはん", "comida del mediodía"],
    おやつ: ["", "merienda"], みず: ["水", "agua"], おちゃ: ["お茶", "té"], コーヒー: ["", "café"], ビール: ["", "cerveza"], おさけ: ["お酒", "alcohol, sake"], ミルク: ["", "leche"],
    // Lugares
    ところ: ["所", "lugar"], いえ: ["家", "casa"], うち: ["", "mi casa"], へや: ["部屋", "habitación"], にわ: ["庭", "jardín"], たてもの: ["建物", "edificio"], ビル: ["", "edificio (alto, de oficinas)"],
    がっこう: ["学校", "escuela, colegio"], しょうがっこう: ["小学校", "escuela primaria"], ちゅうがっこう: ["中学校", "instituto (de 12 a 15 años)"], こうこう: ["高校", "instituto (de 15 a 18 años)"],
    だいがく: ["大学", "universidad"], こくりつだいがく: ["国立大学", "universidad nacional (pública)"], せんもんがっこう: ["専門学校", "escuela de formación profesional"],
    きょうしつ: ["教室", "aula"], クラス: ["", "clase"], しょくどう: ["食堂", "comedor"], としょかん: ["図書館", "biblioteca"], びょういん: ["病院", "hospital"],
    えき: ["駅", "estación"], きたぐち: ["北口", "salida o entrada norte"], にしぐち: ["西口", "salida o entrada oeste"], ほくもん: ["北門", "puerta norte"], もん: ["門", "portón, puerta de entrada"],
    くうこう: ["空港", "aeropuerto"], こうえん: ["公園", "parque"], こくりつこうえん: ["国立公園", "parque nacional"], ひろば: ["広場", "plaza"], ほんや: ["本屋", "librería"], はなや: ["花屋", "floristería"],
    にくや: ["肉屋", "carnicería"], さかなや: ["魚屋", "pescadería"], コンビニ: ["", "konbini, tienda 24 horas"], デパート: ["", "grandes almacenes"], ばいてん: ["売店", "quiosco, puesto"],
    レストラン: ["", "restaurante"], いんしょくてん: ["飲食店", "local de comidas, restaurante"], ホテル: ["", "hotel"], ぎんこう: ["銀行", "banco"], かいしゃ: ["会社", "empresa"], えいがかん: ["映画館", "cine (el local)"],
    テレビとう: ["テレビ塔", "torre de televisión"], おてら: ["お寺", "templo budista"], じんじゃ: ["神社", "santuario sintoísta"], まち: ["町", "ciudad, pueblo"], むら: ["村", "pueblo, aldea"], みち: ["道", "calle, camino"], ほどう: ["歩道", "acera"],
    くに: ["国", "país"], がいこく: ["外国", "país extranjero"], かいがい: ["海外", "el extranjero (ultramar)"], たいりく: ["大陸", "continente"], とち: ["土地", "terreno"], しゃかい: ["社会", "sociedad"],
    // Posición
    ここ: ["", "aquí", "Serie: ここ (aquí), そこ (ahí), あそこ (allí), どこ (dónde)."], うえ: ["上", "arriba, encima"], した: ["下", "abajo, debajo"], なか: ["中", "dentro"], そと: ["外", "fuera"], みぎ: ["右", "derecha"], ひだり: ["左", "izquierda"], さゆう: ["左右", "izquierda y derecha"],
    うしろ: ["後ろ", "detrás"], あいだ: ["間", "entre, espacio entre dos cosas"], ちかく: ["近く", "cerca, las cercanías"], そば: ["", "al lado, junto a"],
    まえ: ["前", "delante; antes"], あと: ["後", "después"], さき: ["先", "antes, primero"], とうほく: ["東北", "noreste; Tohoku (región de Japón)"],
    // Naturaleza
    き: ["木", "árbol"], はな: ["花", "flor"], もり: ["森", "bosque"], やま: ["山", "montaña"], かざん: ["火山", "volcán"], かわ: ["川", "río"], かせん: ["河川", "ríos (palabra técnica)"], いけ: ["池", "estanque"], うみ: ["海", "mar"], すいでん: ["水田", "arrozal inundado"],
    そら: ["空", "cielo"], あおぞら: ["青空", "cielo azul"], つき: ["月", "luna"], つきみ: ["月見", "contemplar la luna (fiesta de otoño)"], ひ: ["火 / 日", "fuego; día", "Se leen igual: 火 es «fuego» y 日 es «día»."], あめ: ["雨", "lluvia"], おおあめ: ["大雨", "lluvia fuerte"], ゆき: ["雪", "nieve"], てんき: ["天気", "tiempo (atmosférico)"],
    くうき: ["空気", "aire, ambiente"], かふん: ["花粉", "polen"], しょくぶつ: ["植物", "planta"], かい: ["貝", "concha, marisco"],
    // Cosas
    ほん: ["本", "libro"], ざっし: ["雑誌", "revista"], ノート: ["", "cuaderno"], ページ: ["", "página"], てちょう: ["手帳", "agenda"], えんぴつ: ["鉛筆", "lápiz"], まんねんひつ: ["万年筆", "pluma estilográfica"], ペン: ["", "bolígrafo"], かばん: ["", "bolso, mochila"],
    つくえ: ["机", "escritorio, mesa"], テーブル: ["", "mesa"], いす: ["", "silla"], ベッド: ["", "cama"], まど: ["窓", "ventana"], ドア: ["", "puerta"], かびん: ["花瓶", "jarrón"], れいぞうこ: ["冷蔵庫", "nevera"], でんしレンジ: ["電子レンジ", "microondas"], はこ: ["箱", "caja"], おさら: ["お皿", "plato"],
    テレビ: ["", "televisión"], パソコン: ["", "ordenador (personal, portátil)"], コンピュータ: ["", "ordenador"], カメラ: ["", "cámara"], でんわ: ["電話", "teléfono, llamada"], でんき: ["電気", "luz, electricidad"], しんごう: ["信号", "semáforo, señal"],
    くつ: ["靴", "zapatos"], スリッパ: ["", "zapatillas de casa"], コート: ["", "abrigo"], セーター: ["", "jersey"], Tシャツ: ["", "camiseta"], ネクタイ: ["", "corbata"], ぼうし: ["帽子", "sombrero, gorro"], かさ: ["傘", "paraguas"],
    くるま: ["車", "coche"], ちゅうこしゃ: ["中古車", "coche de segunda mano"], でんしゃ: ["電車", "tren"], ちかてつ: ["地下鉄", "metro"], バス: ["", "autobús"], タクシー: ["", "taxi"], バイク: ["", "moto"], カヌー: ["", "canoa"], こぶね: ["小舟", "barca, bote"], じんりきしゃ: ["人力車", "rickshaw (carro tirado por una persona)"],
    おかね: ["お金", "dinero"], プレゼント: ["", "regalo"], おくりもの: ["贈り物", "regalo"], ステッカー: ["", "pegatina"], きって: ["切手", "sello"], てがみ: ["手紙", "carta"], しゃしん: ["写真", "foto"], しろくろしゃしん: ["白黒写真", "foto en blanco y negro"], ぼくとう: ["木刀", "espada de madera"], シャボンだま: ["シャボン玉", "pompa de jabón"], しんぶん: ["新聞", "periódico"],
    // Estudio, trabajo y aficiones
    しごと: ["仕事", "trabajo"], かいぎ: ["会議", "reunión"], テスト: ["", "examen"], しつもん: ["質問", "pregunta"], さくぶん: ["作文", "redacción"], かんじ: ["漢字", "kanji"], じ: ["字", "letra"], なまえ: ["名前", "nombre"], みょうじ: ["名字", "apellido"], いみ: ["意味", "significado"], いけん: ["意見", "opinión"],
    にほんご: ["日本語", "japonés (idioma)", "País + ご = idioma."], えいご: ["英語", "inglés (idioma)"], スペインご: ["スペイン語", "español (idioma)", "País + ご = idioma."], ちゅうごくご: ["中国語", "chino (idioma)", "País + ご = idioma."], ぼご: ["母語", "lengua materna"], げんご: ["言語", "idioma, lengua"], じょうきゅう: ["上級", "nivel avanzado"],
    かいわ: ["会話", "conversación"], どくしょ: ["読書", "lectura (la afición)"], よみもの: ["読みもの", "texto para leer, lectura"], ものがたり: ["物語", "historia, relato"], まんが: ["漫画", "manga"], えいが: ["映画", "película"], おんがく: ["音楽", "música"], うた: ["歌", "canción"], しょどう: ["書道", "caligrafía japonesa"], さどう: ["茶道", "ceremonia del té"],
    テニス: ["", "tenis"], スキー: ["", "esquí"], からて: ["空手", "kárate"], うんどう: ["運動", "ejercicio físico"], れんしゅう: ["練習", "práctica, entrenamiento"], けんがく: ["見学", "visita para aprender (a una fábrica, un museo...)"], えんそく: ["遠足", "excursión"], あそび: ["遊び", "juego, entretenimiento"], きんぎょすくい: ["金魚すくい", "kingyo sukui (pesca de peces dorados)", "Juego de las fiestas japonesas: se intenta sacar peces con una paleta de papel."],
    かいもの: ["買いもの", "compras"], パーティー: ["", "fiesta"], イベント: ["", "evento"], かつどう: ["活動", "actividad"], はつばいちゅう: ["発売中", "a la venta", "中 (ちゅう) detrás de una palabra = «en curso»."], そうこうちゅう: ["走行中", "en marcha (un vehículo)", "中 (ちゅう) detrás de una palabra = «en curso»."],
    // Tiempo
    いま: ["今", "ahora"], きょう: ["今日", "hoy"], あした: ["明日", "mañana (el día siguiente)"], きのう: ["昨日", "ayer"], けさ: ["今朝", "esta mañana"], あさ: ["朝", "mañana (parte del día)"], よる: ["夜", "noche"], そうちょう: ["早朝", "primera hora de la mañana"], ごぜん: ["午前", "de la mañana (a. m.)"], ごご: ["午後", "de la tarde (p. m.)"],
    まいにち: ["毎日", "todos los días"], まいあさ: ["毎朝", "todas las mañanas"], まいばん: ["毎晩", "todas las noches"], いちにちじゅう: ["一日中", "todo el día"], とき: ["時", "momento, cuando", "Detrás de una frase o de nombre + の: «cuando...»."], じかん: ["時間", "tiempo, hora"],
    こんしゅう: ["今週", "esta semana"], らいしゅう: ["来週", "la semana que viene"], せんしゅう: ["先週", "la semana pasada"], らいげつ: ["来月", "el mes que viene"], せんげつ: ["先月", "el mes pasado"], ことし: ["今年", "este año"], らいねん: ["来年", "el año que viene"], しんねん: ["新年", "Año Nuevo"],
    げつようび: ["月曜日", "lunes"], かようび: ["火曜日", "martes"], すいようび: ["水曜日", "miércoles"], もくようび: ["木曜日", "jueves"], きんようび: ["金曜日", "viernes"], どようび: ["土曜日", "sábado"], にちようび: ["日曜日", "domingo"],
    きゅうじつ: ["休日", "día festivo, día libre"], やすみ: ["休み", "descanso, fiesta, vacaciones"], たんじょうび: ["誕生日", "cumpleaños"], ふゆ: ["冬", "invierno"], むかし: ["昔", "antiguamente, hace mucho"], せいしゅん: ["青春", "juventud"], さいきん: ["最近", "últimamente"],
    // Otras
    こと: ["", "cosa, hecho", "Con un verbo delante lo convierte en nombre: 生きること, «vivir»."], ひみつ: ["秘密", "secreto"], き2: ["気", "ánimo, atención"], にんき: ["人気", "popularidad"], びょうき: ["病気", "enfermedad"], じんこう: ["人口", "población"], じんせい: ["人生", "vida (de una persona)"], がっこうせいかつ: ["学校生活", "vida escolar"],
    こだい: ["古代", "antigüedad, época antigua"], えいえん: ["永遠", "eternidad"], ちから: ["力", "fuerza"], そうぞうりょく: ["想像力", "imaginación"], おこない: ["行い", "comportamiento, conducta"], はんぶん: ["半分", "la mitad"], たすう: ["多数", "gran número, mayoría"], ちゃいろ: ["茶色", "marrón"]
  },
  propio: {
    ミゲル: ["", "Miguel (nombre)"], カロリナ: ["", "Carolina (nombre)"], マラガ: ["", "Málaga"],
    さくら: ["", "Sakura (nombre)"], さやか: ["", "Sayaka (nombre)"], けいこ: ["", "Keiko (nombre)"], くみこ: ["", "Kumiko (nombre)"], さちこ: ["", "Sachiko (nombre)"], はるか: ["", "Haruka (nombre)"],
    たなか: ["田中", "Tanaka (apellido)"], うえだ: ["上田", "Ueda (apellido)"], やまだ: ["山田", "Yamada (apellido)"], たかだ: ["高田", "Takada (apellido)"], Aさん: ["", "el señor o la señora A"],
    にほん: ["日本", "Japón"], きょうと: ["京都", "Kioto"], とうきょう: ["東京", "Tokio"], ふくしま: ["福島", "Fukushima"], ふじさん: ["富士山", "monte Fuji"], ちゅうごく: ["中国", "China"], フランス: ["", "Francia"], イタリア: ["", "Italia"], ベルギー: ["", "Bélgica"], パリ: ["", "París"], バルセロナ: ["", "Barcelona"],
    アメリカ: ["", "América, Estados Unidos"], きたアメリカ: ["北アメリカ", "Norteamérica"], みなみアメリカ: ["南アメリカ", "Sudamérica"], なんべい: ["南米", "Sudamérica"], ひがしアフリカ: ["東アフリカ", "África Oriental"], アマゾンがわ: ["アマゾン川", "río Amazonas"], トヨタ: ["", "Toyota"], あさひしんぶん: ["朝日新聞", "Asahi Shimbun (periódico japonés)"]
  },
  pronombre: {
    わたし: ["私", "yo"], わたしたち: ["私たち", "nosotros/as", "たち forma el plural de personas."], あなた: ["", "tú, usted"], きみ: ["君", "tú (informal)"], かれ: ["彼", "él"], かのじょ: ["彼女", "ella; novia"]
  },
  demostrativo: {
    これ: ["", "esto (cerca de mí)", "Va solo, sin nombre detrás. Serie: これ, それ, あれ, どれ."], それ: ["", "eso (cerca de ti)", "Va solo, sin nombre detrás. Serie: これ, それ, あれ, どれ."], あれ: ["", "aquello (lejos de los dos)", "Va solo, sin nombre detrás. Serie: これ, それ, あれ, どれ."],
    この: ["", "este, esta", "Siempre lleva un nombre detrás. Serie: この, その, あの, どの."], その: ["", "ese, esa", "Siempre lleva un nombre detrás. Serie: この, その, あの, どの."], あの: ["", "aquel, aquella", "Siempre lleva un nombre detrás. Serie: この, その, あの, どの."],
    ある2: ["", "cierto, un tal", "No es el verbo ある. あるところに = «en cierto lugar», típico de los cuentos."]
  },
  pregunta: {
    なに: ["何", "qué", "Delante de です se lee なん."], なん: ["何", "qué", "Es なに; se lee なん delante de です y de contadores."], だれ: ["誰", "quién"], どなた: ["", "quién (respetuoso)"], どこ: ["", "dónde"], どれ: ["", "cuál (entre varios)", "Va solo, sin nombre detrás."], どの: ["", "qué, cuál (con un nombre detrás)"],
    どう: ["", "cómo, qué tal"], どんな: ["", "qué tipo de, cómo es", "Siempre lleva un nombre detrás."], なぜ: ["", "por qué"], いくら: ["", "cuánto (dinero)"], いくつ: ["", "cuántos (cosas)"], おいくつ: ["", "cuántos años (respetuoso)"], なんさい: ["何才", "cuántos años (edad)"],
    なんじ: ["何時", "qué hora"], なんようび: ["何曜日", "qué día de la semana"], なんにん: ["何人", "cuántas personas"], なんぞく: ["何足", "cuántos pares (de zapatos, calcetines)"]
  },
  verbo: {
    かえる: ["帰る", "volver", 1],
    ある: ["", "haber, tener, estar (cosas y plantas)", 1, "Para personas y animales se usa いる."], いる: ["", "haber, tener, estar (personas y animales)", 2, "Para cosas y plantas se usa ある."], いる2: ["要る", "necesitar", 1, "Lleva が: おかねがいります。"], する: ["", "hacer", 3],
    いく: ["行く", "ir", 1], くる: ["来る", "venir", 3], でる: ["出る", "salir", 2], だす: ["出す", "sacar; enviar (una carta)", 1], はいる: ["入る", "entrar", 1], いれる: ["入れる", "meter", 2], のる: ["乗る", "subir (a un vehículo), montar", 1, "Lleva に: 電車にのる。"], おりる: ["降りる", "bajar (de un vehículo)", 2], のぼる: ["登る", "subir, escalar", 1], わたる: ["渡る", "cruzar", 1], まがる: ["曲がる", "girar, torcer", 1], とぶ: ["飛ぶ", "volar", 1],
    あるく: ["歩く", "caminar", 1], はしる: ["走る", "correr", 1], およぐ: ["泳ぐ", "nadar", 1], たつ: ["立つ", "ponerse de pie", 1], すすむ: ["進む", "avanzar", 1], かよう: ["通う", "ir con regularidad (a clase, al trabajo)", 1], さんぽする: ["散歩する", "pasear", 3],
    おきる: ["起きる", "levantarse, despertarse", 2], ねる: ["寝る", "dormir, acostarse", 2], やすむ: ["休む", "descansar; faltar (a clase, al trabajo)", 1], あらう: ["洗う", "lavar", 1], きる: ["切る", "cortar", 1], きる2: ["着る", "ponerse (ropa de arriba)", 2],
    たべる: ["食べる", "comer", 2], のむ: ["飲む", "beber", 1], みる: ["見る", "ver, mirar", 2], みえる: ["見える", "verse, estar a la vista", 2, "Lleva が: うみが見える。"], みせる: ["見せる", "enseñar, mostrar", 2], きく: ["聞く", "escuchar; preguntar", 1], よむ: ["読む", "leer", 1], かく: ["書く", "escribir", 1], はなす: ["話す", "hablar", 1], いう: ["言う", "decir", 1], かたる: ["語る", "narrar, hablar de", 1], おしえる: ["教える", "enseñar (a alguien)", 2],
    まなぶ: ["学ぶ", "aprender", 1], べんきょうする: ["勉強する", "estudiar", 3], れんしゅうする: ["練習する", "practicar, entrenar", 3], そつぎょうする: ["卒業する", "graduarse", 3], にゅうがくする: ["入学する", "ingresar en una escuela", 3], わかる: ["分かる", "entender", 1], しる: ["知る", "saber, conocer", 1],
    かう: ["買う", "comprar", 1], うる: ["売る", "vender", 1], かりる: ["借りる", "tomar prestado", 2], かす: ["貸す", "prestar", 1], もつ: ["持つ", "tener, llevar", 1], あげる: ["上げる", "levantar", 2], あげる2: ["", "dar, regalar", 2], さげる: ["下げる", "bajar (algo)", 2], つける: ["", "encender; poner", 2, "火をつける: encender el fuego. 気をつける: tener cuidado."], かける: ["", "hacer (una llamada)", 2, "電話をかける: llamar por teléfono."], かかる: ["", "tardar; costar", 1],
    はたらく: ["働く", "trabajar", 1], たてる: ["建てる", "construir", 2], おこなう: ["行う", "realizar, celebrar", 1], あつめる: ["集める", "reunir, juntar", 2], わける: ["分ける", "dividir, repartir", 2], わかれる: ["分かれる", "dividirse", 2], たす: ["足す", "sumar", 1], たりる: ["足りる", "bastar, ser suficiente", 2],
    あう: ["会う", "encontrarse, quedar (con alguien)", 1], まにあう: ["間に合う", "llegar a tiempo", 1, "Se escribe 間に合う: las tres partes forman una sola expresión."], あそぶ: ["遊ぶ", "jugar, divertirse", 1], すむ: ["住む", "vivir (en un sitio)", 1, "Para decir dónde vives: 〜にすんでいます."], いきる: ["生きる", "vivir, estar vivo", 2], うまれる: ["生まれる", "nacer", 2], なる: ["", "volverse, llegar a ser", 1, "Con adjetivos en い: 〜くなる. Con adjetivos en な: 〜になる."], ふる: ["降る", "caer (lluvia, nieve)", 1], ちがう: ["違う", "ser distinto, no ser así", 1],
    ちゅういする: ["注意する", "tener cuidado, prestar atención", 3], せきめんする: ["赤面する", "sonrojarse, avergonzarse", 3]
  },
  copula: { です: ["", "ser, estar", "No se conjuga como los demás verbos. Forma informal: だ."] },
  adjetivoI: {
    おおきい: ["大きい", "grande"], ちいさい: ["小さい", "pequeño"], ながい: ["長い", "largo"], たかい: ["高い", "alto; caro"], やすい: ["安い", "barato"], ひろい: ["広い", "amplio"], あたらしい: ["新しい", "nuevo"], ふるい: ["古い", "viejo, antiguo (cosas)"], はやい: ["早い", "temprano, pronto, rápido"], ちかい: ["近い", "cercano"], とおい: ["遠い", "lejano"], おおい: ["多い", "abundante, mucho"], すくない: ["少ない", "escaso, poco"],
    あかい: ["赤い", "rojo"], あおい: ["青い", "azul", "También se usa para el verde de los semáforos."], しろい: ["白い", "blanco"], くろい: ["黒い", "negro"], まるい: ["丸い / 円い", "redondo"], あかるい: ["明るい", "luminoso; extrovertido"], かわいい: ["", "mono, bonito"], うつくしい: ["美しい", "hermoso, bello"], かしこい: ["", "inteligente"], おいしい: ["", "delicioso, rico"], さむい: ["寒い", "frío (el clima)"], いたい: ["痛い", "que duele"], いい: ["", "bueno", "Es irregular: よくない, よかった, よくなかった."], たのしい: ["楽しい", "divertido"], つまらない: ["", "aburrido"], おかしい: ["", "extraño, raro"], ほしい: ["", "que se desea, querer (algo)", "Lleva が: Nがほしいです = «quiero N»."]
  },
  adjetivoNa: {
    げんき: ["元気", "con energía, alegre, sano"], きれい: ["", "bonito, limpio", "Acaba en い, pero es un adjetivo en な."], しずか: ["静か", "tranquilo, silencioso"], にぎやか: ["", "animado"], まじめ: ["", "serio, responsable"], ゆうめい: ["有名", "famoso", "Acaba en い, pero es un adjetivo en な."], あんぜん: ["安全", "seguro"], すき: ["好き", "que gusta", "Lleva が: Nがすきです = «me gusta N»."], だいすき: ["大好き", "que encanta", "Lleva が: Nがだいすきです = «me encanta N»."], だいきらい: ["大きらい", "que se odia"], じょうず: ["上手", "hábil, que se da bien", "Lleva が: Nがじょうずです = «se le da bien N»."], こうだい: ["広大", "inmenso, muy extenso"]
  },
  adverbio: {
    とても: ["", "muy"], たくさん: ["", "mucho"], あまり: ["", "no demasiado", "Siempre con el verbo o el adjetivo en negativo."], よく: ["", "a menudo; bien"], すこし: ["少し", "un poco"], たしょう: ["多少", "algo, unos cuantos"], たぶん: ["多分", "quizá, probablemente"], まっすぐ: ["", "recto"], まったく: ["", "en absoluto (con negativo)"], なにも: ["何も", "nada (con negativo)"], そう: ["", "así"], しょうしょう: ["少々", "un momento, un poco (muy cortés)"],
    あるいて: ["歩いて", "andando, a pie", "Es la forma て del verbo 歩く (caminar)."]
  },
  particula: {
    は: ["", "marca el tema de la frase", "Se escribe は, pero se lee «wa». «Hablando de X...»."], が: ["", "marca el sujeto; «pero»", "1) Sujeto, sobre todo con ある, いる, すき, ほしい, いたい. 2) Entre dos frases significa «pero»."],
    を: ["", "marca el complemento directo", "Se lee «o». 1) Lo que recibe la acción: みずをのみます。 2) Con verbos de movimiento, «por» o «de»: こうえんをあるきます。"], に: ["", "en; a; a las", "1) Dónde está algo (con ある, いる, すむ). 2) Cuándo: 7じに. 3) Hacia qué o a quién: 友だちに会う, 電車にのる。"],
    で: ["", "en (donde se hace algo); en, con (medio); por (causa)", "1) Lugar de una acción: 川でおよぎます。 2) Medio: タクシーで行きました。 3) Causa: びょうきで休みました。"], へ: ["", "a, hacia", "Dirección de un movimiento. Se escribe へ, pero se lee «e»."],
    の: ["", "de", "Une nombres, en orden contrario al español: せんせいのほん = «el libro del profesor»."], の2: ["", "convierte la frase en una explicación o en un nombre", "のか al final de una pregunta pide una explicación: «¿por qué será que...?»."],
    と: ["", "y; con; cita de lo que se dice", "1) Une nombres en una lista completa. 2) «Con» alguien. 3) Va detrás de lo que alguien dice: 〜と言いました。"], と2: ["", "si, cuando", "Detrás de un verbo: cuando pasa lo primero, siempre pasa lo segundo."],
    や: ["", "y (lista incompleta)", "Se nombran solo algunos ejemplos; suele acabar en など."], など: ["", "etcétera"], も: ["", "también; tampoco"], よ: ["", "¡...!, ¿eh? (énfasis)", "Al final de la frase, da una información nueva o insiste en ella."], か: ["", "marca la pregunta", "Va al final de la frase y hace de signo de interrogación."], ね: ["", "¿verdad?, ¿no?", "Al final de la frase, busca que el otro esté de acuerdo."],
    から: ["", "desde; porque", "1) Punto de partida en el tiempo o el espacio. 2) Detrás de una frase, da el motivo: おいしいですから。"], まで: ["", "hasta"], ごろ: ["", "sobre, hacia (una hora)", "Aproxima un momento: 7じごろ = «sobre las 7»."], ぐらい: ["", "más o menos, unos", "Aproxima una cantidad: 5キロぐらい = «unos 5 kilos»."], だけ: ["", "solo, solamente"], ばっかり: ["", "nada más que, solo"],
    として: ["", "como, en calidad de"], について: ["", "sobre, acerca de"], とは: ["", "«eso de...»", "Presenta la palabra que se va a definir: Nとは何ですか = «¿qué es N?»."], ように: ["", "como, igual que", "Nのように compara: 人魚のように = «como una sirena»."]
  },
  sufijo: { さん: ["", "señor, señora", "Va detrás del nombre o del apellido de otra persona. Nunca del propio."] },
  conector: { そして: ["", "y, además", "Al principio de una frase, añade algo a lo anterior."] },
  numero: {
    // De los ejercicios de ordenar y de huecos
    ご: ["五", "cinco"], さん2: ["三", "tres"], さんびゃく: ["三百", "trescientos", "100 es ひゃく, pero 300 se dice さんびゃく."], ろくじ: ["六時", "las seis"], "2リットル": ["", "2 litros"], ひとり: ["一人", "una persona", "Contador de personas: 人 (にん)."], ふたり: ["二人", "dos personas", "Contador de personas: 人 (にん)."], よにん: ["四人", "cuatro personas", "Contador de personas: 人 (にん)."], ろくにん: ["六人", "seis personas", "Contador de personas: 人 (にん)."], ななにん: ["七人", "siete personas", "Contador de personas: 人 (にん)."], はちにん: ["八人", "ocho personas", "Contador de personas: 人 (にん)."], きゅうにん: ["九人", "nueve personas", "Contador de personas: 人 (にん)."], じゅうにん: ["十人", "diez personas", "Contador de personas: 人 (にん)."], いっぴき: ["一匹", "uno (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], さんびき: ["三匹", "tres (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], よんひき: ["四匹", "cuatro (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], ごひき: ["五匹", "cinco (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], ろっぴき: ["六匹", "seis (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], ななひき: ["七匹", "siete (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], はっぴき: ["八匹", "ocho (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], きゅうひき: ["九匹", "nueve (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], じゅっぴき: ["十匹", "diez (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."],
    いち: ["一", "uno"], に2: ["二", "dos"],
    // Contador general de cosas (つ)
    ひとつ: ["一つ", "uno (cosa)", "Contador general de cosas: ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお."], ふたつ: ["二つ", "dos (cosas)", "Contador general de cosas (つ)."], みっつ: ["三つ", "tres (cosas)", "Contador general de cosas (つ)."], よっつ: ["四つ", "cuatro (cosas)", "Contador general de cosas (つ)."], いつつ: ["五つ", "cinco (cosas)", "Contador general de cosas (つ)."], むっつ: ["六つ", "seis (cosas)", "Contador general de cosas (つ)."], ななつ: ["七つ", "siete (cosas)", "Contador general de cosas (つ)."], やっつ: ["八つ", "ocho (cosas)", "Contador general de cosas (つ)."], ここのつ: ["九つ", "nueve (cosas)", "Contador general de cosas (つ)."], とお: ["十", "diez (cosas)", "Contador general de cosas. Es el único que no acaba en つ."],
    // Personas (人)
    さんにん: ["三人", "tres personas", "Contador de personas: 人 (にん). Excepciones: ひとり (1) y ふたり (2)."], ごにん: ["五人", "cinco personas", "Contador de personas: 人 (にん)."], しちにん: ["七人", "siete personas", "Contador de personas: 人 (にん). También se dice ななにん."], じゅういちにん: ["十一人", "once personas", "Contador de personas: 人 (にん)."], じゅうごにん: ["十五人", "quince personas", "Contador de personas: 人 (にん)."], ひゃくにん: ["百人", "cien personas", "Contador de personas: 人 (にん)."], いちまんきゅうせんにん: ["一万九千人", "19000 personas", "En japonés se cuenta por «dieces de mil»: 一万 = 10000."], ひゃくまんにん: ["百万人", "un millón de personas", "百万 = cien veces 10000."],
    // Otros contadores
    いちだい: ["一台", "uno (vehículo o máquina)", "Contador de vehículos y máquinas: 台 (だい)."], にひき: ["二匹", "dos (animales pequeños)", "Contador de animales pequeños: 匹 (ひき, びき, ぴき)."], ごさつ: ["五冊", "cinco (libros o cuadernos)", "Contador de libros y cuadernos: 冊 (さつ)."], はちまい: ["八枚", "ocho (cosas planas)", "Contador de cosas planas: 枚 (まい)."], ごキロ: ["", "5 kilos"], にリットル: ["", "2 litros"],
    // Edad (才)
    にさい: ["二才", "dos años (edad)", "Contador de edad: 才 (さい)."], さんさい: ["三才", "tres años (edad)", "Contador de edad: 才 (さい)."], ごさい: ["五才", "cinco años (edad)", "Contador de edad: 才 (さい)."], ろくさい: ["六才", "seis años (edad)", "Contador de edad: 才 (さい)."], きゅうさい: ["九才", "nueve años (edad)", "Contador de edad: 才 (さい)."], ごじゅっさい: ["五十才", "50 años (edad)", "Contador de edad: 才 (さい)."], はちじゅっさい: ["八十才", "80 años (edad)", "Contador de edad: 才 (さい)."],
    // Dinero (円)
    さんびゃくえん: ["三百円", "300 yenes", "100 es ひゃく, pero 300 se dice さんびゃく."], せんえん: ["千円", "1000 yenes"], きゅうせんえん: ["九千円", "9000 yenes"], ひゃくまんえん: ["百万円", "un millón de yenes", "百万 = cien veces 10000."], いちおくえん: ["一億円", "cien millones de yenes"],
    // Horas y minutos
    いちじ: ["一時", "la una"], さんじ: ["三時", "las tres"], よじ: ["四時", "las cuatro", "Se dice よじ, no «よんじ»."], ごじ: ["五時", "las cinco"], しちじ: ["七時", "las siete"], はちじ: ["八時", "las ocho"], じゅうじ: ["十時", "las diez"], じゅういちじ: ["十一時", "las once"], じゅうにじ: ["十二時", "las doce"], しちじはん: ["七時半", "las siete y media"], はちじはん: ["八時半", "las ocho y media"], ごふん: ["五分", "cinco minutos"], じゅっぷん: ["十分", "diez minutos"], にじゅっぷん: ["二十分", "veinte minutos"], いちじかん: ["一時間", "una hora (duración)", "時 es la hora del reloj; 時間, lo que dura algo."], にじかん: ["二時間", "dos horas (duración)", "時 es la hora del reloj; 時間, lo que dura algo."],
    // Fechas
    いつか: ["五日", "día 5 del mes", "Los días del 1 al 10 tienen lectura propia."], じゅういちにち: ["十一日", "día 11 del mes"], じゅうさんにち: ["十三日", "día 13 del mes"], じゅうろくにち: ["十六日", "día 16 del mes"], にじゅうごにち: ["二十五日", "día 25 del mes"], さんびゃくろくじゅうごにち: ["三百六十五日", "365 días"], しがつ: ["四月", "abril", "Se dice しがつ, no «よんがつ»."], ごがつ: ["五月", "mayo"], くがつ: ["九月", "septiembre", "Se dice くがつ, no «きゅうがつ»."], さんかげつ: ["三か月", "tres meses (duración)", "か月 (かげつ) cuenta meses de duración."], いちねん: ["一年", "un año"], にねんまえ: ["二年前", "hace dos años", "Duración + 前 (まえ) = «hace...»."], にせんにじゅうねん: ["二〇二〇年", "año 2020"], せんきゅうひゃくきゅうじゅうねん: ["一九九〇年", "año 1990"]
  },
  expresion: {
    おはよう: ["", "buenos días"], ありがとう: ["", "gracias"], ございます: ["", "da cortesía a おはよう y ありがとう"], よろしく: ["", "encantado/a; cuento contigo", "Se usa al presentarse o al pedir un favor."],
    はい: ["", "sí"], いいえ: ["", "no"], すみません: ["", "perdone, perdón; gracias"], はじめまして: ["", "encantado/a (al conocer a alguien)"], おさき: ["お先", "antes (respetuoso)", "Es 先 (antes) con la お de cortesía."], しつれいします: ["失礼します", "con permiso, disculpe", "Literalmente «hago una descortesía»."], おつかれさまでした: ["お疲れさまでした", "gracias por tu esfuerzo", "Se dice a los compañeros al terminar el trabajo."],
    ください: ["下さい", "por favor, deme", "1) Nを + ください: pedir una cosa. 2) Verbo en forma て + ください: pedir que alguien haga algo."], おねがいします: ["お願いします", "por favor"], おまち: ["お待ち", "esperar (muy cortés)", "Viene de まつ (esperar). おまちください = «espere, por favor»."], いただきます: ["", "itadakimasu", "Se dice antes de empezar a comer."], ごちそうさま: ["", "gochisosama", "Se dice al terminar de comer, para dar las gracias por la comida."], おめでとう: ["", "felicidades"],
    おげんき: ["お元気", "¿bien?, ¿con salud?", "Es 元気 con la お de cortesía. Sobre uno mismo se dice げんき, sin お."]
  }
};
