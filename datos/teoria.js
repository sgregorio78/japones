// TEORÍA: los apuntes de clase, en el orden en que se tomaron (sección "Teoría" de app.js).
//
// Cada bloque es una parte de una clase: { fecha, titulo, cat, texto }
//   fecha:  "AAAA-MM-DD" (año-mes-día, así se ordenan solas). "" = sin fecha (van al final).
//   cat:    la categoría, para poder repasar por separado (ver CATEGORIAS_TEORIA).
//   temas:  (opcional) temas que trata, aunque sean de otra categoría (ver TEMAS_TEORIA). Ej.: temas: ["adjetivos"]
//   texto:  el contenido en formato Markdown sencillo, el mismo que apuntes/apuntes-clase.md:
//             - punto de una lista          (con 2 espacios delante, un punto dentro de otro)
//             **negrita**   *cursiva*
//             | tabla | con | columnas |   (la segunda fila, | --- | --- |, separa la cabecera)
//           Va entre comillas invertidas (`...`) para poder escribir varias líneas seguidas.
// Para añadir los apuntes de una clase nueva, copia un bloque, cambia sus datos y recarga la página.

const CATEGORIAS_TEORIA = [
  ["hiragana", "Hiragana"],
  ["katakana", "Katakana"],
  ["kanji", "Kanji"],
  ["gramatica", "Gramática"],
  ["vocabulario", "Vocabulario"],
  ["expresiones", "Expresiones"],
  ["curiosidades", "Curiosidades"],
  ["ejercicios", "Ejercicios"]
];

