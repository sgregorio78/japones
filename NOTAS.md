# Notas del proyecto: App de japonés

(Estado a 1-1-2027)

## Instrucciones para Claude (pegar en las instrucciones del proyecto)

- Hablo español, vivo en Zaragoza y estoy aprendiendo japonés.
- No tengo experiencia en programación ni presupuesto: todo debe ser gratuito.
- La app es HTML/CSS/JS puro, la edito en VS Code y la publico en GitHub Pages.
- El código lleva comentarios en español para que pueda aprender de él.
- La app es responsive (móvil primero, menú arriba; en tablet/escritorio, barra lateral).
- Login y progreso con Firebase (plan gratuito). Funciona sin conexión (service worker).
- No reproducir letras de canciones ni otros textos con copyright.
- Responder siempre en español, de forma breve. Cambios pequeños y concretos; no reescribir archivos enteros si no hace falta.

## Archivos

Carpetas: `js/` (lógica), `datos/` (contenido que se va ampliando), `datos/trazos/` (generados, no se editan a mano), `css/`, `lib/` (código de terceros), `iconos/` y `herramientas/`. `index.html` y `sw.js` tienen que estar en la raíz. En el resto de estas notas los archivos se citan sin la carpeta.

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura y menú; carga los scripts en este orden: firebase, firebase-config, ejemplos, generador, adjetivos, palabras, kanjis, iconos, kanji-canvas, escritura, ficha-kanji, frases, diccionario, ficha-palabra, palabras-kanji, kanji-extendido, practica, teoria, resumenes (datos y js), juegos (datos y js), calendario, app |
| `js/app.js` | Toda la lógica y los ejercicios (secciones numeradas, se dibuja con `innerHTML`) |
| `css/style.css` | Estilos |
| `sw.js` | Modo sin conexión (caché `japones-v34`; si añades archivos, súmalos a `ARCHIVOS` y sube la versión) |
| `js/firebase-config.js` | Claves públicas de Firebase (reglas: cada usuario solo ve su documento) |
| `datos/ejemplos.js` | Vocabulario y frases de Test, Tarjetas, Unir, Huecos y Ordenar (~276 KB) |
| `js/generador.js` | Generador de frases para Ordenar aleatorio |
| `js/adjetivos.js` | Generador de frases de "Frases con adjetivos" |
| `datos/palabras.js` | Nombres (`NOMBRES_CLASE`, 451, por grupos) y verbos (`VERBOS_CLASE`, 49, con raíz y grupo) vistos en clase, `FORMAS_MASU`, y los generadores `generarNombres` y `generarVerbos` (con las frases de clase) |
| `datos/kanjis.js` | `KANJIS` (124, con on, kun y significado) y `FRASES_KANJI` (288 frases) |
| `datos/palabras-kanji.js` | Datos del test "Kanji extendido": `PALABRAS_EXTRA_KANJI` (palabras con kanji que no están en otras listas), `OTRAS_LECTURAS`, `NO_PREGUNTAR` y `SIN_DIBUJO` |
| `js/kanji-extendido.js` | Prepara las preguntas del test "Kanji extendido" (`KanjiExtendido.preguntas`, `.cuantas`, `.palabras`) |
| `datos/iconos.js` + carpeta `iconos/` | Dibujos del vocabulario (OpenMoji, CC BY-SA 4.0, crédito en Configuración). Clave: japonés y español separados por una barra vertical, como en las tarjetas → nombre del SVG. Salen en el reverso de las Tarjetas y en el Test al contestar. 347 de 870 palabras tienen dibujo; la lista de las que no, en `iconos-vocabulario/sin_icono.md` |
| `datos/teoria.js` | Apuntes de clase para la sección Teoría (`TEORIA`, `CATEGORIAS_TEORIA`) y adjetivos vistos en clase (`ADJETIVOS_CLASE`). Se genera a partir de `apuntes/apuntes-clase.md` |
| `apuntes/apuntes-clase.md` | Transcripción completa del cuaderno (9/9 al 21/12), con las palabras de clase por tipo al final. No se sube a la web |
| `curso/` | Materiales del Moodle del curso, por sección; índice en `curso/INDICE.md` y texto de los PDF en `curso/textos/`. Solo para estudio: no se sube a la web. Los apuntes de clase mandan |
| `datos/frases.js` | Frases de "Traducir frases": `FRASES_DE_CLASE` (207) y `FRASES_DE_KANJI` (327, del documento de kanji del curso), separadas en palabras y con sus traducciones |
| `datos/diccionario.js` | `DICCIONARIO`: las palabras de esas frases por tipo (nombre, verbo, partícula...), con kanji, significado y notas |
| `js/ficha-palabra.js` | Separa las frases en palabras, reconoce las formas conjugadas y abre la ficha de cada palabra (`Palabras.separar`, `.html`, `.enlazar`, `.abrir`, `.coincide`) |
| `datos/resumenes.js` | Datos de Teoría → Resúmenes: `CONTADORES` (con sus 10 lecturas), `NUMEROS` y `numeroEnKana(n)` / `numeroEnKanji(n)`, que escriben cualquier cifra |
| `js/resumenes.js` | Dibuja las fichas de Resúmenes (`Resumenes.ver`, `Resumenes.abrir(seccion, clave)`) |
| `datos/juegos.js` | Listas del menú Juegos: `COSAS_CONTAR`, `PRODUCTOS_KONBINI`, `ANIMALES_ETO`... |
| `js/juegos.js` | Los ocho ejercicios del menú Juegos (`Juegos.cifras`, `.lecturas`, `.contar`, `.reloj`, `.cestas`, `.konbini`, `.detective`, `.carrera`) |
| `js/practica.js` | Práctica evaluable A1.1, partes p1 a p8 (y p4b) |
| `js/calendario.js` | Calendario: clases, práctica de cada día y entradas propias |
| `js/escritura.js` | Componente de escritura a mano reutilizable (`Escritura.crear(contenedor, { conjunto })`) |
| `lib/kanji-canvas.js` | Librería KanjiCanvas (MIT, sin cambios) que reconoce lo dibujado |
| `datos/trazos/trazos-kana.js` | Patrones de hiragana y katakana (generados del repositorio de KanjiCanvas, con ー añadida) |
| `datos/trazos/trazos-kanji.js` | Patrones de los 2.136 kanji jōyō (~1,5 MB; se carga solo cuando hace falta) |
| `js/ficha-kanji.js` | Ficha de kanji (ventana con significado, lecturas, palabras, frases y orden de los trazos). `FichaKanji.abrir(k)`, `FichaKanji.enlazar(elemento)`, `FichaKanji.animar(contenedor, k)` |
| `datos/trazos/orden-trazos.js` | Orden de los trazos de 156 kanji (los 124 de `kanjis.js` y los que salen en `teoria.js`), de KanjiVG (CC BY-SA 3.0, ~100 KB; se carga solo cuando hace falta). Se genera con `herramientas/generar-orden-trazos.js` (Node.js) |
| `lib/LICENCIA-kanjicanvas.txt` | Licencia de KanjiCanvas (hay que mantenerla junto con el enlace al repositorio) |

