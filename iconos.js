/* Iconos del vocabulario (se carga antes de app.js).
   Los dibujos son de OpenMoji (https://openmoji.org), licencia CC BY-SA 4.0: son gratis,
   solo piden que se cite la fuente (está en Configuración).
   Cada línea une una tarjeta con su icono:
     "japonés|español" (exactamente como en ejemplos.js) : nombre del archivo en la carpeta iconos/ (sin ".svg")
   El emoji del comentario es solo para que veas de qué dibujo se trata.
   Para añadir uno: busca el emoji en https://openmoji.org, descarga su SVG en color,
   guárdalo en la carpeta iconos/ y copia aquí una línea con su nombre de archivo. */
const ICONOS = {
  // Saludos y expresiones
  "もしもし|Diga... oiga...": "1F4DE", // 📞
  "だいじょうぶ|Tranquilo, seguro, sin problemas": "1F44C", // 👌
  // Palabras interrogativas
  "なに|Qué · también: なん": "2753", // ❓
  // Números
  "ゼロ|Cero": "0030-FE0F-20E3", // 0️⃣
  "れい|Cero": "0030-FE0F-20E3", // 0️⃣
  "いち|Uno": "0031-FE0F-20E3", // 1️⃣
  "に|Dos": "0032-FE0F-20E3", // 2️⃣
  "さん|Tres": "0033-FE0F-20E3", // 3️⃣
  "し|Cuatro": "0034-FE0F-20E3", // 4️⃣
  "ご|Cinco": "0035-FE0F-20E3", // 5️⃣
  "ろく|Seis": "0036-FE0F-20E3", // 6️⃣
  "しち|Siete": "0037-FE0F-20E3", // 7️⃣
  "はち|Ocho": "0038-FE0F-20E3", // 8️⃣
  "きゅう|Nueve": "0039-FE0F-20E3", // 9️⃣
  "く|Nueve": "0039-FE0F-20E3", // 9️⃣
  "じゅう|Diez": "1F51F", // 🔟
  "ひとつ|Uno": "0031-FE0F-20E3", // 1️⃣
  "ふたつ|Dos": "0032-FE0F-20E3", // 2️⃣
  "みっつ|Tres": "0033-FE0F-20E3", // 3️⃣
  "よっつ|Cuatro": "0034-FE0F-20E3", // 4️⃣
  "むつ|Seis": "0036-FE0F-20E3", // 6️⃣
  "ななつ|Siete": "0037-FE0F-20E3", // 7️⃣
  "やっつ|Ocho": "0038-FE0F-20E3", // 8️⃣
  "ここのつ|Nueve": "0039-FE0F-20E3", // 9️⃣
  "とお|Diez": "1F51F", // 🔟
  "ひとり|Una persona": "1F9CD", // 🧍
  "ふたり|Dos personas": "1F9D1-200D-1F91D-200D-1F9D1", // 🧑‍🤝‍🧑
  // Días de la semana
  "げつようび|Lunes": "1F319", // 🌙
  "かようび|Martes": "1F525", // 🔥
  "すいようび|Miércoles": "1F4A7", // 💧
  "もくようび|Jueves": "1F333", // 🌳
  "きんようび|Viernes": "1FA99", // 🪙
  "どようび|Sábado": "1FAA8", // 🪨
  "にちようび|Domingo": "2600", // ☀
  // Estaciones y clima
  "はる|Primavera": "1F338", // 🌸
  "なつ|Verano": "1F33B", // 🌻
  "あき|Otoño": "1F341", // 🍁
  "ふゆ|Invierno": "26C4", // ⛄
  "なつやすみ|Vacaciones de verano": "1F3D6", // 🏖
  "てんき|Tiempo atmosférico": "1F324", // 🌤
  "あめ|Lluvia": "1F327", // 🌧
  "ゆき|Nieve": "2744", // ❄
  "かぜ|Viento": "1F4A8", // 💨
  "くもる|Nublarse": "2601", // ☁
  "はれる|Despejarse": "2600", // ☀
  "さむい|Frío (clima)": "1F976", // 🥶
  "あつい|Caluroso (clima)": "1F975", // 🥵
  "かさ|Paraguas": "2602", // ☂
  // Momentos del día y reloj
  "あさ|Mañana": "1F305", // 🌅
  "ゆうがた|Atardecer": "1F307", // 🌇
  "ばん|Noche": "1F303", // 🌃
  "よる|Noche": "1F303", // 🌃
  "じかん|Tiempo/hora": "23F3", // ⏳
  "とけい|Reloj": "23F0", // ⏰
  "カレンダー|Calendario": "1F4C5", // 📅
  // Familia
  "かぞく|Familia": "1F46A", // 👪
  "おじいさん|Abuelo": "1F474", // 👴
  "おばあさん|Abuela": "1F475", // 👵
  "こども|Niño": "1F9D2", // 🧒
  // Personas y profesiones
  "ひと|Persona": "1F9D1", // 🧑
  "おとこ|Hombre, varón": "1F468", // 👨
  "おんな|Mujer, hembra": "1F469", // 👩
  "おとこのこ|Chico": "1F466", // 👦
  "おんなのこ|Chica": "1F467", // 👧
  "ともだち|Amigo": "1F9D1-200D-1F91D-200D-1F9D1", // 🧑‍🤝‍🧑
  "せんせい|Profesor": "1F9D1-200D-1F3EB", // 🧑‍🏫
  "がくせい|Estudiante": "1F9D1-200D-1F393", // 🧑‍🎓
  "いしゃ|Médico": "1F9D1-200D-2695-FE0F", // 🧑‍⚕️
  "みんな|Todos": "1F465", // 👥
  // Cuerpo
  "かお|Cara, rostro": "1F642", // 🙂
  "め|Ojo": "1F441", // 👁
  "みみ|Oreja": "1F442", // 👂
  "はな|Nariz": "1F443", // 👃
  "くち|Boca": "1F444", // 👄
  "は|Diente": "1F9B7", // 🦷
  "て|Mano": "270B", // ✋
  "あし|Pie/pierna": "1F9B5", // 🦵
  "からだ|Cuerpo": "1F9CD", // 🧍
  "こえ|Voz": "1F5E3", // 🗣
  // Salud y vida
  "びょういん|Hospital": "1F3E5", // 🏥
  "びょうき|Enfermedad": "1F912", // 🤒
  "くすり|Medicina": "1F48A", // 💊
  "かぜ|Resfriado": "1F927", // 🤧
  "いたい|Doloroso": "1F915", // 🤕
  "げんき|Ánimo, vigor, fuerza": "1F4AA", // 💪
  "うまれる|Nacer": "1F476", // 👶
  "けっこんする|Casarse": "1F492", // 💒
  // Comida
  "たべもの|Comida": "1F372", // 🍲
  "あさごはん|Desayuno": "1F373", // 🍳
  "ばんごはん|Cena": "1F35B", // 🍛
  "ごはん|Arroz cocido": "1F35A", // 🍚
  "おべんとう|Bento (comida fría en cajitas)": "1F371", // 🍱
  "パン|Pan": "1F35E", // 🍞
  "たまご|Huevo": "1F95A", // 🥚
  "にく|Carne": "1F356", // 🍖
  "ぎゅうにく|Carne de vacuno": "1F969", // 🥩
  "ぶたにく|Carne de cerdo": "1F953", // 🥓
  "とりにく|Carne de pollo": "1F357", // 🍗
  "さかな|Pescado, pez": "1F41F", // 🐟
  "やさい|Vegetales": "1F966", // 🥦
  "くだもの|Fruta": "1F34E", // 🍎
  "おかし|Pastel": "1F370", // 🍰
  "バター|Mantequilla": "1F9C8", // 🧈
  "しお|Sal": "1F9C2", // 🧂
  // Bebidas
  "のみもの|Bebida": "1F9C3", // 🧃
  "みず|Agua": "1F4A7", // 💧
  "おちゃ|Té": "1F375", // 🍵
  "ぎゅうにゅう|Leche": "1F95B", // 🥛
  "おさけ|Sake, alcohol": "1F376", // 🍶
  "たばこ|Tabaco": "1F6AC", // 🚬
  // Mesa y cocina
  "コップ|Vaso": "1F943", // 🥃
  "ちゃわん|Bol": "1F963", // 🥣
  "スプーン|Cuchara": "1F944", // 🥄
  "フォーク|Tenedor": "1F374", // 🍴
  "ナイフ|Cuchillo": "1F52A", // 🔪
  "はし|Palillos para comer": "1F962", // 🥢
  // Ropa y accesorios
  "ふく|Ropa": "1F45A", // 👚
  "うわぎ|Chaqueta": "1F9E5", // 🧥
  "コート|Abrigo": "1F9E5", // 🧥
  "シャツ|Camiseta": "1F455", // 👕
  "ワイシャツ|Camisa": "1F454", // 👔
  "スカート|Falda": "1F457", // 👗
  "ズボン|Pantalones": "1F456", // 👖
  "ネクタイ|Corbata": "1F454", // 👔
  "くつ|Zapatos": "1F45F", // 👟
  "くつした|Calcetines": "1F9E6", // 🧦
  "ぼうし|Sombrero": "1F452", // 👒
  "めがね|Gafas": "1F453", // 👓
  "かばん|Maleta": "1F45C", // 👜
  // Casa y habitaciones
  "いえ|Casa": "1F3E0", // 🏠
  "うち|Casa": "1F3E1", // 🏡
  "アパート|Apartamento": "1F3E2", // 🏢
  "エレベーター|Ascensor": "1F6D7", // 🛗
  "と|Puerta": "1F6AA", // 🚪
  "ドア|Puerta": "1F6AA", // 🚪
  "まど|Ventana": "1FA9F", // 🪟
  "かぎ|Llave": "1F511", // 🔑
  "ふろ|Baño japonés": "1F6C1", // 🛁
  "トイレ|Aseo": "1F6BD", // 🚽
  "おてあらい|Lavabo": "1F6BB", // 🚻
  // Muebles y objetos del hogar
  "ベッド|Cama": "1F6CF", // 🛏
  "いす|Silla": "1FA91", // 🪑
  "かびん|Florero": "1F3FA", // 🏺
  "はこ|Caja": "1F4E6", // 📦
  "でんき|Electricidad": "1F4A1", // 💡
  "せっけん|Jabón": "1F9FC", // 🧼
  // Lugares y edificios
  "がっこう|Escuela": "1F3EB", // 🏫
  "だいがく|Universidad": "1F393", // 🎓
  "えき|Estación": "1F689", // 🚉
  "ぎんこう|Banco": "1F3E6", // 🏦
  "ゆうびんきょく|Oficina de correos": "1F3E3", // 🏣
  "こうえん|Parque": "1F333", // 🌳
  "デパート|Grandes almacenes": "1F3EC", // 🏬
  "みせ|Tienda": "1F3EA", // 🏪
  "やおや|Tienda / verdulería": "1F955", // 🥕
  "レストラン|Restaurante": "1F37D", // 🍽
  "ホテル|Hotel": "1F3E8", // 🏨
  "えいがかん|Sala de cine": "1F3A6", // 🎦
  "プール|Piscina": "1F3CA", // 🏊
  "まち|Ciudad": "1F3D9", // 🏙
  // Posición y direcciones
  "うえ|Encima/arriba": "2B06", // ⬆
  "した|Parte de abajo, inferior": "2B07", // ⬇
  "みぎ|Derecha": "27A1", // ➡
  "ひだり|Izquierda": "2B05", // ⬅
  "みち|Camino": "1F6E3", // 🛣
  "ちず|Mapa": "1F5FA", // 🗺
  // Transporte
  "でんしゃ|Tren": "1F683", // 🚃
  "ちかてつ|Metro": "1F687", // 🚇
  "バス|Bus": "1F68C", // 🚌
  "タクシー|Taxi": "1F695", // 🚕
  "くるま|Coche": "1F697", // 🚗
  "じどうしゃ|Automóvil": "1F699", // 🚙
  "じてんしゃ|Bicicleta": "1F6B2", // 🚲
  "ひこうき|Avión": "2708", // ✈
  "きっぷ|Ticket, billete, entrada": "1F3AB", // 🎫
  // Naturaleza y animales
  "き|Árbol": "1F333", // 🌳
  "はな|Flor": "1F337", // 🌷
  "やま|Montaña": "26F0", // ⛰
  "かわ|Río": "1F3DE", // 🏞
  "うみ|Mar": "1F30A", // 🌊
  "ほし|Estrella": "2B50", // ⭐
  "はし|Puente": "1F309", // 🌉
  "どうぶつ|Animal": "1F43E", // 🐾
  "とり|Pájaro": "1F426", // 🐦
  // Colores
  "いろ|Color": "1F3A8", // 🎨
  "あかい|Rojo": "1F534", // 🔴
  "あおい|Azul": "1F535", // 🔵
  "きいろ|Amarillo": "1F7E1", // 🟡
  "しろい|Blanco": "26AA", // ⚪
  "くろい|Negro": "26AB", // ⚫
  "ちゃいろ|Marrón": "1F7E4", // 🟤
  // Escuela y estudio
  "じゅぎょう|Clase (como actividad)": "1F9D1-200D-1F3EB", // 🧑‍🏫
  "しゅくだい|Deberes para casa": "1F4DD", // 📝
  "テスト|Examen": "1F4AF", // 💯
  "しつもん|Pregunta": "2753", // ❓
  "ほん|Libro": "1F4D5", // 📕
  "しんぶん|Periódico": "1F4F0", // 📰
  "ノート|Cuaderno": "1F4D3", // 📓
  "ことば|Palabra": "1F4AC", // 💬
  "べんきょうする|Estudiar": "1F4DA", // 📚
  // Escritura y papelería
  "えんぴつ|Lápiz": "270F", // ✏
  "ペン|Boli": "1F58A", // 🖊
  "ボールペン|Bolígrafo": "1F58A", // 🖊
  "まんねんひつ|Pluma estilográfica": "1F58B", // 🖋
  "かみ|Papel": "1F4C4", // 📄
  "てがみ|Carta": "2709", // ✉
  "ばんごう|Número": "1F522", // 🔢
  // Medios y tecnología
  "テレビ|Televisión": "1F4FA", // 📺
  "ラジオ|Radio": "1F4FB", // 📻
  "でんわ|Teléfono": "260E", // ☎
  "カメラ|Cámara": "1F4F7", // 📷
  "フィルム|Película, carrete de fotos, film": "1F39E", // 🎞
  "しゃしん|Foto": "1F4F8", // 📸
  "テープ|Cinta, cassette": "1F4FC", // 📼
  "レコード|Disco": "1F4BF", // 💿
  // Arte, música y ocio
  "おんがく|Música": "1F3B5", // 🎵
  "うた|Canción": "1F3A4", // 🎤
  "ギター|Guitarra": "1F3B8", // 🎸
  "え|Cuadro": "1F5BC", // 🖼
  "えいが|Cine/película": "1F3AC", // 🎬
  "スポーツ|Deporte": "26BD", // ⚽
  "パーティー|Fiesta": "1F389", // 🎉
  "さんぽする|Pasear": "1F6B6", // 🚶
  "りょこうする|Viajar": "1F5FA", // 🗺
  // Dinero, compras y trabajo
  "おかね|Dinero": "1F4B0", // 💰
  "えん|Yen/es": "1F4B4", // 💴
  "かいもの|Compra/s": "1F6CD", // 🛍
  "しごと|Trabajo": "1F4BC", // 💼
  "にもつ|Equipaje": "1F9F3", // 🧳
  // Adjetivos い: tamaño y forma
  "おもい|Pesado": "1F3CB", // 🏋
  // Adjetivos い: estado y tiempo
  "くらい|Oscuro": "1F311", // 🌑
  "あつい|Caliente (materia)": "1F525", // 🔥
  "つめたい|Frío (materia)": "1F9CA", // 🧊
  "つよい|Fuerte": "1F4AA", // 💪
  // Adjetivos い: gustos y sensaciones
  "おいしい|Rico, sabroso, bueno": "1F60B", // 😋
  "あまい|Dulce": "1F36C", // 🍬
  "からい|Picante": "1F336", // 🌶
  "たのしい|Divertido": "1F604", // 😄
  "かわいい|Bonito, mono": "1F970", // 🥰
  "あぶない|Peligroso": "26A0", // ⚠
  // Adjetivos な
  "しずか|Silencioso": "1F92B", // 🤫
  "すき|Gusta": "1F44D", // 👍
  "だいすき|Que gusta mucho": "1F60D", // 😍
  "きらい|Odiar": "1F44E", // 👎
  // Verbos de movimiento
  "あるく|Andar": "1F6B6", // 🚶
  "はしる|Correr": "1F3C3", // 🏃
  "およぐ|Nadar": "1F3CA", // 🏊
  "のぼる|Subir, ascender": "1F9D7", // 🧗
  // Verbos de la vida diaria
  "ねる|Dormir, acostarse": "1F634", // 😴
  "たべる|Comer": "1F374", // 🍴
  "のむ|Beber": "1F964", // 🥤
  "あびる|Bañarse": "1F6BF", // 🚿
  "みがく|Pulir, cepillar": "1FAA5", // 🪥
  "せんたくする|Hacer la colada": "1F9FA", // 🧺
  "そうじする|Limpiar": "1F9F9", // 🧹
  "はたらく|Trabajar": "1F4BC", // 💼
  "すわる|Sentarse": "1FA91", // 🪑
  "あそぶ|Jugar": "1F3AE", // 🎮
  // Verbos de comunicación y mente
  "はなす|Hablar": "1F5E3", // 🗣
  "きく|Escuchar": "1F442", // 👂
  "うたう|Cantar": "1F3A4", // 🎤
  "よむ|Leer": "1F4D6", // 📖
  "かく|Escribir": "270D", // ✍
  "みる|Mirar": "1F440", // 👀
  "おしえる|Enseñar": "1F9D1-200D-1F3EB", // 🧑‍🏫
  // Verbos de manipular, dar y recibir
  "きる|Cortar": "2702", // ✂
  "つくる|Fabricar": "1F528", // 🔨
  "かう|Comprar": "1F6D2", // 🛒
  "つける|Encender": "1F4A1", // 💡
  // Verbos de estado y cambio
  "さく|Florecer": "1F338", // 🌸
  "まつ|Esperar": "23F3", // ⏳
  // Extra: Naturaleza y animales
  "うま|caballo": "1F40E", // 🐎
  "ぞう|elefante": "1F418", // 🐘
  "たこ|pulpo": "1F419", // 🐙
  "いか|calamar": "1F991", // 🦑
  "かに|cangrejo": "1F980", // 🦀
  "たぬき|mapache": "1F99D", // 🦝
  "きつね|zorro": "1F98A", // 🦊
  "いぬ|perro": "1F415", // 🐕
  "ねこ|gato": "1F408", // 🐈
  "うさぎ|conejo": "1F407", // 🐇
  "へび|serpiente": "1F40D", // 🐍
  "とら|tigre": "1F405", // 🐅
  "わに|cocodrilo": "1F40A", // 🐊
  "ひつじ|oveja": "1F411", // 🐑
  "くま|oso": "1F43B", // 🐻
  "うし|vaca": "1F404", // 🐄
  "ぶた|cerdo": "1F416", // 🐖
  "さる|mono": "1F412", // 🐒
  "かめ|tortuga": "1F422", // 🐢
  "ライオン|león": "1F981", // 🦁
  // Extra: Comida
  "すし|sushi": "1F363", // 🍣
  "すいか|sandía": "1F349", // 🍉
  "みかん|mandarina": "1F34A", // 🍊
  "こめ|arroz (grano en crudo)": "1F33E", // 🌾
  "もも|melocotón": "1F351", // 🍑
  "なす|berenjena": "1F346", // 🍆
  "せんべい|galletas de arroz saladas": "1F358", // 🍘
  "おだんご|bolitas de mochi": "1F361", // 🍡
  "ぎょうざ|gyoza": "1F95F", // 🥟
  "つきみうどん|fideos gordos con huevo": "1F35C", // 🍜
  // Bebidas
  "コーヒー|café": "2615", // ☕
  // Extra: Personas y profesiones
  "ひとびと|gente": "1F465", // 👥
  "ろうじん|anciano/a": "1F9D3", // 🧓
  "おう|rey": "1F934", // 🤴
  "きょうし|profesor/a (manera humilde)": "1F9D1-200D-1F3EB", // 🧑‍🏫
  "かんごし|enfermero/a": "1F9D1-200D-2695-FE0F", // 🧑‍⚕️
  "べんごし|abogado/a": "2696", // ⚖
  "かいしゃいん|oficinista": "1F9D1-200D-1F4BC", // 🧑‍💼
  "りょうりにん|cocinero/a": "1F9D1-200D-1F373", // 🧑‍🍳
  "コック|cocinero/a (otra palabra)": "1F9D1-200D-1F373", // 🧑‍🍳
  "エンジニア|ingeniero/a": "1F9D1-200D-1F527", // 🧑‍🔧
  "けいさつかん|policía": "1F46E", // 👮
  "パイロット|piloto": "1F9D1-200D-2708-FE0F", // 🧑‍✈️
  // Extra: Lugares y edificios
  "くうこう|aeropuerto": "1F6EB", // 🛫
  "こうこう|instituto": "1F3EB", // 🏫
  "びよういん|salón de belleza": "1F487", // 💇
  "はなや|floristería": "1F490", // 💐
  "せかい|mundo": "1F30D", // 🌍
  // Extra: Naturaleza y animales
  "つき|luna": "1F315", // 🌕
  // Estaciones y clima
  "こおり|hielo": "1F9CA", // 🧊
  // Cuerpo
  "しんぞう|corazón (anatómico)": "1FAC0", // 🫀
  // Mesa y cocina
  "おはし|palillos para comer": "1F962", // 🥢
  // Escritura y papelería
  "てちょう|agenda": "1F4D2", // 📒
  // Transporte
  "ふね|barco": "1F6A2", // 🚢
  // Arte, música y ocio
  "からて|kárate": "1F94B", // 🥋
  "とりい|puerta del templo": "26E9", // ⛩
  "たいこ|tambor tradicional japonés": "1F941", // 🥁
  "がっき|instrumento musical (también semestre)": "1F3BB", // 🎻
  // Dinero, compras y trabajo
  "ユーロ|euros": "1F4B6", // 💶
  // Extra: Palabras sueltas útiles
  "あい|amor": "2764", // ❤
  "せいこう|éxito": "1F3C6", // 🏆
  "そうじ|limpieza": "1F9F9", // 🧹
  "せいかい|respuesta correcta": "2705", // ✅
  "ゆうき|valor, valentía": "1F981", // 🦁
  // Extra: Números
  "よん|4": "0034-FE0F-20E3", // 4️⃣
  "なな|7": "0037-FE0F-20E3", // 7️⃣
  // Extra: Verbos de la vida diaria
  "のみます|beber": "1F964", // 🥤
  "あるきます|caminar": "1F6B6", // 🚶
  // Saludos y despedidas
  "こんにちは|hola (con luz del día)": "1F44B", // 👋
  "こんばんは|buenas noches (sin luz)": "1F319", // 🌙
  "おやすみなさい|que descanses (hasta mañana)": "1F634", // 😴
  "はじめまして|encantado de conocerle": "1F91D", // 🤝
  "げんきです|bien": "1F60A", // 😊
  // Cortesía y trabajo
  "ありがとう ございます|muchas gracias": "1F64F", // 🙏
  "すみません|perdone, para llamar la atención": "1F64B", // 🙋
  "かんぱい|¡salud!": "1F37B", // 🍻
};