// Temas: filtros que juntan bloques de distintas categorías (salen con ★ en la pestaña Teoría)
const TEMAS_TEORIA = [
  ["adjetivos", "Adjetivos"],
  ["nombres", "Nombres"],
  ["verbos", "Verbos"]
];
const TEORIA = [
  { fecha: "2026-09-09", cat: "hiragana", titulo: "Escritura vertical y horizontal",
    texto: `
- **たてがき** (*tategaki*): escritura vertical. Se escribe de arriba abajo, y las columnas van de derecha a izquierda.
- **よこがき** (*yokogaki*): escritura horizontal. Se escribe de izquierda a derecha, y las filas van de arriba abajo.
- Trazo horizontal: de izquierda a derecha. Trazo vertical: de arriba abajo.
` },
  { fecha: "2026-09-09", cat: "hiragana", titulo: "Vocales: あ い う え お",
    texto: `
| Japonés | Español |
|---|---|
| あおい | azul |
| うえ | arriba |
| いえ | casa |
| え | cuadro |
| いいえ | no |
| あい | amor |
` },
  { fecha: "2026-09-09", cat: "hiragana", titulo: "Sonidos puros de K: か き く け こ",
    texto: `
- Si se añade **てんてん** (゛, como unas comillas), la K se convierte en G suave: **が ぎ ぐ げ ご** (ga, gui, gu, gue, go).

| Japonés | Español |
|---|---|
| あき | otoño |
| えき | estación |
| き | árbol |
| かお | cara |
` },
  { fecha: "2026-09-09", cat: "hiragana", titulo: "Vocales largas y acento",
    texto: `
- **おおきい** (*o-o-ki-i*): 4 golpes de voz.
- **おう** (*ou*) → O larga: ô / ō. Ejemplo: おう = rey.
- **くうこう** (*kūkō*): aeropuerto.
- La O se alarga con U (おう). Dos O seguidas (おお) se pronuncian dobles: 2 golpes de voz. Con el resto de vocales, dos vocales iguales se alargan.
- La I alarga la E (えい), aunque no es una E pura, sino una especie de mezcla.
- Palabras de 3 sílabas: casi siempre la tónica es la central. De 2 sílabas: la tónica es la primera.
` },
  { fecha: "2026-09-09", cat: "gramatica", titulo: "Números",
    texto: `
- Las decenas se forman: decenas + **じゅう** + unidades (ver los precios del 14/9).
` },
  { fecha: "2026-09-09", cat: "expresiones", titulo: "じこしょうかい: autopresentación",
    texto: `
- **JIKO** = auto, **SHŌKAI** = presentación → *jikoshōkai*, じこしょうかい.
- **Yomigana / furigana**: se pone encima del kanji cómo se lee, en hiragana (por ejemplo き encima de 木). Es una guía de lectura; se usa en cuentos para niños o para estudiantes, para ayudar.
- **はじめまして** (*hajimemashite*): se dice cuando se conoce a alguien.
` },
  { fecha: "2026-09-09", cat: "hiragana", titulo: "Signos de puntuación",
    texto: `
| Signo | Nombre | Uso |
|---|---|---|
| 。 | まる (*maru*, círculo) | el punto al final de la frase |
| 、 | てん (*ten*) | la coma |
| ゛ | てんてん (*tenten*) | convierte k → g, s → z, t → d |
| 「 」 | corchetes | son nuestras comillas " " |
| 〇〇 | まるまる (*marumaru*) | algo que hay que completar |
` },
  { fecha: "2026-09-09", cat: "expresiones", titulo: "Presentarse",
    texto: `
- **「nombre」です** = soy ___. です se pronuncia "des".
- "YO" (よ) se pronuncia "io"; "JO" (じょ) suena como nuestro "yo".
- **よろしくおねがいします** (*yoroshiku onegaishimasu*): le ruego que nos llevemos bien. **よろしく** solo es informal; la frase entera es formal.
- **こんにちは** (*konnichiwa*): hola, mientras haya luz del día.
- Estructura: **「NOMBRE」です。**
  - セルヒオです。 (Soy Sergio)
  - がくせいです。 (Soy estudiante)
  - スペインじんです。 (Soy español)
- **またらいしゅう** (*mata raishū*): hasta la semana que viene.
- **またね** (*mata ne*): hasta luego.
- **おげんきですか。** (*ogenki desu ka?*): ¿qué tal?
- **げんきです。** (*genki desu*): bien. Al responder sobre uno mismo no se usa お.
` },
  { fecha: "2026-09-14", cat: "hiragana", titulo: "Sonidos de S: さ し す せ そ",
    texto: `
| Japonés | Español |
|---|---|
| かさ | paraguas |
| いそがしい | ocupado, atareado |
| くうこう | aeropuerto (*kūkō*) |
| おう | rey (*ō*) |
| おおきい | grande (*ookii*) |
| かず | número |
| かぞく | familia |
| そうじ | limpieza |
| ぞう | elefante |
| すし / おすし | sushi (お es un prefijo honorífico) |
| おさけ | bebida alcohólica (*osake*) |
| せかい | mundo (también "el mundo de los deportes", de distintas áreas, no solo el globo terráqueo) |
| おかし | dulces, snacks |
| おかしい | extraño |
| せいこう | éxito (*seikō*) |
| かしこい | inteligente |
| くうき | ambiente, situación, el aire |
| しお | sal |
| おかあさん | madre |
| おじいさん | abuelo |
| おじさん | tío |
| がっき | semestre |
| せいかい | respuesta correcta |
| こうえん | parque |
| えき | estación (de tren) |
| いか | calamar |
| すいか | sandía |
| こし | espalda (parte baja) |
| こうじ | hongo para hacer sake |

- Nota junto a せいこう: a mitad de palabra la い no alarga la え de せ; eso solo ocurre al final de la palabra.
- Fíjate en la diferencia: おじいさん (abuelo, con い larga) y おじさん (tío).
` },
  { fecha: "2026-09-14", cat: "hiragana", titulo: "Sistemas de romanización",
    texto: `
- **Kunrei**: es el oficial del gobierno y el que se enseña en el colegio. No hace caso a la pronunciación sino a la ortografía. Por ejemplo, し es "si" y no "shi".
- **Hepburn**: es el que se usa realmente. Sigue los sonidos: し = "shi".
` },
  { fecha: "2026-09-14", cat: "curiosidades", titulo: "Recursos",
    texto: `
- Ver el vídeo de autopresentación "El reto de Erin".
- Otro recurso gratis: **Irodori**.
` },
  { fecha: "2026-09-14", cat: "expresiones", titulo: "Saludos",
    texto: `
| Japonés | Significado |
|---|---|
| おはよう(ございます) *ohayō (gozaimasu)* | buenos días; hasta las 11:30, por la mañana |
| こんにちは *konnichiwa* | hola, buenos días... (con luz) |
| こんばんは *konbanwa* | buenas noches (sin luz) |
| じゃまた *ja mata* | hasta luego, con confianza |
| しつれいします *shitsurei shimasu* | perdón por las molestias, gracias; hola cuando llego tarde; con permiso. (しつれい = descortesía, します = verbo hacer) |
| おさきにしつれいします *o saki ni shitsurei shimasu* | disculpad que me vaya antes. Despedida cuando me voy del trabajo y hay gente que se queda (さきに = antes) |
| おつかれさまでした *otsukaresama deshita* | gracias por tu esfuerzo |
| おやすみなさい *oyasumi nasai* | que descanses; despedida hasta mañana (al dormir). なさい lo hace más formal |
| やすみ *yasumi* | vacaciones, descanso |
| ありがとう(ございます) *arigatō (gozaimasu)* | muchas gracias |
| どうも / どうもありがとう *dōmo / dōmo arigatō* | gracias / muchas gracias |
| すみません *sumimasen* | casi siempre es un "oye, perdona" para llamar la atención de alguien. También disculparse por algo leve, o dar las gracias cuando agradeces las molestias |
| どうぞ *dōzo* | adelante, toma esto, pase usted... |
` },
  { fecha: "2026-09-16", cat: "hiragana", titulo: "Sonidos de T: た ち つ て と",
    texto: `
- Con てんてん: だ = DA, ぢ = JI, づ = ZU, で = DE, ど = DO. (Y de la fila S: じ = JI, ず = ZU.)
- Normalmente JI se escribe じ; muy pocas veces es ぢ. El sonido de じ y ぢ es el mismo.
- Normalmente ZU se escribe ず.
- **ちぢむ** (encogerse): antes era ちちむ, pero al evolucionar fonéticamente se dijo ぢ. Lo mismo con **つづく** (continuar).

| Japonés | Español |
|---|---|
| たこ | pulpo |
| ついたち | 1.er día del mes |
| いっかい | una vez, o 1.ª planta (planta calle) (*ikkai*) |
| たいこ | tambor tradicional japonés |
| がくせい | estudiante |
| つくえ | escritorio |
| がっこう | escuela, colegio (*gakkō*) |
| ざっし | revista (*zasshi*) |
| ちず | mapa |
| て | mano |
| くち | boca |
| した | abajo; también lengua (del cuerpo) |
| すいか | sandía |
| これみて | mira esto (*kore mite*) |
| いっこ | una cosa pequeña (contador) |
| きっさてん | cafetería |
| こうこう | instituto |
| じしん | terremoto; también autoconfianza |
| あずき | judías rojas pequeñas |
| てっかまき | rollito de sushi de atún. てっか significa literalmente "al rojo vivo" (el atún es rojo) |
| ずっと | todo el tiempo, sin parar |
` },
  { fecha: "2026-09-16", cat: "gramatica", titulo: "La edad",
    texto: `
- Para la edad se usan los números estudiados seguidos del sufijo **-さい** (*-sai*). Kanji simplificado para la edad: 才.
- Preguntar la edad: **なんさいですか。** (*nan sai desu ka*) = ¿qué? (なん, 何) + edad (さい) + ser (です) + ? (か).
- Responder: **[número] + さいです。**
- Excepciones:
  - 1 año → **いっさい**
  - 8 años → **はっさい**
  - 20 años → **はたち**: es especial porque es la edad adulta. No lleva さい detrás.
- Para no decir la edad: **ひみつです。** Es secreto.
- **おいくつですか。** Para preguntar la edad con más respeto.
` },
  { fecha: "2026-09-16", cat: "gramatica", titulo: "Precios",
    texto: `
- **いくらですか。** (*ikura desu ka*) ¿Cuánto cuesta?
- **これいくらですか。** (*kore ikura desu ka*) ¿Cuánto vale esto?
- **すみません、これいくらですか。** Perdone, ¿cuánto vale esto?
- **円** → yen japonés → **えん**. El kanji también sirve para algo redondo, pero en ese caso se lee **まる**.
- **ユーロ** → euros (*yūro*).
- Ejemplos:
  - 50 → ごじゅうえんです
  - 76 → ななじゅうろくえんです
  - 88 → はちじゅうはち(えんです)
  - 73 → ななじゅうさん(えんです)

| Japonés | Español |
|---|---|
| おねえさん | hermana mayor, o una chica mayor en general |
| ひこうき | avión (*hikōki*) |
| こおり | hielo (*koori*: dos O separadas) |
| きっぷ | billete de transporte (tren, avión...), no de dinero |
| あさって | pasado mañana |
| がっき | instrumento musical en general |
` },
  { fecha: "2026-09-21", cat: "hiragana", titulo: "Sonidos de N: な に ぬ ね の",
    texto: `
- La columna de la N es la de los lazos (ぬ, ね, の... tienen un bucle).

| Japonés | Español |
|---|---|
| たぬき | mapache |
| きつね | zorro |
| ここのか | 9.º día del mes |
| さかな | pez |
| なす | berenjena |
| なな | siete |
| かに | cangrejo |
| におい | olor (bueno, malo...) |
| いい | bueno |
| いぬ | perro |
| ねこ | gato |
| おかね | dinero |
| たのしい | divertido |
| なか | interior, dentro |
| あなた | usted; también como la mujer llama al marido |
| あさ | la mañana (parte del día) |
| あした | mañana (después de hoy) |
| あに | hermano mayor |
| あね | hermana mayor |
| はい | sí |
| いいえ | no |
| いたい | doloroso, que duele |
| てがいたい | me duele la mano |
| うた | canción |
| おんな | mujer (*onna*): la N doble se escribe con ん, no con っ |
| おとこ | hombre |
| にし | oeste |
| なに | qué (何). También se lee なん: normalmente se lee なん cuando hay un sufijo contador detrás (なんさい) |
| ほし | estrella |
| かぜ | viento; también resfriado |
| ときどき | de vez en cuando |
` },
  { fecha: "2026-09-21", cat: "gramatica", titulo: "La oración simple",
    texto: `
- Verbo ser: **である** (*de aru*).
- Estructura: **SUJETO + は + ATRIBUTO + VERBO SER**.
- は normalmente se lee HA, pero se lee **WA** cuando es partícula de sujeto.
- Nivel de cortesía estándar: **ていねい** (*teinei*).
- Presente afirmativo: **です** para el verbo ser; **〜ます** para el resto de verbos.

| | Afirmativo (+) | Negativo (−) |
|---|---|---|
| Presente | です (*desu*) | ではありません (*dewa arimasen*) |
| Pasado | でした (*deshita*) | ではありませんでした (*dewa arimasen deshita*) |

- El sonido では (*dewa*) se puede contraer en una versión coloquial: **じゃ** (*ja*): じゃありません. Sigue siendo cortesía estándar por la terminación, pero es más coloquial.

Ejemplos:
- さくらさんはがくせいです。 Sakura-san es estudiante.
- わたしはにほんじんです。 Yo soy japonés/a.
- わたしたちはともだちです。 Nosotros somos amigos. (たち forma el plural)
- かのじょはべんごしです。 Ella es abogada. (かのじょ = ella; también se usa para hablar de la novia)
- たなかさんはせんせいではありません。 Tanaka no es profesor/a.
- うえださんはいしゃではありません。 Ueda no es médico/a.
- おとうさんはせんせいでした。 Mi padre era profesor.
- おかあさんはにほんじんです。 Mi madre es japonesa.
- おかあさんはスペインじんです。 Mi madre es española.
- だれ？ ¿Quién?
` },
  { fecha: "2026-09-21", cat: "gramatica", titulo: "Preguntas con か",
    texto: `
- Si añadimos **か** al final, la frase se transforma en pregunta: おとうさんはせんせいですか。 ¿Tu padre es profesor?
- ○ **はい、そうです。** Sí, así es. (そう sustituye a せんせい)
- × **いいえ、ちがいます。** No, no es así ("no, es distinto"). Es una frase comodín para contestar que no.
- × **いいえ、そうではありません。** No, no lo es.
- けいこさんはがくせいですか。 ¿Keiko es estudiante?
` },
  { fecha: "2026-09-21", cat: "vocabulario", titulo: "Otras notas",
    texto: `
- **きみ** → tú.
- **わたし** se suele omitir.
- **これ** → esto (pronombre). **この + nombre** → este... (adjetivo demostrativo).
` },
  { fecha: "2026-09-21", cat: "ejercicios", titulo: "Ejercicio de transcripción 1 (21/9)", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| あかい | rojo |
| うえ | arriba |
| えき | estación de tren |
| こえ | voz |
| くうこう | aeropuerto |
| がくせい | estudiante |
| しお | sal |
| ざっし | revista |
| がいこく | país extranjero |
| おおきい | grande |
| がっこう | escuela |
| きせつ | estación del año |
| ことし | este año |
| おととい | anteayer |
| いく | ir |
| いちがつ | enero |
| すてき | precioso, chulo |
| せかい | el mundo |
| あおい | azul |
| かぜ | viento |
| いっかい | una vez; primer piso |
| あい | amor |
| いえ | casa |
| おおい | abundante |
| すし | sushi |
| ぞう | elefante |
| ときどき | de vez en cuando |
| そして | además, y entonces |
| たつ | estar de pie, levantarse |
| だし | caldo para hacer sopa |
| きた | norte |
| しがつ | abril |
| かえす | devolver algo |
| がっき | instrumento musical |
| おさけ | bebida alcohólica |
| てつだう | ayudar |
` },
  { fecha: "2026-09-23", cat: "hiragana", titulo: "Sonidos de H: は ひ ふ へ ほ (y ば/ぱ...)",
    texto: `
- Con てんてん (゛) la H se convierte en B: ば び ぶ べ ぼ.
- Con **まる** (゜) se convierte en P: ぱ ぴ ぷ ぺ ぽ.
- ふ se puede escribir de 2 formas.

| Japonés | Español |
|---|---|
| おはし | palillos para comer |
| はし | puente |
| おばあさん | abuela |
| おばさん | tía |
| いっぱい | repleto, a rebosar, hasta arriba |
| かんぱい | ¡salud!, ¡chin chin! (para brindar) |
| ひとつ | una cosa (contador genérico para contar cosas) |
| ひと | persona |
| ひ | día; fuego |
| にちようび | domingo (ようび = día de la semana) |
| すいようび | miércoles |
| いっぴき | un animal pequeño (contador) |
| ふたつ | 2 cosas (contador) |
| こんぶ | un tipo de alga, para sopas, etc. |
| いっぷん | un minuto (contador) |
| へび | serpiente |
| せんべい | galletas de arroz saladas |
| かんぺき | ¡perfecto!, ¡fabuloso! |
| ほし | estrella |
| ぼうし | gorro, sombrero |
| いっぽん | un objeto alargado (contador) |
| はな | nariz; flor en general |
| ひざ | rodilla |
| ふね | barco |
| あし | pierna o pie |
| あしがいたい | me duele la pierna |

- **Ordinales**: número + **ばん**. いちばん = 1.º.
- Ojo: おばあさん (abuela, con あ larga) y おばさん (tía), igual que おじいさん y おじさん.
` },
  { fecha: "2026-09-23", cat: "gramatica", titulo: "Pronombres y adjetivos demostrativos: こそあどことば",
    texto: `
- **こそあどことば** (*kosoado kotoba*): palabras *kosoado*. Familias de palabras que empiezan por KO, SO, A y DO:
  - **KO**: el punto más cercano a nosotros.
  - **SO**: punto intermedio.
  - **A**: punto alejado.
  - **DO**: interrogativo.

| | Pronombre | Adjetivo (+ nombre) |
|---|---|---|
| KO | これ (esto) | この (este...) |
| SO | それ (eso) | その (ese...) |
| A | あれ (aquello) | あの (aquel...) |
| DO | どれ (¿cuál?) | どの (¿qué...?) |

Pronombres (van solos):
- これはえんぴつです。 Esto es un lapicero.
- それはかばんです。 Eso es una mochila.
- あれはがっこうです。 Aquello es una escuela.
- これはなんですか。 ¿Qué es esto?
- さやかさんのかばんはどれですか。 ¿Cuál es la mochila de Sayaka? (の = partícula posesiva, は = partícula de sujeto)

Adjetivos demostrativos (acompañan al nombre):
- このたこやきはおいしいです。 Este takoyaki (bolitas de pulpo) está delicioso.
- そのえんぴつはあおいです。 Ese lápiz es azul.
- あのひとはせんせいです。 Aquella persona es profesora.
- **どの** es "¿qué...?" seguido de un nombre: たなかさんはどのひとですか。 ¿Qué persona es Tanaka?

Más frases:
- このねこはあかくないです。 Este gato no es rojo.
- それはたなかさんのかばんでした。いまはわたしのです。 Esa era la mochila de Tanaka. Ahora es mía. (いま = ahora, わたしの = mío/mía)
- あれはくるまです。 Aquello es un coche.
- あのいえはおおきいです。 Aquella casa es grande.
- このえんぴつはあたらしいです。 Este lápiz es nuevo.
- このかぞくはわたしのともだちです。 Esta familia es mi amiga.
- このへびはおおきいです。 Esta serpiente es grande.
- そのねこはかわいいです。 Ese gato es mono.
- そのさかなはおおきくないです。 Ese pez no es grande. (**くないです** niega el adjetivo en い)
- あれはいえではありません。えきです。 Aquello no es una casa. Es una estación.
- これはくろいです。 Esto es negro.
- これはあかいです。 Esto es rojo.
- それはきれいです。 Eso es bonito.
- あれはかしこいです。 Aquello es inteligente.
- このかさはあかいです。 Este paraguas es rojo.
- そのきはきれいです。 Ese árbol es bonito.
- あのたこはかしこいです。 Aquel pulpo es inteligente.
- この火(ひ)はあかいです。 Este fuego es rojo.
- そのうたはきれいです。 Esa canción es bonita.

| Japonés | Español |
|---|---|
| しんせつ | amable (adjetivo en な) |
| ひとびと (人々) | gente. 々 repite el kanji anterior para no escribirlo |
| ちいさい | pequeño |
| かわいい | mono, bonito |
| おいしい | delicioso |
| たこやき | takoyaki (bolitas de pulpo) |
| えんぴつ | lápiz, lapicero |
| かばん | mochila, bolso |
| くるま | coche |
| いま | ahora |
| かのじょ | ella; novia |
| べんごし | abogado/a |
| いしゃ | médico/a |
| せんせい | profesor/a |
| おとうさん | padre |
| ともだち | amigo |
| だれ | ¿quién? |
` },
  { fecha: "2026-09-28", cat: "hiragana", titulo: "Sonidos de M: ま み む め も",
    texto: `
| Japonés | Español |
|---|---|
| いま | ahora |
| うま | caballo |
| まいにち | cada día (まい = cada, にち = día) |
| あまい | dulce |
| いみ | significado |
| みかん | mandarina |
| みっか | 3.er día del mes |
| みっつ | 3 cosas (genérico) |
| むっつ | 6 cosas (genérico) |
| むいか | 6.º día del mes |
| むすこ | hijo, chico |
| むすめ | hija, chica |
| め | ojo (目) |
| こめ / おこめ | arroz (el grano en crudo) |
| もも | melocotón |
| いもうと | hermana pequeña |
| こども | niño o niña (también hijo, hija) |
| ともだち | amigo |

- このかんじのいみは「つき」です。 El significado de este kanji (月) es "luna". (の = de)
- **Kunyomi** (lectura japonesa): 1, 2, 3 son **ひ、ふ、み** (ひとつ, ふたつ, みっつ).
` },
  { fecha: "2026-09-28", cat: "hiragana", titulo: "Sonidos de Y: や ゆ よ",
    texto: `
- や suena "ia", ゆ "iu", よ "io".
- Con la J: じゃ = JA, じゅ = JU, じょ = JO (la J japonesa suena como nuestra "y").

| Japonés | Español |
|---|---|
| さかなや | pescadería |
| にくや | carnicería (にく = carne) |
| はなや | floristería |
| おゆ | agua caliente; también la señal de los baños públicos |
| ゆき | nieve |
| ゆうき | valor, valentía |
| ようこそ | ¡bienvenido! |
| おはよう(ございます) | buenos días |
` },
  { fecha: "2026-09-28", cat: "hiragana", titulo: "Diptongos",
    texto: `
- 1.ª sílaba de la fila de la I (き, し, ち, に, ひ, み, り, ぎ, じ, び, ぴ).
- 2.ª sílaba de la columna de la Y (ゃ, ゅ, ょ), escrita mucho más pequeña.
- きや → no es diptongo: KIYA. きゃ → sí es diptongo: KYA.

| Japonés | Español |
|---|---|
| きゅう | nueve (*kyū*) |
| きょう | hoy (*kyō*) |
| げつようび | lunes |
| びよういん | salón de belleza, estética |
| びょういん | hospital |
` },
  { fecha: "2026-09-28", cat: "curiosidades", titulo: "月見 (つきみ): la fiesta de contemplar la luna",
    texto: `
- 9がつ25にちは月見(つきみ)でした。 El 25 de septiembre fue la fiesta de contemplar la luna. (見 = mirar)

| Japonés | Español |
|---|---|
| おだんご | bolitas de mochi |
| もち | mochi |
| つき / おつきさま | luna |
| うさぎ | conejo |
| すすき | eulalia: hierba alta que se pone de adorno en つきみ (no es la planta del arroz) |
| つきみうどん | fideos gordos con huevo (うどん = fideos gordos) |

(Junto a すすき tienes anotado "Última tarjeta hecha".)
` },
  { fecha: "2026-09-28", cat: "gramatica", titulo: "Preguntar qué es algo", temas: ["nombres"],
    texto: `
- これはなんですか。 ¿Qué es esto?
  - それはぎょうざです。 Eso es gyoza.
  - それはきょうとのしゃしんです。 Eso es una fotografía de Kioto.
  - それはびょういんです。 Eso es un hospital.
- あれはなんですか。 ¿Qué es aquello?
  - あれはがっこうのしょくどうです。 Aquello es el comedor del colegio.
  - あれはともだちのてちょうです。 Aquello es la agenda de mi amigo.
  - あれはりょうりのほんです。 Aquello es un libro de cocina.

| Japonés | Español |
|---|---|
| ぎょうざ | gyoza |
| きょうと | Kioto |
| しゃしん | fotografía |
| しょくどう | comedor, cantina |
| てちょう | agenda |
| りょうり | gastronomía, cocina |
| ほん | libro |
| おもしろい | interesante o divertido |
| くつ | zapatos |
| あなた | usted |
` },
  { fecha: "2026-09-28", cat: "gramatica", titulo: "La partícula の (posesivo)", temas: ["nombres"],
    texto: `
- このくつはくみこさんのです。 Estos zapatos son de Kumiko.
- このほんはさちこさんのです。 Este libro es de Sachiko.
- これはさちこさんのほんです。 Esto es el libro de Sachiko.
- このかばんはあおいです。 Esta mochila es azul.
- そのあおいかばんはわたしのです。 Esa mochila azul es mía.
- **の** se va encadenando, y al revés que en español: がっこうのしょくどう = el comedor del colegio.
- あのひとはたなかせんせいですか。 ¿Aquella persona es el profesor Tanaka?
` },
  { fecha: "2026-09-28", cat: "gramatica", titulo: "La partícula が en preguntas",
    texto: `
- どのかばんがあなたのですか。 ¿Qué mochila es la suya (de usted)?
- あなたのかばんはどれですか。 ¿Cuál es su mochila?
- **が** es partícula de sujeto, habitualmente en preguntas (con どの, だれ...).
- En los dos casos, primero decimos de qué hablamos (la mochila).
` },
  { fecha: "2026-09-30", cat: "hiragana", titulo: "Sonidos de R: ら り る れ ろ",
    texto: `
| Japonés | Español |
|---|---|
| からて | kárate |
| とら | tigre |
| あたらしい | nuevo |
| からい | picante |
| こおり | hielo |
| とり | pájaro |
| とりい | puerta del templo (torii) |
| かります | tomar prestado, alquilar (ます = terminación del presente) |
| かえる | regresar, volver (por ejemplo, volver a casa del trabajo) |
| るす | ausencia (sustantivo) |
| くるしい | doloroso psicológicamente |
| れいぞうこ | nevera |
| れい | ejemplo; número cero |

- これはれいぞうこです。 Esto es una nevera.
` },
  { fecha: "2026-09-30", cat: "hiragana", titulo: "ろ y sonidos de W: わ を",
    texto: `
| Japonés | Español |
|---|---|
| こころ | corazón (figurado), alma |
| しんぞう | corazón (el órgano) |
| ろうじん | anciano, anciana |
| ももたろう | nombre de un héroe; literalmente "niño melocotón". La terminación たろう se suele poner al héroe de una historia |
| わに | cocodrilo |
| わたる | cruzar |
| みち | calle, camino |
| わさび | wasabi |
| わかめ | alga wakame |
| かわいい | ¡kawaii!, mono |
` },
  { fecha: "2026-09-30", cat: "gramatica", titulo: "La partícula を", temas: ["verbos"],
    texto: `
- を suena "o". No se usa en palabras "normales": siempre es una partícula.
- 1. Marca el **complemento directo** (con verbos transitivos): わたしはみずをのみます。 Yo bebo agua. (わたし + は + みず (agua) + を + のみます (beber, en presente))
- 2. Se traduce por **"por"** con verbos de desplazamiento: さやかさんはこうえんをあるきます。 Sayaka camina por el parque. (あるきます = caminar)
` },
  { fecha: "2026-09-30", cat: "hiragana", titulo: "La ん",
    texto: `
- ん se usa para duplicar la N (おんな, mujer). No se puede usar っ para eso (おっな está mal).
- Ejemplos: おかあさん (madre), こんにちは (hola, buenas tardes, ¿qué tal?), おんな (mujer).
` },
  { fecha: "2026-09-30", cat: "gramatica", titulo: "Final de frase: ね y よ",
    texto: `
- **〜ですね。** Como un "¿verdad?", "¿no?", "ya sabes".
- **〜ですよ。** Como una exclamación, enfático.
- です se pronuncia "des".
- **ええ** → sí. Como はい pero informal; es más normal.
- **です** se puede acortar por **だ**: es una forma informal corta.
` },
  { fecha: "2026-09-30", cat: "expresiones", titulo: "Formal e informal",
    texto: `
| Informal | Formal | Significado |
|---|---|---|
| ひと | かた | persona |
| だれ | どなた | ¿quién? |
| なんさいですか | おいくつですか | ¿cuántos años tiene? |

- あのひとはだれですか。 ¿Quién es esa persona? (informal)
- あのかたはどなたですか。 ¿Quién es esa persona? (formal)
` },
  { fecha: "2026-09-30", cat: "gramatica", titulo: "Más sobre la edad (ejercicio)",
    texto: `
- Excepciones: 1 → いっさい, 8 → はっさい.
- Ejercicio: 71 años (ななじゅういっさい), 8 años (はっさい), 26 años (にじゅうろくさい).
` },
  { fecha: "2026-09-30", cat: "vocabulario", titulo: "Otras palabras",
    texto: `
- **も** → partícula: también.
- **そうですか。** ¡Ah, vale!
- **えーと** → muletilla para ganar tiempo y pensar.
- **あのう** → otra muletilla para pensar.
` },
  { fecha: "2026-09-30", cat: "ejercicios", titulo: "Ejercicio de transcripción 2 (30/9)", temas: ["nombres"],
    texto: `
- 5分 (ごふん): 5 minutos. 分 = ふん / ぷん (minuto).
- どうでしたか。 ¿Cómo ha ido? (どう = cómo)

| Japonés | Español |
|---|---|
| ほん | libro |
| まど | ventana |
| かぎ | llave |
| ふとん | futón |
| ごはん | arroz hervido |
| かばん | bolso, mochila |
| くつ | zapato |
| とけい | reloj |
| みず | agua |
| たまご | huevo |
| やさい | verdura |
| あめ | lluvia |
| うし | vaca, toro |
| うみ | mar |
| あたま | cabeza |
| かみ | papel; pelo |
| おなか | tripa |
| みみ | oreja |
| こえ | voz |
| なか | centro, dentro |

(También: さかな, にく, いぬ, ねこ, しお, たこ, うま, はな, つき, ほし, ひと, ともだち, くち, あし, て, かお, ひざ.)
` },
  { fecha: "2026-10-05", cat: "vocabulario", titulo: "Profesiones", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| きょうし | profesor (manera humilde de referirse a un profesor) |
| かんごし | enfermero/a. Antes era かんごふ (solo mujer) |
| かいしゃいん | oficinista (かいしゃ = empresa; いん = que pertenece a un grupo) |
| みせ | tienda, local (lectura japonesa) |
| てんいん | dependiente, trabajador de tienda (てん = tienda, lectura china). Se lee TEN-IN |
| りょうりにん | cocinero (りょうり + 人) |

- El kanji **人** se lee **ひと** (lectura japonesa) o **にん** / **じん** (lectura china): りょうりにん, にほんじん.
` },
  { fecha: "2026-10-05", cat: "curiosidades", titulo: "Cultura japonesa: canciones",
    texto: `
- Título de la canción: **さんぽ** (paseo), de **となりのトトロ** (Mi vecino Totoro). Tienes anotado el primer verso en el cuaderno.
` },
  { fecha: "2026-10-05", cat: "gramatica", titulo: "Verbos ある / いる: tener, haber, estar", temas: ["verbos"],
    texto: `
- **ある** → cosas y plantas (inanimados).
- **いる** → personas y animales (animados).
- Forma MASU: ある → あります, いる → います. Lo que cambia es la terminación ます:

| | Afirmativo | Negativo |
|---|---|---|
| Presente | 〜ます | 〜ません |
| Pasado | 〜ました | 〜ませんでした |

- ある e いる son de distintos grupos de verbos, por eso no se "conjugan" igual.
- Estructura para tener/haber: **nombre + が + ある / いる**.
  - はながあります。 Tengo flores / hay una flor.
  - ねこがいます。 Tengo gatos / hay un gato.
  - きがあります。 Hay un árbol.
  - かばんがありません。 No hay mochila.
  - せんせいがいます。 Hay un profesor.
  - いぬがいませんでした。 No había perro.
  - このひとはいぬがいません。 Esta persona no tiene perro.
  - かのじょはいつつのかばんがありました。 Ella tenía 5 mochilas. (いつつ = 5 cosas; cuando el contador va antes del nombre hay que poner の)
` },
  { fecha: "2026-10-05", cat: "ejercicios", titulo: "Ejercicio de transcripción 3 (5/10)", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| でんしゃ | tren |
| すいようび | miércoles |
| いす | silla |
| きもの | kimono |
| ゆかた | kimono de algodón, económico |
| げんかん | recibidor de casa, donde se dejan los zapatos |
| へや | habitación (o apartamento pequeño) |
| おてあらい | lavabo, aseo |
| えいご | inglés (idioma) |
| ちゅうごく | China |
| かんこく | Corea del Sur |
| あおもり | bosque verde (Aomori; también apellido) |
| やまだ | Yamada (apellido común: やま = montaña, だ = campo de arroz) |
| えいが | cine, película |
| しゃちょう | jefe de empresa |
| びじゅつ | arte, bellas artes |
| えきいん | empleado de estación |
| みんな | todos, la gente |
| かいしゃ | empresa |
| としょかん | biblioteca |
| しごと | trabajo |
| たべもの | comida (たべる = comer, もの = cosa) |
| のみもの | bebida |

- **いん**: terminación para algo que pertenece a un grupo (えきいん, かいしゃいん, てんいん).
` },
  { fecha: "2026-10-07", cat: "vocabulario", titulo: "Notas", temas: ["nombres"],
    texto: `
- **はる** → primavera.
` },
  { fecha: "2026-10-07", cat: "gramatica", titulo: "ある / いる con lugar: &quot;hay ... en ...&quot;", temas: ["nombres", "verbos"],
    texto: `
- が es la partícula de sujeto para ある / いる.
- Existencia en un sitio (haber): **lugar + に + nombre + が + あります / います**. (に = en)
  - がっこうにきょうしつがあります。 En el colegio hay aulas.
  - がっこうにがくせいがいます。 En el colegio hay estudiantes.

| Japonés | Español |
|---|---|
| きょうしつ | aula |
| だいがく | universidad |
| かびん | florero, jarrón |
| はる | primavera |
` },
  { fecha: "2026-10-07", cat: "gramatica", titulo: "ここ そこ あそこ どこ",
    texto: `
| | Lugar |
|---|---|
| ここ | aquí, este lugar |
| そこ | ahí, ese lugar |
| あそこ | allá lejos, aquel lugar |
| どこ | ¿dónde? |
` },
  { fecha: "2026-10-07", cat: "gramatica", titulo: "Preguntar ¿dónde?",
    texto: `
- **N + はどこですか。** ¿Dónde está N?
- **N + はどこにありますか。 / はどこにいますか。** ¿En qué lugar está N?
- ほんはどこですか。 ¿Dónde está el libro?
` },
  { fecha: "2026-10-19", cat: "katakana", titulo: "Katakana",
    texto: `
- **がいらいご (外来語)**: palabras que vienen del exterior. Se escriben en katakana.
- También se usa como una especie de negrita o mayúsculas en carteles, pósteres, etc., porque llama la atención.
- También para onomatopeyas, y mucho en términos científicos.
- **Kata** significa "parte": en realidad los katakana son partes de kanjis.
- Para alargar cualquier sonido se usa el guion **ー**. No se puede usar con la ン, pero sí con el resto.
- Las filas con てんてん funcionan igual que en hiragana: カ → ガ, キ → ギ, etc.

| Katakana | Lectura | Español |
|---|---|---|
| アイス | aisu | hielo; helado (*ice cream*) |
| エアコン | eakon | aire acondicionado (la profesora dijo que en katakana a veces hay varias versiones, como エアーコン) |
| ココア | kokoa | cacao, chocolate caliente o frío |
| ソース | sōsu | salsa |
| ケーキ | kēki | tarta |
| キオスク | kiosuku | quiosco |
| カー | kā | coche (pero lo normal es decir くるま) |
| キー | kī | llave (pero lo normal es decir かぎ) |
` },
  { fecha: "2026-10-19", cat: "katakana", titulo: "Escribir tu nombre en katakana",
    texto: `
- Es fonético: hay que buscar lo que más se parece.
- La L se convierte en R.
- Si van 2 consonantes seguidas, después de la 1.ª ponemos U.
- La S suelta → ス; la D → ド; la T → ト.
- ALBERTO → A-RU-BE-RU-TO → **アルベルト**
- SERGIO → SE-RU-HI-O → **セルヒオ**
- FE → **フェ**
- Nombre y apellido se separan con un punto medio: **セルヒオ・グレゴリオ**
` },
  { fecha: "2026-10-19", cat: "gramatica", titulo: "Enumeración de sustantivos: と, や, など", temas: ["nombres"],
    texto: `
- **と** → enumeración cerrada, = "y". N1 と N2 と N3.
- **や** → enumeración abierta: N1 や N2 (entre otros...). Si son muchos, iríamos a や.
- **など** → como un "..." o "etc." al final de や.
- Solo vale para sustantivos, no para verbos ni adjetivos.

Ejemplos con と:
- きょうしつにつくえといすがあります。 En la clase hay una mesa y una silla.
- いえにいもうととあねがいます。 En casa están mi hermana pequeña y mi hermana mayor.
- ほんやにほんとざっしがあります。 En la librería hay libros y revistas.
- つくえにえんぴつとまんねんひつがあります。 En el escritorio hay un lápiz y una pluma (estilográfica).
- がっこうにせんせいとがくせいがいます。 En el colegio hay profesores y estudiantes.
- もりにきとはながあります。 En el bosque hay árboles y flores.
- こうえんにいぬとねことへびがいます。 En el parque hay perros, gatos y serpientes.
- びょういんにねことさかながいません。 En el hospital no hay gatos ni peces.
- こうえんにたことさかながいません。 En el parque no hay pulpos ni peces.

Ejemplos con や ... など:
- ほんやにほんやざっしなどがあります。 En la librería hay libros, revistas, etc.
- つくえにえんぴつやまんねんひつなどがあります。 En el escritorio hay lápices, plumas, etc.
- もりにきつねやへびなどがいます。 En el bosque hay zorros, serpientes, etc.

Unir frases:
- **Frase 1. そして Frase 2.** (そして = y además, y entonces): がっこうにせんせいとがくせいがいます。そしてえんぴつがあります。
- **Frase 1. N も あります / います。** (も = también)
` },
  { fecha: "2026-10-19", cat: "gramatica", titulo: "や como sufijo: tiendas", temas: ["nombres"],
    texto: `
- Nombre + **や** = el sitio donde venden eso: ほんや (librería), はなや (floristería), にくや (carnicería), さかなや (pescadería), くすりや (farmacia; くすり = medicina).
` },
  { fecha: "2026-10-19", cat: "vocabulario", titulo: "Grupos de palabras", temas: ["nombres"],
    texto: `
| ところ (lugares) | もの (cosas) | ひと (personas) | どうぶつ (animales) |
|---|---|---|---|
| えき, いえ, もり (bosque), がっこう, だいがく, びょういん, こうえん | えんぴつ, まんねんひつ, かばん, しょくぶつ | せんせい, おじいさん, こども, ともだち, いしゃ | さかな, ねこ, いぬ, たこ, へび, きつね |
` },
  { fecha: "2026-10-21", cat: "katakana", titulo: "Katakana: filas S y T",
    texto: `
- サ シ ス セ ソ (con てんてん: ザ ジ ズ ゼ ゾ).
- タ チ ツ テ ト (con てんてん: ダ ヂ ヅ デ ド). ヂ casi no se usa y ヅ es rara.
- **ッ** (pequeña) duplica la consonante, igual que っ en hiragana: ロボット (robot).

| Japonés | Español |
|---|---|
| スイス | Suiza |
| くに | país |
| スイス人 (スイスじん) | suizo (persona). 人 solo se lee ひと; combinado, じん |
| スイス語 (スイスご) | idioma suizo (語 = idioma) |
| イギリス | Inglaterra |
| えいご | lengua inglesa (en todos los países: Inglaterra, EE. UU....) |
| 西 (にし) | oeste. También es el kanji que se usaba para España |
| ロボット | robot |
| デート | fecha o cita |
| セーター | suéter, jersey |
| タクシー | taxi |
| カード | tarjeta |
| ガイド | guía |
| ドア | puerta occidental |
| 戸 (と) | puerta japonesa |
| 門 (もん) | portón de un templo, etc. |
| ストア | tienda (*store*); normalmente como sufijo |
| みせ | tienda (lo más normal) |
| アート | arte; igual para el contemporáneo |
| びじゅつ | arte tradicional (び = belleza, じゅつ = técnica) |
| クイズ | examen tipo test |
| チーズ | queso |
| コート | abrigo |
| ドイツ | Alemania |
| アーケード | arcade |
| サイト | sitio web |
| ところ | lugar, sitio en general |
| スタジオ | estudio (como Ghibli) |
| キス | beso |
| ドキドキ | onomatopeya: se acelera el corazón |
| スキー | esquí |
| ウイスキー | whisky |

- Para alargar en las palabras extranjeras se suele quitar la R del final o de en medio y alargar la vocal: カード (card), アート (art).
` },
  { fecha: "2026-10-21", cat: "gramatica", titulo: "Gramática: contadores genéricos",
    texto: `
- **もののかぞえかた**: la manera de contar las cosas.
- みかんがあります。 Hay / tengo una o unas mandarinas. Para especificar, usamos contadores.

| | On-yomi (lectura china) | Kun-yomi (lectura japonesa) |
|---|---|---|
| 1 一 | いち | ひ |
| 2 二 | に | ふ |
| 3 三 | さん | み |

- Las de kun-yomi las usamos para contar cosas.
- Recomendación: manga *Nihonjin no shiranai nihongo* ("El japonés que no saben los japoneses").

| Nº | Contador genérico |
|---|---|
| 1 | ひとつ (一つ) |
| 2 | ふたつ |
| 3 | みっつ |
| 4 | よっつ |
| 5 | いつつ |
| 6 | むっつ |
| 7 | ななつ |
| 8 | やっつ |
| 9 | ここのつ |
| 10 | とお |

- En kanji se escribe 一つ, 二つ...: つ es la desinencia del contador.
- Preguntar cuántos: **いくつ？**
  - りんごがいくつありますか。 ¿Cuántas manzanas hay?
  - りんごがいつつあります。 Hay 5 manzanas.
- Dos formas de colocar el contador:
  - **nombre + が + contador + あります**: みかんがひとつあります。 Hay / tengo 1 mandarina. りんごがとおあります。 Hay 10 manzanas. つくえがみっつあります。 Hay 3 mesas.
  - **contador + の + nombre + が + あります**: とおのりんごがあります。 Hay 10 manzanas. むっつのかばんがありました。 Había (o tenía) 6 mochilas. ひとつのかばんがあります。 いつつのコートがあります。
` },
  { fecha: "2026-10-21", cat: "gramatica", titulo: "Contador de personas: 〜にん",
    texto: `
- 人 (ひと) = persona. Se utiliza como contador para personas; con la lectura on-yomi **にん**.

| Personas | |
|---|---|
| 1 | ひとり |
| 2 | ふたり |
| 3 | さんにん |
| 4 | よにん |
| 5 | ごにん |
| ... | número + にん |
` },
  { fecha: "2026-10-21", cat: "gramatica", titulo: "Preguntar cuántas personas: なん人",
    texto: `
- **なん人(なんにん)** para preguntar.
- なん人(が)いますか。 ¿Cuántas personas hay? (が se suele quitar, pero se puede poner)
- いま → ahora (今).
- 今きょうしつになん人いますか。 ¿Cuántas personas hay ahora en el aula?
- 三人(さんにん)のこどもがいます。 Hay 3 niños.
- Tres formas de decirlo:
  - クラスに5人(ごにん)がいます。
  - クラスに5人のがくせいがいます。
  - クラスにがくせいが5人います。
- 七人(しちにん)のさむらい。 Los 7 samuráis.
` },
  { fecha: "2026-10-26", cat: "katakana", titulo: "Katakana: filas N y H",
    texto: `
- ナ ニ ヌ ネ ノ.
- ハ ヒ フ ヘ ホ (con てんてん: バ ビ ブ ベ ボ; con まる: パ ピ プ ペ ポ).

| Japonés | Español |
|---|---|
| ネット | internet |
| カヌー | canoa |
| ネクタイ | corbata |
| ノート | cuaderno |
| ココナッツ | coco |
| アナウンサー | presentador/a |
| ステッカー | pegatina |
| バー | bar |
| バス | autobús |
| パパ | papá (se pronuncia PAPA) |
| コンビニ | tienda de conveniencia (24 h) |
| ピース | paz (*peace*) |
| へいわ | paz, ausencia de conflicto |
| ブルー | azul |
| ブルーバード | pájaro azul |
| プール | piscina |
| ベビー | bebé |
| ベッド | cama |
| ペスト | pesto |
| パスタ | pasta |
| めん | pasta suya: fideos, ramen... |
| ホットココア | chocolate caliente |
| アイスコーヒー | café helado |
| あたたかい | calentito, agradable (adjetivo en い) |
| あつい | caliente, que empieza a quemar (adjetivo en い) |
| ポスト | buzón |
| ボイス | voz |
| ペット | mascota |
| セーフティ | seguridad (*safety*) |
| あんぜん | seguridad, o algo seguro (adjetivo en な) |
| パチンコ | pachinko: juego tragaperras con bolitas |
| ネオン | neón |
| バイク | moto |
| じてんしゃ | bicicleta |
| コピー | fotocopia |
| パンや | panadería |
| パーキング | parking |
| ちゅうしゃじょう | parking (significa lo mismo) |
| カーサービス | taller mecánico (カー = coche, サービス = servicio) |
| サービス | por separado: algo gratis que te ponen en un bar, etc. |
` },
  { fecha: "2026-10-26", cat: "katakana", titulo: "Contadores con katakana",
    texto: `
- バイクがひとつあります。 / ひとつのバイクがあります。 Hay una moto.
- みっつのカヌーがありました。 Había tres canoas.
- ステッカーがいつつあります。 Hay cinco pegatinas.
- ネクタイがここのつ(あります)。 Hay nueve corbatas.
- Pregunta para cosas: いくつのりんごがありますか。 ¿Cuántas manzanas hay?
- Pregunta para personas: なんにんいますか。 ¿Cuánta gente hay?
- きょうしつになんにん(が)いますか。 ¿Cuántas personas hay en el aula? → 11人(じゅういちにん)(が)います。 (が es opcional con números.)
` },
  { fecha: "2026-10-26", cat: "gramatica", titulo: "Contadores específicos (primera parte)",
    texto: `
- **こ** → cosas pequeñas que caben en una mano (manzanas).

| Japonés | Español |
|---|---|
| じしょ | diccionario |
| めいし | tarjeta de presentación (de visita) |
| カメラ | cámara de fotos |
` },
  { fecha: "2026-10-28", cat: "gramatica", titulo: "Expresar gustos: すき", temas: ["adjetivos"],
    texto: `
- **N + がすきです。** Me gusta N.
- **N + はすきではありません。** No me gusta N.
- N がすきですか。 ¿Te gusta N?
  - ○ (はい)、すきです。 Sí, me gusta. / (はい)、だいすきです。 Sí, me encanta.
  - × (あまり)すきではありません。 No me gusta (demasiado). あまり suaviza la negación: "no demasiado".
- **わかりません** → no lo sé, ni idea.
- **N は たべたことないです。** Nunca lo he probado (comida).
- **N は したことないです。** Nunca lo he hecho.

| Japonés | Español |
|---|---|
| うめぼし | ciruelas encurtidas |
| スポーツ | deporte |
| まんが | manga |
| どくしょ | lectura |
| テニス | tenis |
| うた | canción, música |
| えいご | idioma inglés |
| えいが | película |
` },
  { fecha: "2026-10-28", cat: "katakana", titulo: "Katakana: filas M y Y",
    texto: `
- マ ミ ム メ モ, ヤ ユ ヨ.
- En モ, el trazo de abajo no sobresale por arriba.

| Japonés | Español |
|---|---|
| ママ | mamá (lo dicen los más pequeños) |
| ミュージカル | musical (teatro) |
| けしゴム | goma de borrar |
| ラーメン | ramen. En katakana porque es chino; en chino es "pasta que se estira" |
| メン (めん) | pasta, fideos |
| モンスター | monstruo |
| タイヤ | rueda de coche, neumático |
| ユーザー | usuario |
| ヨーグルト | yogur |
| マナーモード | modo silencioso del móvil (マナー = modales) |
| パーティー | fiesta |
` },
  { fecha: "2026-10-28", cat: "gramatica", titulo: "Contadores específicos (segunda parte)",
    texto: `
- Para preguntar cuántos: **なん + contador**. Por ejemplo, なんまい.
- **〜まい** → cosas planas y delgadas: una hoja, un billete, una tarjeta de visita, papel, billete de tren.
- **〜にん** → personas.
- **〜さつ** → libros, cuadernos, revistas, diccionarios... cosas encuadernadas, grapadas, cosidas.
- **〜こ** → cosas pequeñas que caben en una mano, que pueden ser redondeadas: manzana, huevo, llaves, caramelos...
- **〜ふん / 〜ぷん** → minutos. 5 → ごふん; los que acaban en 10 → じゅっぷん.
- **〜ほん (ぽん, ぼん)** → objetos alargados y finos (plátano, boli...).
- **〜ひき (びき, ぴき)** → animales pequeños (perros, insectos...).
- **〜わ** → pájaros y conejos.
` },
  { fecha: "2026-11-09", cat: "gramatica", titulo: "Categorías de verbos", temas: ["verbos"],
    texto: `
- **Forma 〜ます**: cortesía estándar. Si se termina así, es el lenguaje normal con personas que no conocemos. Para el verbo ser, **です** es la forma de cortesía estándar, igual que ます para el resto de verbos.
- Hay 3 grupos:
  - **G1**: acaban en "u" (aunque todos acaban en u). Por ejemplo, ある.
  - **G2**: acaban en "eru" / "iru". Por ejemplo, いる.
  - **G3**: irregulares. **する** (hacer) y **くる** (venir). Muchos verbos se construyen así: **N + する**.
` },
  { fecha: "2026-11-09", cat: "gramatica", titulo: "Forma ます por grupos", temas: ["verbos"],
    texto: `
- **G1**: la "u" pasa a "i" + ます.

| Español | Diccionario | Forma ます |
|---|---|---|
| hablar | はなす | はなします |
| comprar | かう | かいます |
| esperar | まつ | まちます |
| nadar | およぐ | およぎます |
| ir | いく | いきます |
| leer | よむ | よみます |

- **G2**: "eru" / "iru" → "e" / "i" + ます (se quita el る).

| Español | Diccionario | Forma ます |
|---|---|---|
| tener, haber | いる | います |
| comer | たべる | たべます (たべません) |
| ver | みる | みます |
| dormir | ねる | ねます (ねませんでした) |

- さかなをたべません。 No como pescado.
- テレビをみました。 Vi la tele.

- **G3**: する → します; くる → きます.
` },
  { fecha: "2026-11-09", cat: "gramatica", titulo: "El radical del verbo", temas: ["verbos"],
    texto: `
- El radical es la forma ます sin el ます: いきます → いき, よみます → よみ, します → し, きます → き.
` },
  { fecha: "2026-11-09", cat: "gramatica", titulo: "Excepciones: parecen G2 pero son G1", temas: ["verbos"],
    texto: `
- Se hace para deshacer ambigüedades.
- **きる**:
  - G1 → cortar: きります。 かみをきります。 Corto el pelo / el papel.
  - G2 → vestir (prendas de arriba, que te pasas por la cabeza o los brazos): きます。 コートをきます。 Me pongo el abrigo.
- **いる**:
  - G1 → necesitar (va con が): おかねがいります。 Necesito dinero.
  - G2 → tener, haber: ねこがいます。 Hay un gato.
- Más verbos G1 que acaban en る: **はしる** (correr), **かえる** (regresar a casa).
` },
  { fecha: "2026-11-09", cat: "gramatica", titulo: "Contadores específicos que hay que aprender",
    texto: `
- **いくつ** → ¿cuántos? (genérico).
- **なん + contador** → ¿cuántos? (específico).

| Contador | Para |
|---|---|
| 〜まい | cosas planas y finas (billetes) |
| 〜わ | aves y conejos |
| 〜にん | personas (ひとり, ふたり...) |
| 〜さつ | libros, agendas... |
| 〜ひき | animales pequeños |
| 〜ほん | cosas finas y alargadas (boli, zanahoria) |
| 〜ふん | minutos (5 = ごふん, 10 = じゅっぷん) |
| 〜こ | cosas pequeñas que caben en la mano y redondeadas: manzana, huevo, caramelos |
| 〜はい | recipientes de comida o bebida (cuencos, vasos, boles), estén llenos o vacíos |
| 〜とう | animales grandes |
| 〜だい | máquinas, electrodomésticos, coches |
| 〜きゃく | mobiliario (sillas, sofás) |
| 〜けん | edificio completo |
| 〜ちゃく | ropa |
| 〜そく | pares de cosas en los pies (calcetines, zapatos) |
| 〜かい (階) | plantas de un edificio |
| 〜かい (回) | número de veces. También 〜ど (度): número de veces o de sucesos |

| Japonés | Español |
|---|---|
| きって | sello postal |
| うでどけい | reloj de pulsera |
| テレビ | televisión |
` },
  { fecha: "2026-11-16", cat: "gramatica", titulo: "Las horas",
    texto: `
- **時 (じ)**: es el tiempo y se usa para indicar la hora. Se lee じ (lectura china) porque va con otro kanji, el del número.
- **なんじですか。** ¿Qué hora es?
- **いまなんじですか。** ¿Qué hora es ahora?
- Las horas se dicen del 1 al 12.
- Excepciones: 4時 → **よじ**, 7時 → **しちじ**, 9時 → **くじ**.
- **分 (ふん / ぷん)** → minutos. 5 → ごふん; 10 → じゅっぷん.
- にじじゅっぷん → 2:10
- ろくじさんじゅうごふん → 6:35
` },
  { fecha: "2026-11-16", cat: "vocabulario", titulo: "Partes del día", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| あさ | mañana |
| ひる | mediodía (12 a 15 h) |
| よる | noche |
| ごぜん | a. m. (más formal) |
| ごご | p. m. (más formal) |

- あさ5じ = ごぜん5じ (las 5 de la mañana).
- 15:15 → ひるさんじじゅうごふん
- 20:05 → よるはちじごふん
- 7:30 → あさしちじさんじゅっぷん, o あさしちじ**はん** (はん = y media)
- 7:55 → はちじごふん**まえ** (まえ = antes) → las 8 menos 5
` },
  { fecha: "2026-11-16", cat: "gramatica", titulo: "A qué hora: に", temas: ["verbos"],
    texto: `
- わたしは7じ**に**おきます。 Me levanto a las 7. **に** indica un momento del tiempo ("a las 7"). (おきる = despertarse, levantarse)
- わたしは11じにねます。 Me duermo a las 11.
- なんじにおきますか。 ¿A qué hora te levantas? → 7じにおきます。
- けさはなんじにおきましたか。 ¿A qué hora te has levantado esta mañana?
- きのうは 8じにおきました / 3じ(に)ひるごはんをたべました / 4じ**から**はたらきました (から = desde) / 12じにねました。 Ayer me levanté a las 8, comí a las 3, trabajé desde las 4 y me dormí a las 12.

| Japonés | Español |
|---|---|
| とけい | reloj |
| けさ | esta mañana |
| ゆうべ | ayer por la noche |
| きのう | ayer |
| あさごはん | desayuno |
| ひるごはん | comida (del mediodía) |
| おきる | despertarse, levantarse |
| たべる | comer |
| べんきょうする | estudiar |
| はたらく | trabajar |
| ゲームする | jugar a videojuegos |

- Deberes: hacer varias frases de este tipo con lo que hago hoy, y el ejercicio de contadores específicos de Moodle.
` },
  { fecha: "2026-11-18", cat: "kanji", titulo: "Kanji",
    texto: `
- En el listado de Moodle hay 120 kanji. Columnas: el kanji; **おんよみ** (lectura china, en katakana); **くんよみ** (lectura japonesa, en hiragana); **いみ** (significado); **かきじゅん** (orden de escritura).
- Un kanji solo utiliza normalmente la lectura japonesa (くんよみ): 人 → ひと (persona).
- Combinación de kanji → normalmente おんよみ. Puede haber varias lecturas, chinas o japonesas:
  - 三人 → さん**にん** (3 personas)
  - 日本 → にほん (Japón)
  - 日本人 → にほん**じん** (japonés)
- **休** → descanso, pero no es un sustantivo y solo no se puede usar.
  - **休み (やすみ)**: se añade み para hacerlo sustantivo. Esa terminación es la desinencia, **おくりがな**. Si lleva desinencia, se lee en japonés.
  - **休む (やすむ)**: ahora es un verbo (descansar).
  - **休日 (きゅうじつ)**: día de fiesta. Ya no se lee en japonés sino en chino, porque son 2 kanji.
- En Jisho se pega el kanji y se pone #kanji para buscarlo.
` },
  { fecha: "2026-11-18", cat: "kanji", titulo: "Los números en kanji",
    texto: `
- Con los números hay muchas excepciones. Lectura china si van 2 kanji y japonesa si va solo.
- En la lectura japonesa, lo que hay a la derecha del punto (ひと・つ) es la desinencia y va en hiragana.

| Nº | Kanji | おんよみ | くんよみ | Notas |
|---|---|---|---|---|
| 1 | 一 | イチ, イッ | ひと・つ | |
| 2 | 二 | ニ | ふた・つ | |
| 3 | 三 | サン | みっ・つ | |
| 4 | 四 | シ | よっ・つ, よん, よ | Se escribe: caja abierta, rellenar la caja, cerrar la caja. 四月 (しがつ) = abril: el mes 4 se lee し (on-yomi) |
| 5 | 五 | ゴ | いつ・つ | 五月 → ごがつ |
| 6 | 六 | ロク | むっ・つ | Arriba, "la tapa de la olla" |
| 7 | 七 | シチ | なな, なな・つ | 七人 → しちにん |
| 8 | 八 | ハチ | やっ・つ | |
| 9 | 九 | キュウ, ク | ここの・つ | Meses y horas → く (くがつ, くじ). Edad → きゅう (九才, 9 años) |
| 10 | 十 | ジュウ | とお | |

| Japonés | Español |
|---|---|
| たんじょうび | cumpleaños |
| いもうと | mi hermana pequeña. Para la de otra persona se pone さん después (いもうとさん) |
| ページ | página |
| よむ | leer |
| おんなのこ | niña |
| ココナッツ | coco |
` },
  { fecha: "2026-11-18", cat: "gramatica", titulo: "Partículas から y まで",
    texto: `
- **から** → de, desde. Punto de inicio en el tiempo o en el espacio.
- **まで** → a, hasta. Punto de fin en el tiempo o en el espacio.
- **うち** → casa entendida como el hogar.
- うちからだいがくまで二十分(にじゅっぷん)です。 Hay 20 minutos desde mi casa a la universidad.
` },
  { fecha: "2026-11-23", cat: "kanji", titulo: "Más números en kanji",
    texto: `
| Nº | Kanji | Lectura | Notas |
|---|---|---|---|
| 11 | 百 | ヒャク (cien) | Solo on-yomi. Excepciones: 三百 さんびゃく (300), 六百 ろっぴゃく (600), 八百 はっぴゃく (800) |
| 12 | 千 | セン, ち (mil) | Excepciones: 3000 さんぜん, 8000 はっせん |
| 13 | 万 | マン (diez mil) | 一万 いちまん: el 一 siempre se pone, 万 no puede ir solo |
| 14 | 億 | オク (cien millones) | También lleva 一 delante: 一億 |

- がくせいが百人きました。 Vinieron 100 estudiantes.
- 一年(いちねん)は三百六十五日(さんびゃくろくじゅうごにち)です。 Un año son 365 días. (年 = año, no años de edad)
- 九千円(きゅうせんえん)です。 Son 9000 yenes.
- 15000 → 一万五千. 百万円 → 1 millón de yenes.
- **ぶしゅ (部首)** = radical de un kanji, que suele dar sentido al kanji (no en el caso de 億). 億 = 亻 (人, persona) + 立 (levantarse, estar de pie) + 日 (día, sol) + 心 (corazón, metafórico).
` },
  { fecha: "2026-11-23", cat: "gramatica", titulo: "ほしい: desear", temas: ["adjetivos"],
    texto: `
- **N がほしいです。** Desearía tener N. Misma estructura que con すき.
- 一億がほしいです。 Querría tener 100 millones de yenes.
` },
  { fecha: "2026-11-23", cat: "kanji", titulo: "El kanji 日",
    texto: `
| Nº | Kanji | おんよみ | くんよみ |
|---|---|---|---|
| 15 | 日 | ニチ, ジツ | ひ, か |

- Cuando va solo → **ひ**: この日はテストがあります。 Este día hay examen.
- En los 10 primeros días del mes → **か**. Excepciones del 1 al 10: 三日 みっか, 五日 いつか.
- 十二日 → じゅうに**にち**.
- 休日 → きゅう**じつ**.
- 今日は！ → こんにちは (hola).
- Súper excepción: **今日 (きょう)** = hoy. Es una lectura asignada, **あてじ**.
- 今日は五日です。 Hoy es día 5 del mes.
- **ようび** → día de la semana.
` },
  { fecha: "2026-11-23", cat: "kanji", titulo: "El kanji 月",
    texto: `
| Nº | Kanji | おんよみ | くんよみ |
|---|---|---|---|
| 16 | 月 | ガツ, ゲツ | つき (cuando va solo) |

- Meses → **がつ**: 六月 ろくがつ, 三月 さんがつ (marzo).
- Día de la semana → **げつ**: げつようび = lunes.
- **先月 (せんげつ)** = el mes pasado; **今月 (こんげつ)** = este mes; **来月 (らいげつ)** = el mes que viene.
- 九月(くがつ)の月(つき)はとてもきれいです。 La luna de septiembre es muy bonita. (とても = muy)
- **三ヶ月 (さんかげつ)** = 3 meses. La ヶ pequeña también puede ponerse ケ o カ, pero se lee siempre KA.
` },
  { fecha: "2026-11-23", cat: "gramatica", titulo: "Aproximadamente: ごろ y ぐらい",
    texto: `
- **〜ごろ** → temporal (decir la hora).
- **〜ぐらい** → cantidad.
- 7じにおきました。 Me he levantado a las 7. → 7じごろにおきました。 Me he levantado sobre las 7.
- 5じごろにおやつをたべます。 Meriendo sobre las 5. (おやつ = merienda)
- それは5キロぐらいです。 Son aproximadamente 5 kilos.
- 2リットルぐらいの水(みず)をのみました。 He bebido aproximadamente 2 litros de agua.
- いちじ → la una. いちじかん → una hora de duración. いちじかんぐらい → aproximadamente 1 hora de duración.

| Japonés | Español |
|---|---|
| おやつ | merienda |
| キロ | kilo |
| リットル | litro |
| テスト | examen |
| とても | muy |
| 〜じかん | horas de duración |
` },
  { fecha: "2026-11-25", cat: "vocabulario", titulo: "En un restaurante de comida rápida", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| 〜てん | tienda de... |
| メニュー | carta, menú |
| たんぴん (単品) | solo el artículo (no el menú) |
| セット | el set, el menú (con patatas) |
| フライドポテト | patatas fritas |
| サイズ | tamaño. S → エス, M → エム, L → エル |
| デザート | postres |
| アップルパイ | tarta de manzana |
| ドリンク | bebidas |
| ウーロン茶 (ウーロンちゃ) | té oolong. 茶 (ちゃ) = té; arriba lleva 艹, "corona de hierba", que normalmente tiene que ver con vegetales |
| ジュース | zumo |

- Precios: **[producto] セット / たんぴん で 六百十円です。** El menú / solo el producto cuesta 610 yenes.
- **[producto] セット / たんぴん で いくらですか。** ¿Cuánto cuesta el menú / el producto solo?
- 三つのサイズ: hay 3 tamaños.
` },
  { fecha: "2026-11-25", cat: "vocabulario", titulo: "Direcciones", temas: ["nombres"],
    texto: `
| Japonés | Kanji | Español |
|---|---|---|
| ひだり | 左 | izquierda |
| みぎ | 右 | derecha |
| した | 下 | debajo |
| うえ | 上 | arriba, encima |
` },
  { fecha: "2026-11-25", cat: "kanji", titulo: "Kanji 17: 火",
    texto: `
- **火**: カ (on), ひ (kun). Fuego.
- 火をつけてください。 Enciende el fuego, por favor. (つける = encender; **〜てください** = nos piden hacer algo)
- ふじ山は火山(かざん)です。 El monte Fuji es un volcán.
- 火曜日(かようび)のあさテストがあります。 Hay examen el martes por la mañana.
` },
  { fecha: "2026-11-25", cat: "kanji", titulo: "Kanji 18: 水",
    texto: `
- **水**: スイ (on), みず (kun; a veces おみず). Agua.
- Cuando usamos お como prefijo honorífico, después se usa la lectura kun.
- 水よう日(すいようび)はえいがかんへ行きませんか。 ¿Por qué no vamos al cine el miércoles? **〜ませんか** sirve para proponer planes.
- パソコンの上(うえ)に水があります。 Hay agua encima del portátil.
` },
  { fecha: "2026-11-25", cat: "kanji", titulo: "Kanji 19: 木",
    texto: `
- **木**: ボク, モク (on), き (kun). Árbol, madera.
- もくようび → jueves.
- 木の下ににひきのこねこがいます。 Hay 2 gatitos debajo del árbol. (こねこ = gatito)
- もくようびはテニスをします。 El jueves juego al tenis. (テニスをする = jugar al tenis)
- 日本で木刀を買(か)いました。 Compré una espada de madera en Japón. 木刀 se puede leer de las dos formas: きがたな (kun) o ぼくとう (on).
- ¿Por qué で y no に?
  - **に** con います / あります → estar o existir en un sitio.
  - **で** → cuando se hace una acción en algún sitio. クラスでたべます。 Como en clase.
` },
  { fecha: "2026-11-25", cat: "kanji", titulo: "Kanji 20: 金",
    texto: `
- **金**: キン (on), かね (kun). Dinero, oro.
- おかね → dinero. きん → oro.
- Todos los metales en japonés usan este kanji como radical básico.
- むかしは貝(かい)はお金でした。 Antiguamente las conchas eran dinero (se usaban como medio de pago). (むかし = hace tiempo, antiguamente; 貝 = concha)
- いけの中(なか)に金魚(きんぎょ)がいます。 Hay un pez dorado en el estanque. (いけ = estanque; きんぎょ = pez dorado, es una carpa)
` },
  { fecha: "2026-11-25", cat: "kanji", titulo: "Kanji 21: 土",
    texto: `
- **土**: ド, ト (on), つち (kun). Tierra (el elemento, no el planeta).
- どようび → sábado.
- **〜へ行きました。** Fui a... (へ se lee "e").
- どようびのよるレストランへ行きます。 El sábado por la noche voy al restaurante.
- この土地(とち)にいえを立ちました。 Edifiqué una casa en este terreno. (土地 = terreno, parcela; 立 = estar de pie o levantarse, también edificar o construir. Para construir hay otro kanji más complicado, 建, que no entra en este nivel.)
- どようびが休みの日です。 El sábado es día de fiesta / descanso.
` },
  { fecha: "2026-11-25", cat: "vocabulario", titulo: "Días y días de la semana", temas: ["nombres"],
    texto: `
- おととい (anteayer) ← きのう (ayer) ← 今日 きょう (hoy) → あした (mañana) → あさって (pasado mañana).
- 今日はなんようびですか。 ¿Qué día de la semana es hoy?
- きのうはなんようびでしたか。 ¿Qué día de la semana fue ayer?

| Japonés | Kanji | Español |
|---|---|---|
| げつようび | 月 | lunes |
| かようび | 火 | martes |
| すいようび | 水 | miércoles |
| もくようび | 木 | jueves |
| きんようび | 金 | viernes |
| どようび | 土 | sábado |
| にちようび | 日 | domingo |

- El domingo suele ser el primer día de la semana.
- Días del mes: del 11 al 31 se dice número + にち (lectura regular).
- Deberes: estudiar los días de la semana, hoy/ayer/mañana... y los números, mucho.
` },
  { fecha: "2026-11-30", cat: "kanji", titulo: "Kanji 22: 曜",
    texto: `
- **曜**: ヨウ, solo on-yomi. No es sustantivo, necesita de otros. Es la clave del "día de la semana".
- あしたは何曜日(なんようび)ですか。 ¿Qué día de la semana es mañana?
` },
  { fecha: "2026-11-30", cat: "kanji", titulo: "Kanji 23: 週",
    texto: `
- **週**: シュウ (on). Semana.
- 今週 (こんしゅう) → esta semana. 来週 (らいしゅう) → la próxima semana. 先週 (せんしゅう) → la semana pasada.
- 来週から学校(がっこう)があります。 A partir de la semana que viene tengo escuela.
- 先週友(とも)だちとこうえんをさんぽしました。 La semana pasada paseé por el parque con amigos.
  - **と** detrás de una persona puede significar "con".
  - **を** = "por" cuando va con un verbo de desplazamiento.
- さんぽ → paseo. さんぽしました → hice un paseo (paseé).
- 山 (やま) → montaña. 行く (いく) → ir.
` },
  { fecha: "2026-11-30", cat: "kanji", titulo: "Kanji 24: 年",
    texto: `
- **年**: ネン (on), とし (kun). Año (no de edad; eso es さい).
- Fecha: año, mes, día. 二〇二六年十一月三十日(月曜日) = lunes, 30 de noviembre de 2026.
- 〇 es una simplificación del cero. El año no se escribe "2026" sino con los números por separado: 二〇二六. Se lee にせんにじゅうろくねん.

| Japonés | Español |
|---|---|
| 今年 (ことし) | este año (no es こんねん) |
| 来年 (らいねん) | el año que viene |
| 去年 (きょねん) | el año pasado |

- 二年前(にねんまえ)大学(だいがく)をそつぎょうしました。 Me gradué en la universidad hace dos años. (前 = antes, lo mismo que en "menos N minutos"; そつぎょうする = graduarse)
- 新年(しんねん)おめでとう！ ¡Feliz año nuevo! (おめでとう = ¡felicidades!)
- Nota: poner fechas en la práctica de kanji.
` },
  { fecha: "2026-11-30", cat: "kanji", titulo: "Kanji 25: 田",
    texto: `
- **田**: デン (on), た (kun). Campo de arroz. No puede ir solo.
- 田んぼ (たんぼ) → campo de arroz.
- 水田 (すいでん) → también arrozal.
- その人は田中(たなか)さんのお母(かあ)さんです。 Esa persona es la madre de Tanaka.
- 水田にとりがいました。 Había pájaros en el arrozal.
` },
  { fecha: "2026-11-30", cat: "kanji", titulo: "Kanji 26: 山",
    texto: `
- **山**: サン (on), やま (kun). Montaña.
- 火山 (かざん) → volcán.
- のぼる → escalar, subir. せんしゅうやまにのぼりました。 La semana pasada subí a la montaña.
- 火山が見(み)たいです。 Quiero ver un volcán. **〜たい** es la terminación para decir "quiero (hacer)".
- 士 (samurái o guerrero) y 土 (tierra) se parecen: en 士 la línea de arriba es más larga.
` },
  { fecha: "2026-11-30", cat: "kanji", titulo: "Kanji 27: 川",
    texto: `
- **川**: セン (on), かわ (kun). Río.
- Con el nombre de un río se usa がわ: エブロ川 (エブロがわ), el Ebro.
- 川でおよぎます。 Nado en el río. (No es に porque está haciendo una acción.)
- 川にいます。 Estoy en el río.
- 氵 es el radical de 水: 泳 = nadar; 河 (かわ) = río muy grande.
- 河川(かせん)の本を買いました。 Compré un libro de ríos.
- アマゾン川はとてもながい川です。 El río Amazonas es un río muy largo.
` },
  { fecha: "2026-11-30", cat: "gramatica", titulo: "Adjetivos: けいようし", temas: ["adjetivos"],
    texto: `
- Hay 2 tipos de adjetivos.
- **1. En い**: terminan en い. La い es la desinencia que indica presente afirmativo. Siempre va el ideograma (kanji) y luego い: 赤い (あかい) = rojo.
  - あかいです。 Es rojo.
  - あかくないです。 No es rojo.

| | Afirmativo (+) | Negativo (−) |
|---|---|---|
| Presente | 〜い | 〜くない |
| Pasado | 〜かった | 〜くなかった |

- Detrás siempre va **です**, sea cual sea la flexión.
- たかい (alto, caro) → たかくない. ふるい (viejo, de cosas). あおい (azul).
- Cuidado con adjetivos que acaban en い pero no en hiragana:
  - 有名 → **ゆうめい** → famoso. NO es adjetivo en い.
  - **きれい** → tampoco es en い. Significa bonito, limpio, guapo. Se suele escribir en hiragana: tiene 2 kanji que no están entre los ~2000 oficiales, así que siempre irá en hiragana.
- このおてらはふるくないです。 Este templo no es antiguo.
- カメラはたかくなかったです。 La cámara no era cara.
- あおいTシャツをかいました。 Me compré una camiseta azul.
- おてら → templo budista. じんじゃ → templo sintoísta.
` },
  { fecha: "2026-12-02", cat: "curiosidades", titulo: "えと: el horóscopo chino",
    texto: `
| Japonés | Español |
|---|---|
| えと | horóscopo chino, signo del zodiaco |
| どうぶつ | animal |
| ねずみ | rata, ratón |
| うし | buey, vaca |
| とら | tigre |
| うさぎ | conejo |
| たつ | dragón |
| へび | serpiente |
| うま | caballo |
| ひつじ | oveja |
| さる | mono |
| とり | pájaro (gallina) |
| いぬ | perro |
| いのしし | jabalí |

- ひつじ年(どし) → año de la oveja en el えと.
- 何年(なにどし)ですか。 / えとは何ですか。 Para preguntar tu animal del えと.
- **うまれる** → nacer.
  - [año] にうまれましたか。 ¿Naciste en [año]?
  - [año] ねんにうまれました。 Nací en [año].
- 何年 se lee **なんねん** para el resto de preguntas de "en qué año".
` },
  { fecha: "2026-12-02", cat: "gramatica", titulo: "Adjetivos: い y な", temas: ["adjetivos"],
    texto: `
**1. En い**

| Kanji | Lectura | Español |
|---|---|---|
| 大きい | おおきい | grande |
| 高い | たかい | alto, caro |
| 新しい | あたらしい | nuevo |
| | あおい | azul |
| | ふるい | viejo, antiguo (para cosas o lugares) |

**2. En な**

| Japonés | Español |
|---|---|
| にぎやか | animado |
| まじめ | serio (responsable) |
| しずか | silencioso, tranquilo |
| ゆうめい | famoso (es en な) |
| きれい | bonito (es en な) |

- Se añade **な** cuando va detrás un sustantivo:
  - にぎやかなパーティーです。 Es una fiesta animada.
  - まじめな人です。 Es una persona seria.
  - しずかなひつじです。 Es una oveja tranquila.
  - きれいなつき。 Una luna bonita.
  - ゆうめいな人。 Una persona famosa.
- Pero sin sustantivo detrás no lleva な: パーティーはにぎやかです。 La fiesta es animada.
- しずかなまちでした。 Era una ciudad tranquila.
` },
  { fecha: "2026-12-02", cat: "gramatica", titulo: "Unión de adjetivos", temas: ["adjetivos"],
    texto: `
- Miro el primer adjetivo:
  - Si es en **い** → se quita la い y se une con **くて**.
  - Si es en **な** → se une con **で**.
- くるまはあおくてしろいです。 El coche es azul y blanco. (quito la い de あおい)
- くるまはあおくてしずかです。 El coche es azul y silencioso. (しずか es en な)
- このまちはしずかであんぜんです。 Esta ciudad es tranquila y segura.
- しずかであんぜんなまちです。 Es una ciudad tranquila y segura. (pongo な si el último va con sustantivo detrás)

| Japonés | Español |
|---|---|
| やすい | barato |
| おいしい | bueno de sabor, rico |
| あかるい | luminoso |
| ひろい | amplio |
| つまらない | aburrido |
| へや | habitación |
| としょかん | biblioteca |
| えいが | película |

- Ejemplos:
  1. へやはあかるくてひろいです。 La habitación es luminosa y amplia.
  2. としょかんはしずかできれいです。 La biblioteca es tranquila y bonita.
  3. えいがはながくてつまらないです。 La película es larga y aburrida.
- En pasado solo cambia el último adjetivo, y afecta a todos: えいがはながくてつまらなかったです。 La película era (fue) larga y aburrida.
- Con な en pasado se cambia です por **でした**.
` },
  { fecha: "2026-12-02", cat: "gramatica", titulo: "Unir dos adjetivos en negativo: くも", temas: ["adjetivos"],
    texto: `
- ラーメンはやすくもおいしくないです。 El ramen no es ni barato ni rico. (**くも** = unión negativa)
- Pero se suele repetir el くも: ラーメンはやすくもおいしくもありません。
` },
  { fecha: "2026-12-02", cat: "gramatica", titulo: "Más ejemplos", temas: ["adjetivos"],
    texto: `
- さやかさんはかしこくてまじめです。 Sayaka es inteligente y seria.
- ○○な人です。 Es una persona inteligente y responsable.
- さやかさんはまじめでかしこい人です。 Sayaka es una persona responsable e inteligente.
- **あたまがいい** → inteligente también, porque es "buena de cabeza" (あたま = cabeza, いい = bueno).
` },
  { fecha: "2026-12-02", cat: "gramatica", titulo: "El adjetivo いい", temas: ["adjetivos"],
    texto: `
- **いい** → solo para el presente afirmativo.
- En las demás formas, la primera い se transforma en **よ**: **よくない**, **よかった**, **よくなかった**.
- Para unir: あたまが**よくて**... Solo es あたまがいい en presente afirmativo.
` },
  { fecha: "2026-12-09", cat: "kanji", titulo: "Kanji 28: 貝",
    texto: `
- **貝**: no tiene on-yomi; **かい** (kun). Concha.
- Aparece mucho en otros kanji como radical.
- むかし貝はお金でした。 Hace mucho, las conchas eran dinero.
- Hay ideogramas que lo usan porque están relacionados con el valor: 買 → comprar.
- ベルギーでムール貝をたべました。 Comí mejillones en Bélgica. (ベルギー = Bélgica; で = en, para acciones; ムール貝 = mejillón)
` },
  { fecha: "2026-12-09", cat: "kanji", titulo: "Kanji 29: 魚",
    texto: `
- Las patitas de abajo se usan en algunos animales.
- **魚**: ギョ (on), さかな, うお (kun).
- 魚がだいすきです。 Me encanta el pescado. (すき = me gusta; だいすき = me encanta)
- 金魚すくいは日本のあそびです。 El *kingyo sukui* (juego de rescatar peces dorados) es un juego japonés. (あそび = entretenimiento, juego)
- さやかさんは人魚(にんぎょ)のようにおよぎます。 Sayaka nada como una sirena. (人魚 = sirena; **のように** = como, analogía)
` },
  { fecha: "2026-12-09", cat: "kanji", titulo: "Kanji 30: 海",
    texto: `
- 氵 es el radical de 水 (agua).
- **海**: カイ (on), うみ (kun). Mar.
- 海のちかくにすんでいます。 Vivo cerca del mar. (ちかく = cerca; すんでいます = vivo en)
- 海外(かいがい)へ行きたいです。 Quiero ir al extranjero. (海外 = ultramar → extranjero; 外 = exterior; **たい** = desinencia para "quiero")
- 外国 (がいこく) → extranjero.
` },
  { fecha: "2026-12-09", cat: "kanji", titulo: "Kanji 31: 花",
    texto: `
- 草 (くさ) = hierba. El radical es 艹 (la corona de hierba), y cuando se usa suele ser algo relacionado con el mundo vegetal.
- **花**: カ (on), はな (kun). Flor.
- かびんに白(しろ)い花があります。 En el jarrón hay flores blancas.
- たくさんの花粉(かふん)があります。 Hay mucho polen. (たくさん = mucho; 粉 = partícula, polvo)
` },
  { fecha: "2026-12-09", cat: "kanji", titulo: "Kanji 32: 雨",
    texto: `
- **雨**: ウ (on), あめ, あま (kun). Lluvia.
- 雨がふる。 Llueve. También: 雨です。
- **ふる** → caer, precipitar un fenómeno atmosférico; también para la nieve. Pasado: ふりました.
- きのう大雨(おおあめ)でした。 Ayer hubo un diluvio, mucha lluvia.
` },
  { fecha: "2026-12-09", cat: "kanji", titulo: "Kanji 33: 空",
    texto: `
- 宀 viene de ウ y se llama "corona de U".
- **空**: クウ (on), そら (cielo), から (vacío), あ・く (vacante) (kun).
- Con desinencia く: 空く (あく) → quedar vacante o vacío (un taxi libre).
- 空をとぶ。 Volar por el cielo.
- 空手(からて)をれんしゅうします。 Practico kárate. (手 = mano; れんしゅう = práctica, entrenamiento; れんしゅうする = entrenar, practicar)
- 空手のれんしゅうをします。 Hago entrenamiento de kárate.
- くうこうまでタクシーで行きました。 Fui al aeropuerto en taxi.
- 空気(くうき)を読(よ)む。 Ser consciente de la situación ("leer el ambiente"; 読む = leer).
` },
  { fecha: "2026-12-09", cat: "kanji", titulo: "Kanji 34: 友",
    texto: `
- **友**: ユウ (on), とも (kun).
- 友だちに会(あ)う。 Encontrarse con un amigo. (に = a; 会う = encontrarse)
- 田中さんは友人(ゆうじん)です。 Tanaka es un amigo. (友人 = amigo, un pelín más formal)
- 親友 (しんゆう) → muy buen amigo.
` },
  { fecha: "2026-12-09", cat: "gramatica", titulo: "Gustos: すき y きらい", temas: ["adjetivos"],
    texto: `
- **すき** sería un adjetivo en な.
- **N がすきです。** Me gusta N.
- **なにがすきですか。** ¿Qué te gusta?
- **N はすきではありません。** No me gusta N.
- **N はすきじゃないです。** No me gusta N (más coloquial).
- Detestar → **きらい**.
` },
  { fecha: "2026-12-14", cat: "kanji", titulo: "Kanji 35: 人",
    texto: `
- **人**: ジン, ニン (on), ひと (kun). Persona(s). Hay muchos casos que revisar y aprenderse.
` },
  { fecha: "2026-12-14", cat: "kanji", titulo: "Kanji 36: 手",
    texto: `
- **手**: シュ (on), て (kun). Mano(s).
- 手を洗(あら)いました。 Me he lavado las manos. (洗う = lavarse)
- お手洗(てあら)い → lavabo, aseo (también トイレ).
- 手をあげてください。 Levanta las manos. (あげる = levantar; 〜てください = petición)
- かれは歌手(かしゅ)です。 Él es cantante. 手 como sufijo indica ocupación. (かれ = él)
- 上手 (じょうず) → hábil. 下手 (へた) → torpe.
- **N が上手です(ね！)**: ¡Qué bien se te da N! / N が下手です: se me da mal N.
` },
  { fecha: "2026-12-14", cat: "vocabulario", titulo: "Aficiones (para hablar de gustos y habilidades)", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| ゲーム | videojuegos |
| コンピューター | ordenador |
| スポーツ | deporte |
| うた | canción, cantar |
| ダンス | baile |
| げんご | idiomas |
| すうがく | matemáticas |
| りょうり | cocina |
| え | el dibujo |
| ギター | guitarra |
| べんきょう | estudio |

- **わたしも** → yo también, o yo tampoco.
- **あまりじょうずではありません。** No se me da demasiado bien. あまり = "no demasiado"; siempre con el verbo en negativo.
- けしょうしつ → también es el baño (けしょう = maquillaje).
` },
  { fecha: "2026-12-14", cat: "kanji", titulo: "Kanji 37: 足",
    texto: `
- **足**: ソク (on), あし (kun). Pie o pierna.
- Dos verbos, los dos se leen た:
  - **足りる (たりる)** → bastar, ser suficiente.
  - **足す (たす)** → sumar, añadir.
- **N がいたいです。** Me duele N (いたい es adjetivo en い).
- 足がいたくないです。 No me duelen los pies / las piernas.
- 1足す1は2です。 1 + 1 son 2.
- 水が足りません。 No hay suficiente agua. En negativo, たりる se suele usar para decir "no hay suficiente".
` },
  { fecha: "2026-12-14", cat: "gramatica", titulo: "Adjetivos: repaso y forma adverbial", temas: ["adjetivos"],
    texto: `
- **あかるい** → luminoso (espacios); de una persona, extrovertida.
- **げんき** → vital, alegre.
- 山田(やまだ)さんはあかるくてげんきです。 Yamada es extrovertido y alegre.
- 山田さんはあかるくてげんきな人です。 Yamada es una persona extrovertida y alegre.
- 山田さんはげんきであかるい人です。 Yamada es una persona alegre y extrovertida.

**Forma adverbial: usar adjetivos como adverbios, con verbos**

- **なる** → convertirse, llegar a ser de manera natural. Sirve para decir que algo se vuelve (por ejemplo, caro), no porque yo lo haga, sino porque ocurre naturalmente.
- Adjetivo en **い**: quito la い y pongo **く**: たかい → **たかくなる** (encarecerse).
  - かおがあかくなる。 Se enrojece la cara.
- Adjetivo en **な**: se añade **に**: しずか → **しずかになる**.
  - みちがしずかになる。 La calle se vuelve silenciosa.
` },
  { fecha: "2026-12-16", cat: "vocabulario", titulo: "Repaso de adjetivos", temas: ["adjetivos"],
    texto: `
| En な | Español |
|---|---|
| にぎやか | bullicioso, animado |
| きれい | limpio, bonito |
| げんき | con vitalidad, buen ánimo |
| ゆうめい | famoso |
| しずか | silencioso |
| しんせつ | amable |

| En い | Español |
|---|---|
| ちいさい | pequeño |
| おおきい | grande |
| やすい | barato |
| いい | bueno |
| ひろい | amplio |
| あかるい | luminoso |
| おいしい | rico de sabor |
| あつい | caliente (materia o clima), calor molesto |
| さむい | frío (clima), excesivo |
| すずしい | fresco (tiempo, clima), agradable |
| あたたかい | calor agradable |
| たのしい | divertido |
| おもしろい | divertido, interesante |
| うるさい | muy ruidoso, molesto |

- **どんなへやですか。** ¿Qué tipo de habitación tienes? ¿Cómo es? (どんな = qué tipo de, cómo es)
` },
  { fecha: "2026-12-16", cat: "vocabulario", titulo: "Vocabulario: mi ciudad", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| テレビとう | torre de televisión (とう = torre) |
| ゆきまつり | festival de nieve (まつり = festival) |
| たくさん | mucho |
| ふゆ | invierno |
| たんご | vocabulario |
| てんき | clima, tiempo |
| ふる | precipitar (llover, nevar...) |
| ボランティア | voluntario |
| かつどう | actividad |
| まち | ciudad, pueblo |

- 人がたくさんいます。 Hay mucha gente.
- ふゆはさむくて、ゆきがたくさんふります。 El invierno es frío y nieva mucho. くて no solo une adjetivos: también se usa para coordinar con otras frases.
- Deberes: hacer ejercicios de gramática y una redacción **わたしのまち** (puede ser ciudad, pueblo...).
` },
  { fecha: "2026-12-16", cat: "gramatica", titulo: "Conectores",
    texto: `
- **そして** → al principio de una frase. Añade información a algo que acabamos de decir: "y", "además".
  - 山田さんはかいしゃいんです。そして、ボランティアとしてかつどうをしています。 Yamada es oficinista. Además, trabaja como voluntario. (として = como)
- **それから** → "después de eso", "además", "entonces". Para decir lo que hacemos después de algo.
- **でも** → "pero". Al principio de frase.
- **だから** → "por eso". Al principio de frase.
- (**よく** → adverbio de frecuencia: a menudo.)
- **〜が** → "pero", dentro de una frase.
  - ラーメンはたかいですが、おいしいです。 El ramen es caro, pero está rico.
  - Con が, el です se lee "desu" (no "des"), y el ます "masu".
- **〜から** → para dar un motivo.
  - Aclaración: como partícula, から es "desde" (un punto de partida temporal o espacial): えいがは7じからです。 La película es desde las 7 (empieza a las 7). バルセロナから行きます。 Iré desde Barcelona.
  - おいしいですから、よくたべます。 Como está rico, lo como a menudo.
- **〜と / 〜も** → unión de sustantivos y "también".
  - こうえんとテレビとうがあります。 Hay un parque y una torre de televisión.
  - ラーメンもゆうめいです。 Y el ramen también es famoso.
` },
  { fecha: "2026-12-16", cat: "kanji", titulo: "Kanji 38: 目",
    texto: `
- **目**: モク (on), め (kun). Ojo.
- ちゃいろ → marrón (color del té).
- 山田さんは目がちゃいろです。 Yamada tiene los ojos marrones.
` },
  { fecha: "2026-12-16", cat: "kanji", titulo: "Kanji 39: 耳",
    texto: `
- **耳**: ジ (on), みみ (kun). Oreja.
- 耳が大(おお)きいです。 Tengo las orejas grandes.
- Estructura: **Persona は parte del cuerpo が adjetivo です。**
` },
  { fecha: "2026-12-16", cat: "gramatica", titulo: "が y は con adjetivos", temas: ["adjetivos"],
    texto: `
- Para adjetivos también se puede usar が: 月が丸(まる)いです / 月は丸いです。 La luna es redonda.
  - Con **が** el matiz es que ahora está llena, pero la luna no siempre está llena.
  - Con **は** es que es redonda: algo que no cambia.
- そらがあおいです。 El cielo es azul, pero ahora; en otro momento puede cambiar, por eso se usa が y no は.
- Aさんはせがたかいです。 La estatura de A es alta = A es alto. (せ = estatura)
- Para descripciones de alguien se usa が antes del adjetivo, en general.
` },
  { fecha: "2026-12-16", cat: "kanji", titulo: "Kanji 40: 口",
    texto: `
- **口**: コウ (on), くち (kun). Boca.
- 口ばっかり → charlatán (ばっかり = sin parar).
- 入口 (いりぐち) → entrada. 入 = entrada. También se puede ver 入り口.
- 出口 (でぐち) → salida.
- 人口 (じんこう) → población (cantidad).
` },
  { fecha: "2026-12-21", cat: "kanji", titulo: "Kanji 41: 子",
    texto: `
- **子**: シ (on), こ (kun). Chico/a, niño/a, hijo/a; también alguien joven y la cría de un animal.
- あの子はかしこいです。 Aquel niño es inteligente. (かしこい = inteligente)
- **王** (おう) → rey (no vale para reina). **王子** (おうじ) → príncipe.
- 王子は王さまのむすこです。 El príncipe es el hijo del rey. (むすこ = hijo; むすめ = hija)
- Excepciones, porque se lee こ aunque va con otros kanji:
  - **子ども** (こども) → niño.
  - **おや子どん** (おやこどん) → oyakodon: cuenco de arroz con pollo y huevo. (おや = padres: padre y madre)
  - **子犬** (こいぬ) → cachorro, cría del perro.
` },
  { fecha: "2026-12-21", cat: "kanji", titulo: "Kanji 42: 男",
    texto: `
- **男**: ダン, ナン (on), おとこ (kun). Hombre.
- Abajo lleva **力** (ちから): poder, fuerza, energía.
- **長男** (ちょうなん) → primer hijo varón.
- **男女** (だんじょ) → unisex (los baños, por ejemplo).
` },
  { fecha: "2026-12-21", cat: "kanji", titulo: "Kanji 43: 女",
    texto: `
- **女**: ジョ (on), おんな (kun). Mujer. Se escribe en tres pasos: く → 𠃊 → 女.
- No se suele decir solo 男 o 女. Normalmente se dice:
  - **男の人** (おとこのひと) → hombre.
  - **女の人** (おんなのひと) → mujer.
- Más elegante (de género masculino / femenino):
  - **男性** (だんせい) → caballero.
  - **女性** (じょせい) → dama.
  - 性 = género, sexo.
` },
  { fecha: "2026-12-21", cat: "kanji", titulo: "Kanji 44: 円", temas: ["adjetivos"],
    texto: `
- **円**: エン (on), まる・い (kun). Como sustantivo, círculo; como adjetivo, algo circular o redondo. También es el **yen**.
- 月は円(まる)いです。 La luna es circular.
- **丸い** (まるい): coincide la lectura kun, pero la on es ガン. Es igual que 円い (redondo), pero como adjetivo se usa más 丸い.
- **半円** (はんえん) → semicírculo. 半 es la "y media" de las horas; también es "mitad".
` },
  { fecha: "2026-12-21", cat: "vocabulario", titulo: "Vocabulario: Navidad", temas: ["nombres"],
    texto: `
| Japonés | Español |
|---|---|
| サンタクロース | Papá Noel |
| ゆきだるま | muñeco de nieve (daruma de nieve) |
| ほし | estrella |
| そり | trineo |
| くつした | calcetines (くつ = zapatos) |
| えんとつ | chimenea |
| トナカイ | reno |
| プレゼント | regalo |
| すず | campana, cascabel |
| ろうそく | velas |
| サンタぼうし | gorro de Papá Noel (ぼうし = gorro, sombrero) |
| マフラー | bufanda |
| てぶくろ | guantes |
| ココア | bebida caliente de cacao |
| ケーキ | pastel, tarta |
| ローストチキン | pollo asado |
` },
  { fecha: "2026-12-21", cat: "vocabulario", titulo: "Otras palabras y Año Nuevo", temas: ["adjetivos"],
    texto: `
- **てんけいてき** → típico (adjetivo en な).
- **こいびと** → pareja (persona amada).
- **あけましておめでとう** / **しんねんおめでとう** → ¡Feliz Año Nuevo!
` },
  { fecha: "", cat: "ejercicios", titulo: "Ejercicio: きょうしつ (aula) y へや (habitación)", temas: ["nombres"],
    texto: `
- つくえになにがありますか。 ¿Qué hay en el escritorio? → ほんとコンピュータがあります。 Hay un libro y un ordenador.
- いすになにがありますか。 ¿Qué hay en la silla? → かばんがあります。
- きょうしつにまどがありますか。 ¿Hay ventanas en el aula? → はい、まどがあります。
- きょうしつにがくせいがいますか。 ¿Hay estudiantes en el aula? → いいえ、がくせいがいません。
- Para unir sustantivos ("y") se usa と: つくえにほんとしょくぶつがあります。
- へやになにがいますか。 ¿Qué (animal) hay en la habitación? → ねこがいます。
- つくえにぼうしがありますか。 ¿Hay un sombrero en el escritorio?
- ほんはどこにありますか。 ¿Dónde está el libro?
- ベッドになにがありますか。 ¿Qué hay en la cama?

| Japonés | Español |
|---|---|
| コンピュータ | ordenador |
| ベッド | cama |
| ふく | ropa |
| ずぼん | pantalón |
| しょくぶつ | planta |
` },
  { fecha: "", cat: "ejercicios", titulo: "Dictado de clase",
    texto: `
| Japonés | Español |
|---|---|
| あめ | lluvia |
| さむい | frío (adjetivo en い) |
| とうきょう | Tokio (corregido de とおきょう) |
| ちかてつ | metro (tren bajo tierra) |
| どうぶつ | animal, animales |
| あに | mi hermano mayor |
| えいが | película, sala de cine |
| がっこう | colegio, escuela |
| やすみ | descanso, fiesta, vacación |
| わたし | yo |
` },
  { fecha: "", cat: "vocabulario", titulo: "Resumen: palabras de clase por tipo (hasta el 21/12)", temas: ["nombres", "verbos"],
    texto: `
### Adjetivos en い
あおい (azul), あかい (rojo), くろい (negro), おおきい (grande), ちいさい (pequeño), あたらしい (nuevo), いそがしい (ocupado), おかしい (extraño), かしこい (inteligente), いい (bueno), たのしい (divertido), おもしろい (interesante, divertido), いたい (doloroso), くるしい (doloroso psicológicamente), かわいい (mono), おいしい (delicioso), あまい (dulce), からい (picante), さむい (frío), おおい (abundante), あたたかい (calentito), あつい (caliente, quema), たかい (alto, caro), ふるい (viejo, de cosas), ながい (largo), やすい (barato), あかるい (luminoso), ひろい (amplio), つまらない (aburrido), しろい (blanco), すずしい (fresco, agradable), うるさい (ruidoso, molesto), まるい (redondo)

### Adjetivos en な
げんき (sano, con energía), きれい (bonito; acaba en い pero es en な), しんせつ (amable), すてき (precioso, chulo), あんぜん (seguro), すき (que gusta), だいすき (que encanta), ゆうめい (famoso; acaba en い pero es en な), にぎやか (animado), まじめ (serio, responsable), しずか (silencioso, tranquilo), きらい (que se detesta), じょうず (hábil), へた (torpe), てんけいてき (típico)

(También: ほしい (deseado, en い) y とても (muy).)

### Sustantivos
- **Personas y familia**: がくせい, せんせい, きょうし, いしゃ, べんごし, かんごし, かいしゃいん, てんいん, りょうりにん, しゃちょう, えきいん, アナウンサー, ユーザー, ママ, パパ, ベビー, かた, みんな, ともだち, ひと, ひとびと, おとうさん, おかあさん, おじいさん, おばあさん, おじさん, おばさん, おねえさん, あに, あね, いもうと, むすこ, むすめ, こども, おんな, おとこ, ろうじん, かぞく, わたし, わたしたち, あなた, きみ, かのじょ
- **Cuerpo**: かお, て, くち, した, こし, はな (nariz), め, ひざ, あし, こころ, しんぞう, あたま, かみ (pelo), みみ, おなか, こえ, せ (estatura)
- **Animales**: ぞう, たこ, いか, たぬき, きつね, さかな, かに, いぬ, ねこ, へび, うま, うさぎ, とら, とり, わに, うし, どうぶつ, こねこ, きんぎょ, かい (concha), ねずみ, たつ, さる, ひつじ, いのしし
- **Comida y bebida**: すし, おさけ, おかし, しお, すいか, なす, あずき, てっかまき, こうじ, せんべい, こんぶ, たこやき, みかん, もも, こめ, にく, おだんご, もち, うどん, ぎょうざ, りょうり, わさび, わかめ, みず, ごはん, たまご, やさい, だし, りんご, チーズ, ケーキ, ココア, ソース, アイス, ウイスキー, たべもの, のみもの, うめぼし, めん, ラーメン, パスタ, ペスト, ココナッツ, ホットココア, アイスコーヒー, ヨーグルト, フライドポテト, アップルパイ, デザート, ドリンク, ウーロンちゃ, ちゃ, ムールがい, さかな / うお, ジュース, たんぴん, セット, メニュー
- **Lugares**: いえ, えき, くうこう, こうえん, がっこう, こうこう, きっさてん, しょくどう, びょういん, びよういん, さかなや, にくや, はなや, とりい, きょうと, みせ, だいがく, きょうしつ, みち, もり, ほんや, くすりや, としょかん, かいしゃ, へや, げんかん, おてあらい, ところ, くに, がいこく, とうきょう, ちゅうごく, かんこく, イギリス, スイス, ドイツ, コンビニ, パンや, バー, プール, パーキング, ちゅうしゃじょう, カーサービス, えいがかん, おてら, じんじゃ, いけ, たんぼ, すいでん, とち
- **Cosas**: え, かさ, つくえ, ざっし, ちず, きっぷ, ひこうき, ふね, たいこ, がっき (instrumento), おかね, こおり, おはし, はし (puente), ぼうし, えんぴつ, かばん, くるま, ほん, しゃしん, てちょう, くつ, れいぞうこ, おゆ, かびん, まんねんひつ, しょくぶつ, くすり, まど, かぎ, ふとん, とけい, いす, きもの, ゆかた, ふく, ずぼん, でんしゃ, ちかてつ, コンピュータ, ベッド, コート, セーター, タクシー, カード, ドア, ロボット, ネクタイ, ノート, ステッカー, カヌー, バス, バイク, じてんしゃ, タイヤ, ポスト, カメラ, じしょ, めいし, けしゴム, きって, うでどけい, テレビ, パソコン, ぼくとう / きがたな (espada de madera), Tシャツ
- **Tiempo**: あき, あさ, あした, あさって, いま, きょう, まいにち, ついたち, みっか, むいか, ここのか, がっき (semestre), やすみ, にちようび, げつようび, すいようび, はる, ようび, あさごはん, ひるごはん, ひる, よる, ごぜん, ごご, けさ, ゆうべ, きのう, 〜じ, 〜じかん, はん, まえ, せんげつ, こんげつ, らいげつ, 〜かげつ, 〜ねん, 〜にち, きゅうじつ, たんじょうび, かようび, もくようび, きんようび, どようび, こんしゅう, らいしゅう, せんしゅう, ことし, らいねん, きょねん, しんねん, むかし, きせつ, おととい, いちがつ, しがつ, 〜ふん (minutos)
- **Naturaleza**: き, ひ (fuego), かぜ, ほし, はな (flor), ゆき, つき, すすき, にし, きた, じしん, あめ, うみ, やま, かざん, かわ, つち, きん (oro), ひだり, みぎ, そら, くさ, かふん, おおあめ, にんぎょ
- **Navidad y Año Nuevo (21/12)**: サンタクロース, ゆきだるま, そり, くつした, えんとつ, トナカイ, プレゼント, すず, ろうそく, サンタぼうし, マフラー, てぶくろ, ローストチキン, こいびと, おうじ, おうさま, おや, おやこどん, こいぬ, ちょうなん, だんじょ, おとこのひと, おんなのひと, だんせい, じょせい, えん (yen, círculo), はんえん
- **Otros**: あい, おう, かず, そうじ, せかい, せいこう, くうき, せいかい, におい, うた, なか, うえ, した (abajo), いみ, ゆうき, るす, れい, からて, ひみつ, ももたろう, おかね, さんぽ, サイズ, えと, あそび, きんぎょすくい, れんしゅう, ゆうじん, しんゆう, かいがい, ベルギー, もの, しごと, えいご, うち, ページ, テスト, キロ, リットル, おやつ, おんなのこ, びじゅつ, アート, キス, クイズ, サイト, スキー, ネット, ピース, ゲーム, コンピューター, ダンス, げんご, すうがく, え (dibujo), ギター, べんきょう, かしゅ, かれ, けしょうしつ, おてあらい, トイレ, テレビとう, ゆきまつり, まつり, ふゆ, たんご, てんき, ボランティア, かつどう, ちゃいろ, いりぐち, でぐち, じんこう, くちばっかり, へいわ, ブルー, ボイス, ペット, セーフティ, パチンコ, ネオン, コピー, サービス, マナーモード, パーティー, ミュージカル, モンスター, スポーツ, まんが, どくしょ, テニス

### Contadores y números
ひとつ, ふたつ, みっつ, むっつ, いっこ, いっかい, いっぴき, いっぷん, いっぽん, ひとつ〜とお (ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお), ひとり, ふたり, 〜にん, いくつ, なん人, 〜まい, 〜さつ, 〜こ, 〜ほん, 〜ひき, 〜わ, 〜はい, 〜とう, 〜だい, 〜きゃく, 〜けん, 〜ちゃく, 〜そく, 〜かい, 〜ど, 〜さい, はたち, 〜ばん (いちばん), なな, きゅう

### Demostrativos e interrogativos
これ, それ, あれ, どれ, この, その, あの, どの, ここ, そこ, あそこ, どこ, なに / なん, だれ, どなた

### Expresiones
はじめまして, よろしくおねがいします, こんにちは, こんばんは, おはよう(ございます), ようこそ, またね, またらいしゅう, じゃまた, おげんきですか, げんきです, しつれいします, おさきにしつれいします, おつかれさまでした, おやすみなさい, ありがとう(ございます), どうも, すみません, どうぞ, はい, いいえ, ええ, そうです, そうですか, ちがいます, えーと, あのう, どうでしたか, ドキドキ, わかりません, あまり, 〜てください, 〜ませんか, しんねんおめでとう, おめでとう, なにどしですか, くうきをよむ, あたまがいい, わたしも, どんな, たくさん, よく (a menudo), かんぱい, かんぺき, これみて, なんさいですか, おいくつですか, ひみつです, いくらですか, あけましておめでとう

### Otras palabras
ずっと (todo el tiempo), ときどき (de vez en cuando), いっぱい (repleto)

### Partículas
は (sujeto/tema), が (sujeto, en preguntas y con ある/いる), の (posesivo), か (pregunta), も (también), を (complemento directo; "por" con desplazamiento), に (en, lugar), に (a las, momento), から (desde), まで (hasta), ごろ (sobre, hora), ぐらい (aproximadamente, cantidad), で (lugar donde se hace una acción), へ (dirección, "a"), くて / で (unir adjetivos), くも (unión negativa), のように (como), として (como), が (pero, dentro de frase), から (porque), それから, でも, だから (conectores), と (con, detrás de persona), ね (¿verdad?), よ (énfasis), と (y, lista cerrada), や … など (lista abierta, etc.), そして (y además)

### Verbos
である / です (ser), ちぢむ (encogerse), つづく (continuar), かります (tomar prestado), かえる (volver), ある / あります (haber, tener: cosas), いる / います (haber, estar, tener: personas y animales), のみます (beber), あるきます (caminar), わたる (cruzar), いく (ir), たつ (levantarse), かえす (devolver), てつだう (ayudar), たべる (comer), はなす (hablar), かう (comprar), まつ (esperar), およぐ (nadar), よむ (leer), みる (ver), ねる (dormir), する (hacer), くる (venir), きる (cortar, G1 / vestir, G2), いる (necesitar, G1), はしる (correr), おきる (levantarse), べんきょうする (estudiar), はたらく (trabajar), ゲームする (jugar a videojuegos), やすむ (descansar), つける (encender), およぐ (nadar), のぼる (escalar, subir), さんぽする (pasear), そつぎょうする (graduarse), たてる (edificar), 〜たい (querer hacer), あらう (lavar), あげる (levantar), たりる (bastar), たす (sumar), なる (convertirse), うまれる (nacer), ふる (caer lluvia o nieve), とぶ (volar), あく (quedar libre), れんしゅうする (practicar), あう (encontrarse), すむ (vivir en)
` }
];

// Adjetivos vistos en clase: [japonés, significado]. La primera vez, "Elegir adjetivos" (Configuración)
// deja marcados solo estos; el botón "Solo los de clase" vuelve a dejarlo así.
// Si alguno no está en las tarjetas (ejemplos.js) ni en adjetivos.js, se añade igualmente a la lista.
const ADJETIVOS_CLASE = {
  i: [["あおい", "azul"], ["あかい", "rojo"], ["くろい", "negro"], ["おおきい", "grande"], ["ちいさい", "pequeño"], ["あたらしい", "nuevo"], ["いそがしい", "ocupado"], ["おかしい", "extraño"], ["かしこい", "inteligente"], ["いい", "bueno"], ["たのしい", "divertido"], ["おもしろい", "interesante"], ["いたい", "doloroso"], ["くるしい", "angustioso"], ["かわいい", "mono"], ["おいしい", "delicioso"], ["あまい", "dulce"], ["からい", "picante"], ["さむい", "frío"], ["おおい", "abundante"], ["あたたかい", "calentito"], ["あつい", "caliente"], ["たかい", "caro, alto"], ["ふるい", "viejo"], ["ながい", "largo"], ["やすい", "barato"], ["あかるい", "luminoso"], ["ひろい", "amplio"], ["つまらない", "aburrido"], ["しろい", "blanco"], ["すずしい", "fresco"], ["うるさい", "ruidoso"], ["まるい", "redondo"], ["ほしい", "desear"]],
  na: [["げんき", "con energía"], ["きれい", "bonito"], ["しんせつ", "amable"], ["すてき", "precioso"], ["あんぜん", "seguro"], ["すき", "gustar"], ["ゆうめい", "famoso"], ["にぎやか", "animado"], ["まじめ", "serio"], ["しずか", "silencioso"], ["きらい", "detestar"], ["じょうず", "hábil"], ["へた", "torpe"], ["てんけいてき", "típico"]]
};