## Ejercicios del menú

Test, Tarjetas, Unir, Huecos, Ordenar, Ordenar aleatorio, Kanji en frases, Escribir kanji, Adjetivos ▸ (Frases con adjetivos, Repaso de adjetivos, Uno de cuatro), Nombres ▸ (Frases con nombres, Repaso de nombres, Uno de cuatro), Verbos ▸ (Frases con verbos, Repaso de verbos, Uno de cuatro, Forma -masu), Juegos ▸ (Cifras en hiragana, Un número, muchas lecturas, ¿Con qué lo cuento?, El reloj, Las cestas, El konbini, Detective, La carrera del えと), Traducir frases, Práctica, Calendario, Teoría, Enlaces de interés, Configuración.
Dictado, Dibujos y Canciones se eliminaron (hay que borrar `dibujos.js` y `canciones.js` del repositorio de GitHub si siguen ahí).

- Menú plegable: el título (日本語ノート, arriba a la izquierda) es un botón que oculta o muestra el menú (`mostrarMenu(true|false)` en la sección 13 de `app.js`; clase `menu-cerrado` en el `<body>`). En el móvil empieza oculto y se recoge solo al elegir una sección; en pantallas anchas empieza a la vista. Con el menú oculto, junto al título se ve la sección actual (`#seccion-actual`, lo pone `marcarMenu`). En el móvil, el aviso "Sin conexión / Sin usuario" va abajo a la derecha para no tapar el título.
- Grupos del menú: en `index.html`, un botón con `data-grupo="x"` seguido de `<div class="submenu" id="sub-x">` con los botones de sus secciones. `app.js` (`marcarMenu`) abre el grupo de la sección activa.

