# Notas del proyecto: App de japonés

(Estado a 20-12-2026, con Noticias)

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

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura y menú; carga los scripts en este orden: firebase, firebase-config, ejemplos, generador, adjetivos, palabras, kanjis, iconos, kanji-canvas, escritura, practica, teoria, noticias, app |
| `app.js` | Toda la lógica y los ejercicios (secciones numeradas, se dibuja con `innerHTML`) |
| `style.css` | Estilos |
| `sw.js` | Modo sin conexión (caché `japones-v14`; si añades archivos, súmalos a `ARCHIVOS` y sube la versión) |
| `firebase-config.js` | Claves públicas de Firebase (reglas: cada usuario solo ve su documento) |
| `ejemplos.js` | Vocabulario y frases de Test, Tarjetas, Unir, Huecos y Ordenar (~276 KB) |
| `generador.js` | Generador de frases para Ordenar aleatorio |
| `adjetivos.js` | Generador de frases de "Frases con adjetivos" |
| `palabras.js` | Nombres (`NOMBRES_CLASE`, 451, por grupos) y verbos (`VERBOS_CLASE`, 49, con raíz y grupo) vistos en clase, `FORMAS_MASU`, y los generadores `generarNombres` y `generarVerbos` (con las frases de clase) |
| `kanjis.js` | `KANJIS` (124, con on, kun y significado) y `FRASES_KANJI` (288 frases) |
| `iconos.js` + carpeta `iconos/` | Dibujos del vocabulario (OpenMoji, CC BY-SA 4.0, crédito en Configuración). Clave: japonés y español separados por una barra vertical, como en las tarjetas → nombre del SVG. Salen en el reverso de las Tarjetas y en el Test al contestar. 347 de 870 palabras tienen dibujo; la lista de las que no, en `iconos-vocabulario/sin_icono.md` |
| `teoria.js` | Apuntes de clase para la sección Teoría (`TEORIA`, `CATEGORIAS_TEORIA`) y adjetivos vistos en clase (`ADJETIVOS_CLASE`). Se genera a partir de `apuntes/apuntes-clase.md` |
| `apuntes/apuntes-clase.md` | Transcripción completa del cuaderno (9/9 al 21/12), con las palabras de clase por tipo al final. No se sube a la web |
| `noticias.js` | Sección Noticias (NHK Easy): guardar, marcador, importar y pantallas |
| `practica.js` | Práctica evaluable A1.1, partes p1 a p8 (y p4b) |
| `escritura.js` | Componente de escritura a mano reutilizable (`Escritura.crear(contenedor, { conjunto })`) |
| `kanji-canvas.js` | Librería KanjiCanvas (MIT, sin cambios) que reconoce lo dibujado |
| `trazos-kana.js` | Patrones de hiragana y katakana (generados del repositorio de KanjiCanvas, con ー añadida) |
| `trazos-kanji.js` | Patrones de los 2.136 kanji jōyō (~1,5 MB; se carga solo cuando hace falta) |
| `LICENCIA-kanjicanvas.txt` | Licencia de KanjiCanvas (hay que mantenerla junto con el enlace al repositorio) |

## Ejercicios del menú

Test, Tarjetas, Unir, Huecos, Ordenar, Ordenar aleatorio, Kanji en frases, Escribir kanji, Adjetivos ▸ (Frases con adjetivos, Repaso de adjetivos, Uno de cuatro), Nombres ▸ (Frases con nombres, Repaso de nombres, Uno de cuatro), Verbos ▸ (Frases con verbos, Repaso de verbos, Uno de cuatro, Forma -masu), Hablar, Práctica, Noticias, Teoría, Configuración.
Dictado, Dibujos y Canciones se eliminaron (hay que borrar `dibujos.js` y `canciones.js` del repositorio de GitHub si siguen ahí).

- Grupos del menú: en `index.html`, un botón con `data-grupo="x"` seguido de `<div class="submenu" id="sub-x">` con los botones de sus secciones. `app.js` (`marcarMenu`) abre el grupo de la sección activa.

## Adjetivos

- La lista de adjetivos sale de las tarjetas de `ejemplos.js` con tema "Adjetivos い: ..." o "Adjetivos な" (`listaAdjetivos()` en la sección 9b). Para añadir uno, basta con añadir su tarjeta.
- Frases con adjetivos (sección 9): el ejercicio de siempre (antes se llamaba "Adjetivos").
- Repaso de adjetivos (9b): sale el adjetivo en japonés o en español y se pregunta el significado (4 opciones). Todos, al azar, sin repetir; botón Finalizar. Usa el repaso general `verRepaso(palabras, nombre, repetir)`, el mismo que el de nombres y verbos. (La pregunta "¿い o な?" se quitó el 20/12.)
- Uno de cuatro (9c): la palabra en el centro y 4 traducciones alrededor; se contesta deslizando desde la palabra (también tocando o con las flechas). Tiempo por palabra en Configuración (`config.unoDeCuatro.segundos`, 5 por defecto); si se acaba, es fallo. Todas al azar sin repetir hasta el final o "Finalizar". Es reutilizable: `verUnoDeCuatro(items, categoria, titulo)` con items `{ jp, es }`.
- Elegir adjetivos: Configuración → Adjetivos → "Elegir adjetivos" abre una lista con casillas. Se guardan los desmarcados en `config.adjetivos.excluidos` (claves "japonés|español"); `adjetivosActivos()` da solo los marcados. Lo usan los tres ejercicios: Repaso y Uno de cuatro necesitan al menos 4; Frases con adjetivos pasa los marcados a `generarAdjetivos(cantidad, tipo, permitidos)`. La lista incluye también los adjetivos de `adjetivos.js` que no tienen tarjeta en los temas de adjetivos (colores, まじめ, あんぜん).
- Las opciones erróneas nunca comparten palabra japonesa ni una palabra del significado con la correcta (para que no haya dos respuestas válidas).

