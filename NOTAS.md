# Notas del proyecto: App de japonés

(Estado a 18-12-2026)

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
| `index.html` | Estructura y menú; carga los scripts en este orden: firebase, firebase-config, ejemplos, canciones, generador, adjetivos, kanjis, practica, app |
| `app.js` | Toda la lógica y los ejercicios (secciones numeradas, se dibuja con `innerHTML`) |
| `style.css` | Estilos |
| `sw.js` | Modo sin conexión (caché `japones-v4`; si añades archivos, súmalos a `ARCHIVOS` y sube la versión) |
| `firebase-config.js` | Claves públicas de Firebase (reglas: cada usuario solo ve su documento) |
| `ejemplos.js` | Vocabulario y frases de Test, Tarjetas, Unir, Huecos y Ordenar (~276 KB) |
| `generador.js` | Generador de frases para Ordenar aleatorio |
| `adjetivos.js` | Ejercicio de adjetivos |
| `canciones.js` | Una canción original de práctica y huecos vacíos (sin letras con copyright) |
| `kanjis.js` | `KANJIS` (124, con on, kun y significado) y `FRASES_KANJI` (288 frases) |
| `practica.js` | Práctica evaluable A1.1, partes p1 a p8 |

## Ejercicios del menú

Test, Tarjetas, Unir, Huecos, Ordenar, Ordenar aleatorio, Kanji en frases, Adjetivos, Práctica, Canciones, Configuración.
Dictado y Dibujos se eliminaron (hay que borrar `dibujos.js` del repositorio de GitHub si sigue ahí).

## Configuración

Se guarda en localStorage (`japones-config`). Hay un bloque por ejercicio. El ajuste de kanji es `hasta` (por defecto 40): hasta qué número de la lista se pregunta. Lo usan el Test de kanji, las Tarjetas de kanji y Kanji en frases.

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

p1 romaji→hiragana · p2 hiragana→romaji · p3 romaji→katakana · p4 kana→kanji y significado · p5 español→japonés (ordenar) · p6 japonés→español (opción múltiple) · p7 ordena y traduce · p8 forma MASU.
La redacción (じこしょうかい) se dejó fuera. Los resultados de la práctica no se guardan en Firebase.

## Cómo publicar un cambio

1. Sustituir los archivos modificados en la carpeta del proyecto (VS Code).
2. Commit y push a GitHub.
3. Recargar la página con Ctrl+F5 (para saltarse la caché del modo sin conexión).

## Pendiente / ideas

- Probar con Firebase real y en un móvil real (solo se probó en un entorno simulado y con capturas).
- Rellenar `canciones.js` con tus propias transcripciones (sin copiar letras con copyright).