## Adjetivos

- La lista de adjetivos sale de las tarjetas de `ejemplos.js` con tema "Adjetivos い: ..." o "Adjetivos な" (`listaAdjetivos()` en la sección 9b). Para añadir uno, basta con añadir su tarjeta.
- Frases con adjetivos (sección 9): el ejercicio de siempre (antes se llamaba "Adjetivos").
- Repaso de adjetivos (9b): sale el adjetivo en japonés o en español y se pregunta el significado (4 opciones). Todos, al azar, sin repetir; botón Finalizar. Usa el repaso general `verRepaso(palabras, nombre, repetir)`, el mismo que el de nombres y verbos. (La pregunta "¿い o な?" se quitó el 20/12.)
- Uno de cuatro (9c): la palabra en el centro y 4 traducciones alrededor; se contesta deslizando desde la palabra (también tocando o con las flechas). Tiempo por palabra en Configuración (`config.unoDeCuatro.segundos`, 5 por defecto); si se acaba, es fallo. Todas al azar sin repetir hasta el final o "Finalizar". Es reutilizable: `verUnoDeCuatro(items, categoria, titulo)` con items `{ jp, es }`.
- Elegir adjetivos: Configuración → Adjetivos → "Elegir adjetivos" abre una lista con casillas. Se guardan los desmarcados en `config.adjetivos.excluidos` (claves "japonés|español"); `adjetivosActivos()` da solo los marcados. Lo usan los tres ejercicios: Repaso y Uno de cuatro necesitan al menos 4; Frases con adjetivos pasa los marcados a `generarAdjetivos(cantidad, tipo, permitidos)`. La lista incluye también los adjetivos de `adjetivos.js` que no tienen tarjeta en los temas de adjetivos (colores, まじめ, あんぜん).
- Las opciones erróneas nunca comparten palabra japonesa ni una palabra del significado con la correcta (para que no haya dos respuestas válidas).

## Colores

- Sergio es daltónico: el rosa se le confunde con el azul y el negro. **No usar rosa para destacar nada**; se usa naranja.
- Los colores están al principio de `css/style.css`: `--acento` (bordes y líneas), `--acento-texto` (letras) y `--acento-claro` (fondos).

## Teoría (sección 11 de app.js)

- Muestra los bloques de `TEORIA` en orden de clase, agrupados por fecha. Cada bloque es un `<details>` (se abre al tocar el título).
- Filtros: categoría (Hiragana, Katakana, Kanji, Gramática, Vocabulario, Expresiones, Curiosidades, Ejercicios), clase y búsqueda de texto. La categoría y la clase se guardan en `config.teoria`.
- Si hay 8 bloques o menos con los filtros, se abren todos; si no, solo se ven los títulos.
- El texto está en Markdown sencillo y lo convierte `markdownAHtml` (listas con niveles, tablas, negrita y cursiva).

## Categorías en hiragana

- Las categorías vistas en clase se ven también en hiragana, entre paréntesis y detrás del español: "Lugares (ところ) y edificios". Las pone `conHiragana(texto)` (sección 2 de `js/app.js`) con la lista `CATEGORIAS_HIRAGANA` (final de `datos/palabras.js`).
- **Al añadir apuntes nuevos** hay que mirar si sale el nombre de alguna categoría (colores, cuerpo, naturaleza, tiempo, transporte, verbos, nombres... todavía no han salido) y añadirlo a esa lista.
- Solo se usa al enseñar el texto. Los temas de `ejemplos.js` no se tocan: su nombre es la clave del progreso guardado.
- En un menú o una pregunta nuevos que nombren una categoría hay que usar `conHiragana`. Si se pregunta por la propia palabra, no (daría la respuesta).

## Resúmenes (pestaña de Teoría; resumenes.js)