## Teoría (sección 11 de app.js)

- Muestra los bloques de `TEORIA` en orden de clase, agrupados por fecha. Cada bloque es un `<details>` (se abre al tocar el título).
- Filtros: categoría (Hiragana, Katakana, Kanji, Gramática, Vocabulario, Expresiones, Curiosidades, Ejercicios), clase y búsqueda de texto. La categoría y la clase se guardan en `config.teoria`.
- Si hay 8 bloques o menos con los filtros, se abren todos; si no, solo se ven los títulos.
- El texto está en Markdown sencillo y lo convierte `markdownAHtml` (listas con niveles, tablas, negrita y cursiva).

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
- Forma -masu (`verFormaMasu`): sale un verbo en diccionario y una de las 4 formas (presente/pasado, afirmativo/negativo); se escribe en romaji (se ve en hiragana) o con teclado japonés. Al contestar enseña la regla del grupo y la tabla de las 4 formas. Las falladas se repiten con los ajustes del Test. Preguntas por ronda: `config.verbos.masuCantidad`.
- Test y Tarjetas: grupos "Todos los adjetivos", "Todos los nombres" y "Todos los verbos" (`GRUPOS_PALABRAS`). Unir: "Todos los adjetivos" y "Todos los verbos" (`prepararUnirPalabras`; los nombres no, son demasiados). En Unir, きる e いる llevan su forma ます para distinguirlos.
- Teoría: chips "★ Nombres" y "★ Verbos" (`TEMAS_TEORIA`, bloques con `temas: ["nombres"]` / `["verbos"]`).

## Mostrar respuestas (un solo ajuste)

- `config.test.ocultarRespuestas` vale para todos los ejercicios de elegir respuesta: Test, Kanji en frases, los Repasos (adjetivos, nombres, verbos) y las partes de opción de la Práctica. Se usa con `opcionesHtml(opciones)` + `conectarVerOpciones()` (sección 2). `opcionesHtml` añade siempre al final un botón "No lo sé" (`NO_LO_SE`), que cuenta como fallo en todos esos ejercicios. Uno de cuatro no lo usa: es un juego contra reloj y las opciones tienen que verse.

## Histórico de partidas

- Campo `historial` del documento `usuarios/{uid}` (lista; se añade con `arrayUnion`, no hace falta cambiar las reglas de Firestore). Solo con sesión iniciada y conexión.
- Cada partida: `{ fecha (ISO), juego: "unoDeCuatro", categoria: "adjetivos", palabras, aciertos, fallos (incluye los de tiempo), fallosTiempo, segundos (tiempo total), segundosPorPalabra }`.
- La pantalla de inicio y la de resultado de Uno de cuatro muestran las 10 últimas partidas (`tablaHistorial(juego, categoria)`).

## Configuración

Se guarda en localStorage (`japones-config`). Hay un bloque por ejercicio. El ajuste de kanji es `hasta` (por defecto 40): hasta qué número de la lista se pregunta. Lo usan el Test de kanji, las Tarjetas de kanji, Kanji en frases y Escribir kanji.

## Kanji

- `KANJIS`: orden de la tabla del PDF, sin el 高 duplicado y con 売 añadido tras 買. Son 124; el 口 es el nº 40.
- `FRASES_KANJI`: cada frase es `{k, f, l, a?, w?}`.
  - `f`: la frase. El kanji preguntado va entre `[ ]`. Los demás kanji llevan furigana con `漢字{かんじ}`.
  - `l`: lectura del kanji preguntado en esa frase.
  - `a`: otras lecturas también válidas (no se usan como opciones erróneas).
  - `w`: 3 distractores si se pregunta por una palabra entera (今日, 上手, 一人...).
- En Kanji en frases solo cuenta que el kanji preguntado sea ≤ `hasta`. Las frases pueden llevar otros kanji (también posteriores o fuera de la lista) y siempre salen con furigana.
- Las lecturas del furigana están revisadas a mano; si ves una errónea, se corrige en `kanjis.js`.
- Test y Tarjetas tienen un grupo "Kanji (hasta el N)" separado de "Todas".

## Práctica evaluable (practica.js)