- Teoría tiene dos pestañas: "Apuntes de clase" y "Resúmenes" (`config.teoria.vista`). La última sección abierta se guarda en `config.teoria.resumen`.
- Números: una ficha por número (0 a 10, 100, 1000, 10.000 y 億) con su lectura en cada contador, en cifras más grandes y en otras palabras. La parte de los contadores sale sola de `CONTADORES`.
- Contadores: una ficha por contador con las lecturas del 1 al 10, las especiales de más de 10, la pregunta, una nota y ejemplos.
- En naranja salen las lecturas que no son "número normal + contador" (lo calcula la app).
- **Al añadir apuntes nuevos** hay que mirar si traen contadores, lecturas o palabras con números y añadirlos a `datos/resumenes.js`.
- Para una sección nueva: un bloque en `RESUMENES` (`js/resumenes.js`) y sus datos en `datos/resumenes.js`.
- El anexo de contadores del curso trae 8 que no se han visto en clase y no están puestos: くみ, ふさ, たま, つぶ, き, てき, ぜん, ちょう.

## Adjetivos de clase

- `ADJETIVOS_CLASE` (teoria.js) tiene los 34 adjetivos en い y los 13 en な vistos en clase.
- La primera vez que se abre un ejercicio de adjetivos (o "Elegir adjetivos"), se dejan marcados solo esos (`config.adjetivos.claseAplicada`). El botón "Solo los de clase" de "Elegir adjetivos" vuelve a hacerlo.
- Los de clase que no tienen tarjeta ni están en adjetivos.js se añaden a la lista (salen en Repaso y Uno de cuatro, no en Frases con adjetivos, que solo usa los de adjetivos.js).
- あつい: en clase solo cuenta "caliente" (`PISTA_CLASE`), no "grueso".
- "Todos los adjetivos" (marcados) en Test (grupo, 2 preguntas por adjetivo: significado y cómo se dice), Tarjetas (tema) y Unir (`prepararUnirAdjetivos()` crea o rehace la lista cada vez).
- Teoría tiene además temas transversales (`TEMAS_TEORIA` en teoria.js, chip "★ Adjetivos"): los bloques con `temas: ["adjetivos"]` salen en ese filtro aunque su categoría sea otra.
- Frases con adjetivos (adjetivos.js) usa solo sustantivos y adjetivos de clase. Cada uno tiene clases (`k`: c=cosa, l=lugar, p=persona/animal, f=comida, e=obra/evento) para que la frase tenga sentido, y `CONTRARIOS` evita unir "grande y pequeño".
- `FRASES_CLASE` (adjetivos.js): las 59 frases con adjetivos que salieron en clase. Tipo "Frases de clase (todas)" las da todas; "Todo mezclado" mete alguna.

## Nombres y verbos (sección 9d de app.js)

- Funcionan como los adjetivos: `PALABRAS.nombres` / `PALABRAS.verbos` dan la lista (`{ jp, es, grupo, clave, kanji, info }`) y `palabrasActivas(tipo)` solo las marcadas. Se eligen en Configuración → "Nombres y verbos" (`verElegirPalabras`); se guardan las desmarcadas en `config.nombres.excluidos` / `config.verbos.excluidos`. Todas son de clase y al principio están todas marcadas.
- Frases con nombres / con verbos: `abrirFrases(tipo)` usa `generarNombres` / `generarVerbos` (palabras.js) y se ven con `verHuecos` (`CABECERAS_HUECOS` pone el desplegable de tipo y el recordatorio). Tipos: nombres (mezcla, basicas, existencia, clase) y verbos (mezcla, accion, hora, existencia, clase). Las frases de clase: 47 de nombres y 48 de verbos. Número de frases: el mismo ajuste que Frases con adjetivos.
- Repaso y Uno de cuatro: los mismos juegos que los de adjetivos (`verRepaso`, `verUnoDeCuatro`).
- Forma -masu (`verFormaMasu`): sale un verbo en diccionario y una de las 4 formas (presente/pasado, afirmativo/negativo); se escribe con el teclado japonés, en hiragana o con kanji (`KANJI_VERBOS` en `datos/palabras.js`: 食べます vale igual que たべます; si añades un verbo, añade ahí su raíz con kanji). Al contestar enseña la regla del grupo y la tabla de las 4 formas. Las falladas se repiten con los ajustes del Test. Preguntas por ronda: `config.verbos.masuCantidad`.
- Test y Tarjetas: grupos "Todos los adjetivos", "Todos los nombres" y "Todos los verbos" (`GRUPOS_PALABRAS`). Unir: "Todos los adjetivos" y "Todos los verbos" (`prepararUnirPalabras`; los nombres no, son demasiados). En Unir, きる e いる llevan su forma ます para distinguirlos.
- Teoría: chips "★ Nombres" y "★ Verbos" (`TEMAS_TEORIA`, bloques con `temas: ["nombres"]` / `["verbos"]`).

## Mostrar respuestas (un solo ajuste)

- `config.test.ocultarRespuestas` vale para todos los ejercicios de elegir respuesta: Test, Kanji en frases, los Repasos (adjetivos, nombres, verbos) y las partes de opción de la Práctica. Se usa con `opcionesHtml(opciones)` + `conectarVerOpciones()` (sección 2). `opcionesHtml` añade siempre al final un botón "No lo sé" (`NO_LO_SE`), que cuenta como fallo en todos esos ejercicios. Uno de cuatro no lo usa: es un juego contra reloj y las opciones tienen que verse.

## Histórico de partidas

- Campo `historial` del documento `usuarios/{uid}` (lista; se añade con `arrayUnion`, no hace falta cambiar las reglas de Firestore). Solo con sesión iniciada y conexión.
- Cada partida: `{ fecha (ISO), juego: "unoDeCuatro", categoria: "adjetivos", palabras, aciertos, fallos (incluye los de tiempo), fallosTiempo, segundos (tiempo total), segundosPorPalabra }`.
- La pantalla de inicio y la de resultado de Uno de cuatro muestran las 10 últimas partidas (`tablaHistorial(juego, categoria)`).

## Calendario (calendario.js)

- Un mes a la vista; al tocar un día sale debajo su resumen. 📖 clase, ✏️ practicado, 🎌 no hay clase, 📌 otra nota.
- Clases: los días que tienen apuntes en `TEORIA` (salen solos al añadir apuntes). "Ver los apuntes de esta clase" abre Teoría filtrada por esa fecha.
- Práctica: campo `actividad` del documento `usuarios/{uid}`: `{ "2026-12-25": { test: { n, ok }, ... } }`. Se suma al contestar con `registrarActividad(seccion, acierto)`. Unir guarda además la suma de parejas del día (`aciertos`, `fallos`); las que quedan al pulsar "Ya no me sé más" son fallos. Cuenta cada respuesta, también las repetidas por fallo; en Tarjetas, las vistas; en Teoría, solo que se ha abierto. Abrir la app sin hacer nada no cuenta. Los días anteriores al calendario solo tienen las partidas de Uno de cuatro (salen de `historial`).
- Un ejercicio nuevo tiene que llamar a `registrarActividad` y estar en `NOMBRES_ACTIVIDAD`.
- Entradas propias: campo `calendario`: `{ id: { desde, hasta, tipo, texto } }` (pueden durar varios días). Tipos en `TIPOS_ENTRADA`.
- Sin sesión o sin conexión solo se ven las clases y no se anota la práctica (como el resto del progreso).

## Configuración

Se guarda en localStorage (`japones-config`). Hay un bloque por ejercicio. El ajuste de kanji es `hasta` (por defecto 40): hasta qué número de la lista se pregunta. Lo usan el Test de kanji, las Tarjetas de kanji, Kanji en frases y Escribir kanji.

## Kanji

- `KANJIS`: orden de la tabla del PDF, sin el 高 duplicado y con 売 añadido tras 買. Son 124; el 口 es el nº 40.
- `FRASES_KANJI`: cada frase es `{k, f, l, a?, w?, es}`.
  - `f`: la frase. El kanji preguntado va entre `[ ]`. Los demás kanji llevan furigana con `漢字{かんじ}`.
  - `l`: lectura del kanji preguntado en esa frase.
  - `a`: otras lecturas también válidas (no se usan como opciones erróneas).
  - `w`: 3 distractores si se pregunta por una palabra entera (今日, 上手, 一人...).
  - `es`: traducción al español; sale debajo de la frase en la ficha de kanji y, al contestar, en Kanji en frases.