p1 romaji→hiragana · p2 hiragana→romaji · p3 romaji→katakana · p4 kana→kanji y significado · p4b kana→kanji (escribir) · p5 español→japonés (ordenar) · p6 japonés→español (opción múltiple) · p7 ordena y traduce · p8 forma MASU.
La redacción (じこしょうかい) se dejó fuera. Los resultados de la práctica no se guardan en Firebase.

## Escritura a mano

- En p1, p3 y p4b se contesta a mano por defecto: se dibuja un carácter, se toca la sugerencia correcta y se añade a la respuesta. El botón "Usar el teclado" / "Escribir a mano" cambia el modo y se recuerda (`config.practica.entrada`).
- 小 cambia el último carácter entre grande y pequeño (や ⇄ ゃ, つ ⇄ っ), porque el reconocimiento no distingue el tamaño.
- Si al comprobar queda un carácter dibujado sin tocar, se añade la primera sugerencia.
- Escribir kanji (sección 8b de `app.js`): sale el significado y las lecturas de un kanji y hay que escribirlo a mano. Pregunta todos los kanji hasta `hasta`, en orden aleatorio y sin repetir; no deja pasar hasta escribirlo bien ("Ver el kanji" da una pista). Puntúa los aciertos al primer intento.
- Para usarlo en un ejercicio nuevo: `const pizarra = Escritura.crear(elemento, { conjunto: "hiragana" | "katakana" | "kanji" })` y luego `pizarra.valor()` (también `bloquear()`, `marcar("ok"|"mal")` y `reiniciar()`).

## Voz y Hablar (secciones 10 y 10b de app.js)

- Voz (`hablar(texto, lento)`): elige la mejor voz japonesa del dispositivo (`puntosVoz`: primero las "Natural" de Edge, luego "Google 日本語", luego Kyoko/O-ren de Apple; las antiguas de Windows, al final). Si una voz en línea falla (sin internet), repite con una del dispositivo. Si no hay ninguna voz japonesa, avisa una vez.
- Configuración → "Voz japonesa": elegir voz (`config.voz.nombre`, "" = automática), velocidad (`config.voz.velocidad`), botón "Probar la voz" y ayuda para instalar voces gratis.
- Hablar (`verHablar`): sale una frase de clase en español (las de adjetivos.js y palabras.js, sin repetir) y se dice en japonés con el micrófono (SpeechRecognition: Chrome, Edge y Safari; en Chrome necesita internet). Lo reconocido se pasa a kana (`normalizarDicho`: diccionario de tarjetas, Unir, kanjis.js y una lista de palabras frecuentes; cifras como 100人 y 11時) y se compara con la frase (`parecido`, Levenshtein). Desde el 80 % (`UMBRAL_HABLAR`) cuenta como bien. "La he dicho bien" corrige un fallo del reconocedor. Solo puntúa el primer intento. Tipos: todas, adjetivos, nombres, verbos (`config.hablar.tipo`); frases por ronda en Configuración (`config.hablar.cantidad`).
- Al cambiar de sección se apaga el micrófono (`pararMicro`).

## Noticias (noticias.js)

- Lee NHK やさしいことばニュース (news.web.nhk/news/easy/). Desde 2025 NHK pide pulsar 確認して進む (cookies del navegador) y no deja que otras webs lean sus datos (CORS), así que no hay un servicio público que la app pueda llamar.
- Solución: un **marcador** (bookmarklet, `recogerNoticiasNHK`). Se pulsa estando en NHK Easy: lee `top-list.json` (las 20 últimas) y la página de cada noticia (`#js-article-body`, con `<ruby>`), lo comprime (gzip + base64) y abre la app con `#nhk=...` en la dirección. La app lo lee al cargar (`noticiasRecibidas`), quita el `#` y abre Noticias (`seccionInicial`).
- Se guardan en localStorage (`japones-noticias`): `{ id, titulo, fecha, cuerpo, favorita }`. El HTML se limpia (`limpiarHtmlNoticia`: solo p, ruby, rt, br y los colores de nombres colorN/L/C; sin imágenes).
- Máximo `config.noticias.maximo` (10 por defecto, de 1 a 20; en Configuración), contando las favoritas. Al descargar, las favoritas se quedan y el resto de huecos se llena con las más recientes; si ya hay tantas favoritas como el máximo, avisa y no descarga nada. Las borradas a mano se recuerdan (`japones-noticias-borradas`) para no volver a bajarlas.
- Lectura: furigana sí/no (`config.noticias.furigana`; sin furigana, tocar una palabra enseña su lectura), escuchar párrafo a párrafo con `hablar` y enlace a la noticia en NHK.
- Si NHK cambia su web, lo que habría que tocar es `recogerNoticiasNHK` (direcciones y `#js-article-body`) y volver a guardar el marcador.

## Cómo publicar un cambio

1. Sustituir los archivos modificados en la carpeta del proyecto (VS Code).
2. Commit y push a GitHub.
3. Recargar la página con Ctrl+F5 (para saltarse la caché del modo sin conexión).

## Pendiente / ideas

- Probar con Firebase real y en un móvil real (solo se probó en un entorno simulado y con capturas).