- En Kanji en frases solo cuenta que el kanji preguntado sea ≤ `hasta`. Las frases pueden llevar otros kanji (también posteriores o fuera de la lista) y siempre salen con furigana.
- Las lecturas del furigana están revisadas a mano; si ves una errónea, se corrige en `kanjis.js`.
- Test y Tarjetas tienen un grupo "Kanji (hasta el N)" separado de "Todas".
- Lecturas en el Test (`preguntaOnKun`): entre las opciones salen todas las lecturas del kanji (on y kun) y al menos 2 de otros kanji, todas en katakana si se pregunta por las on y en hiragana si se pregunta por las kun, sin "・", para no dar pistas. Solo se usan las lecturas de los apuntes (`KANJIS`); no añadir otras. Si hay varias lecturas del tipo preguntado, la pregunta dice cuántas, se marcan y se pulsa "Contestar" (campo `correctas`, una lista, en vez de `correcta`). Solo cuenta como acierto si están todas. Al contestar cualquier pregunta de kanji sale el botón "📖 Ficha del kanji".
- Kanji extendido (grupo del Test, `js/kanji-extendido.js`): las preguntas de "Kanji" más 3 por cada palabra que tenga todos sus kanji entre los configurados (si lleva alguno sin ver, no sale): qué significa, cómo se dice (opciones con kanji) y cómo se lee (opciones sin kanji). Las palabras salen solas de `diccionario.js`, de las tarjetas con `kanji` y de `PALABRAS_EXTRA_KANJI`. Quedan fuera las de un solo kanji (ya se preguntan como kanji) y las cifras largas. Al añadir una palabra con otra lectura válida, hay que ponerla en `OTRAS_LECTURAS` para que no salga como errónea.

## Ficha de kanji (ficha-kanji.js)

- Se abre con `FichaKanji.abrir("日")`, en una ventana (`<dialog>`) que se cierra con ✕, Esc o tocando fuera.
- Enseña: el kanji, significado y número en la lista, on y kun, botón "Orden de los trazos", palabras de las tarjetas (`ejemplos.js`, campo `kanji`) con 🔊, y frases de `FRASES_KANJI` con furigana, el kanji de la ficha resaltado (solo ese, aunque la frase pregunte por otro) y su traducción (oculta al abrir; se ve con el botón "Mostrar traducciones"). Los kanji de los ejemplos también abren su ficha. Si el kanji no está en `KANJIS`, sale sin lecturas.
- En las Tarjetas, las de kanji (grupo "Kanji" y las marcadas que sean kanji) tienen un botón "📖 Ficha". Las demás tarjetas también, si su palabra está en `diccionario.js` (`Palabras.deTarjeta`): abre la ficha de palabra. Las que se escriben igual que otra del diccionario (はな «nariz») están en `OTRA_PALABRA` y no llevan botón.
- `FichaKanji.enlazar(elemento)` subraya con puntos los kanji de un trozo de página y hace que abran su ficha. Se usa en Teoría (texto de los bloques), en Kanji en frases (tras contestar) y en Escribir kanji (tras acertar).
- Orden de los trazos (`FichaKanji.animar`): el kanji en gris y encima cada trazo se pinta en orden, con su número; el último, en naranja. Botones "Ver otra vez" y "Trazo a trazo". Fuera de la ficha, el orden de los trazos se abre en una ventana propia con solo la animación (`FichaKanji.trazos(k)`). En Escribir kanji sale el botón "Orden de los trazos" tras comprobar; si se mira antes de acertar, ya no cuenta como acierto a la primera.
- Si un kanji nuevo no tiene orden de trazos, hay que volver a generar `orden-trazos.js` (`node herramientas/generar-orden-trazos.js` en la carpeta de la app, o pedírselo a Claude).
- Crédito de KanjiVG en la propia ficha (licencia CC BY-SA 3.0: hay que mantenerlo).

## Práctica evaluable (practica.js)

p1 romaji→hiragana · p2 hiragana→romaji · p3 romaji→katakana · p4 kana→kanji y significado · p4b kana→kanji (escribir) · p5 español→japonés (ordenar) · p6 japonés→español (opción múltiple) · p7 ordena y traduce · p8 forma MASU.
La redacción (じこしょうかい) se dejó fuera. Los resultados de la práctica no se guardan en Firebase.

## Escribir en japonés: el romaji no vale (sección 10 de app.js)

- En todos los ejercicios de escribir en japonés (Práctica p1, p3 y p4b, Forma -masu, Traducir frases al japonés y los Juegos) hace falta el teclado japonés o escribir a mano. La única excepción es la parte 2 de la Práctica (hiragana → romaji).
- Si la respuesta lleva letras latinas sale un aviso, sin corregir ni contar como fallo. Lo hace `vigilarJapones(casillas, caja, admite, permitidas)`, que devuelve una función para llamar al pulsar "Comprobar". `admite`: "japones", "hiragana", "katakana" o "lectura" (kana; en los Juegos, porque escribir 三本 no dice cómo se lee).
- Para que Intro conteste sin estorbar al teclado japonés: `if (esIntro(e))`.
- `AYUDA_TECLADO`: cómo activar el teclado japonés en Android, iPhone y Windows. Sale en el aviso y en Configuración.

## Escritura a mano

- En p1, p3 y p4b se contesta a mano por defecto: se dibuja un carácter, se toca la sugerencia correcta y se añade a la respuesta. El botón "Usar el teclado" / "Escribir a mano" cambia el modo y se recuerda (`config.practica.entrada`).
- 小 cambia el último carácter entre grande y pequeño (や ⇄ ゃ, つ ⇄ っ), porque el reconocimiento no distingue el tamaño.
- Si al comprobar queda un carácter dibujado sin tocar, se añade la primera sugerencia.
- Escribir kanji (sección 8b de `js/app.js`): sale solo el significado de un kanji (sin lecturas) y hay que escribirlo a mano. Después hay que escribir sus lecturas con el teclado japonés: un hueco por cada lectura on y otro por cada kun (el orden da igual; on en katakana o hiragana; kun entera, みる, o solo la raíz, み; no vale romaji). "Ver las lecturas" las enseña. Pregunta todos los kanji hasta `hasta`, en orden aleatorio y sin repetir; no deja pasar hasta escribir bien el kanji ("Ver el kanji" da una pista) y las lecturas. Puntúa, por separado, kanji y lecturas acertados al primer intento.
- Para usarlo en un ejercicio nuevo: `const pizarra = Escritura.crear(elemento, { conjunto: "hiragana" | "katakana" | "kanji" })` y luego `pizarra.valor()` (también `bloquear()`, `marcar("ok"|"mal")` y `reiniciar()`).

## Voz (sección 10 de app.js)

- Voz (`hablar(texto, lento)`): elige la mejor voz japonesa del dispositivo (`puntosVoz`: primero las "Natural" de Edge, luego "Google 日本語", luego Kyoko/O-ren de Apple; las antiguas de Windows, al final). Si una voz en línea falla (sin internet), repite con una del dispositivo. Si no hay ninguna voz japonesa, avisa una vez.
- Configuración → "Voz japonesa": elegir voz (`config.voz.nombre`, "" = automática), velocidad (`config.voz.velocidad`), botón "Probar la voz" y ayuda para instalar voces gratis.

## Reglas para todos los ejercicios (también los nuevos)

- Huecos: siempre con `verHuecos`. "Comprobar" no se activa hasta rellenar todos los huecos; "No lo sé" cuenta como fallo. Al corregir se enseña la solución y ya no se mueven palabras ("Reintentar" empieza de nuevo).
- Frases: al mostrar la solución se llama a `ponerSolucion(caja, frase, traduccion)`, que pone un recuadro por palabra (cada uno abre su ficha), 🔊 y 🐢. Lo usan Huecos, Ordenar, Kanji en frases, Práctica (5, 6 y 7) y las frases del Test.
- `Palabras.separarLibre` corta en palabras las frases que no están en `frases.js`, con el diccionario, las listas de la app y las tarjetas. Si una frase lleva kanji, hay que darle la lectura (campo `jp` en `practica.js`).

## Traducir frases (sección 10c de app.js)

- Sale una frase en japonés o en español y se escribe la traducción. Al comprobar se ve la solución y si coincide exactamente, pero el acierto lo decide el usuario ("He acertado" / "He fallado").
- Desplegables: dirección (mezcladas, a español, a japonés) y frases (todas, de clase, de kanji, de kanji hasta el N). Se guardan en `config.traducir`, con las frases por ronda, el furigana de la pregunta y la repetición de las falladas.
- Comparación en español (`coincideEs`): no cuentan mayúsculas, tildes ni signos; vale cualquiera de las traducciones de la frase. En japonés (`Palabras.coincide`): cada palabra vale en kana o con sus kanji (el romaji no vale).
- Fichas: un kanji solo que esté en `KANJIS` abre la ficha de kanji; el resto, la de palabra (tipo, significado, forma en la frase, tabla de formas, otras frases y botón a la ficha de sus kanji).
- Para añadir una frase: una línea en `frases.js` (el formato está explicado arriba del archivo). Si una palabra no está en `diccionario.js`, sale sin poder tocarla.
- Del documento de kanji no están las palabras sueltas (富士山, 男女...), y se corrigieron algunas erratas; las que cambian el sentido llevan nota.

## Juegos (juegos.js)

- Casi todos usan `ronda({ sec, titulo, abrir, crear, dibujar, cabecera })`, que cuenta las preguntas, repite las falladas (con los ajustes del Test), enseña el resultado y anota la práctica en el calendario. `dibujar(zona, p, responder)` pinta la pregunta y llama a `responder(acierto, explicación)`.
- Piezas reutilizables: `pedirKana` (contestar en hiragana con el teclado japonés o a mano), `pedirOpcion` (elegir respuesta, con "Mostrar respuestas" y "No lo sé") y `selector` (desplegable que se guarda en `config.juegos`).
- Las lecturas salen de `datos/resumenes.js`: un contador nuevo entra solo en "Un número, muchas lecturas" (con todos los contadores) y en la carrera. Para que salga en "¿Con qué lo cuento?" hay que añadirle cosas en `COSAS_CONTAR`.
- El reloj: acepta varias formas (はん o さんじゅっぷん; ごじゅうごふん o ごふんまえ). En el nivel まえ solo vale まえ. Momento del día (`MOMENTOS` en juegos.js): あさ (5-11 h), ひる (12-15 h), よる (19-23 h) y ごぜん / ごご; las horas dudosas no se preguntan. Al poner la hora hay que elegir también el momento.
- Las cestas: usa las palabras marcadas en Configuración. Las que podrían ir en dos cestas (たこ, animal y comida) están en `DUDOSAS_CESTAS`.
- El konbini: el importe se escribe con `pedirKana(caja, alContestar, final)`; "final" es lo que sale ya puesto detrás (えんです。).
- El konbini son 5 clientes y Detective, 3 casos. Las falladas no se repiten en estos dos. En la carrera, la velocidad de cada rival es al azar.
- Preguntas por ronda: Configuración → Juegos (`config.juegos.cantidad`).
- Ideas de juegos que quedaron sin hacer: documento "Ejercicios nuevos para la app de japonés".

## Enlaces de interés (sección 11b de app.js)

- Lista `ENLACES` (nombre, url, texto y aviso opcional). Para añadir un enlace, se copia un bloque.
- 19 enlaces: NHK, los 8 externos del Moodle del curso y 10 sacados de sus PDF (22/12). Cada uno lleva un `grupo`, que es el título bajo el que sale.
- Fuera a propósito: Teams (privado de la clase), un episodio completo de una serie, un vídeo privado y webs antiguas que ya no cargan.
- Sustituye a la sección Noticias (descarga con un marcador), que se quitó el 22/12 porque no funcionaba bien. Si sigue en GitHub, hay que borrar `noticias.js`.

## Cómo publicar un cambio

1. Sustituir los archivos modificados en la carpeta del proyecto (VS Code).
2. Commit y push a GitHub.
3. Recargar la página con Ctrl+F5 (para saltarse la caché del modo sin conexión).

## Pendiente / ideas

- Repensar el ejercicio "Hablar" (decir la frase por el micrófono): se quitó porque no funcionaba bien. El código está en el historial de Git, en el commit 870fcb3 (sección 10b de `app.js`). En el calendario se siguen viendo los días en que se hizo.
- Probar con Firebase real y en un móvil real (solo se probó en un entorno simulado y con capturas).
