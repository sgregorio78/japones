/* Genera orden-trazos.js con el orden de los trazos de cada kanji, sacado de KanjiVG
   (https://kanjivg.tagaini.net, Ulrich Apel, licencia CC BY-SA 3.0).
   No hace falta para usar la app: solo sirve para volver a generar el archivo si añades kanji.
   Se ejecuta con Node.js (gratis), desde la carpeta de la app:  node herramientas/generar-orden-trazos.js
   Incluye los kanji de kanjis.js (KANJIS) y todos los que aparecen en los apuntes (teoria.js). */
const fs = require("fs");

// Lee las listas de la app (son archivos JS del navegador, así que los evaluamos aquí)
const codigoKanjis = fs.readFileSync("datos/kanjis.js", "utf8").replace("const KANJIS", "global.KANJIS").replace("const FRASES_KANJI", "global.FRASES_KANJI");
eval(codigoKanjis);
const teoria = fs.readFileSync("datos/teoria.js", "utf8");
const lista = [...new Set([...KANJIS.map((x) => x.k), ...(teoria.match(/[\u4e00-\u9fff]/g) || [])])];

// El nombre de cada archivo de KanjiVG es el código del carácter en hexadecimal, con 5 cifras: 一 -> 04e00.svg
const archivo = (k) => k.codePointAt(0).toString(16).padStart(5, "0") + ".svg";

(async () => {
  const datos = {};
  const sinDatos = [];
  for (const k of lista) {
    const r = await fetch("https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/" + archivo(k));
    if (!r.ok) { sinDatos.push(k); continue; }
    const svg = await r.text();
    // Trazos: los <path> en orden (s1, s2, s3...). Números: la posición donde KanjiVG pone el número de cada trazo
    const trazos = [...svg.matchAll(/<path[^>]*?id="kvg:[0-9a-f]+-s(\d+)"[^>]*?d="([^"]+)"/g)]
      .sort((a, b) => a[1] - b[1]).map((m) => m[2]);
    const numeros = [...svg.matchAll(/matrix\(1 0 0 1 ([\d.]+) ([\d.]+)\)/g)].map((m) => [+m[1], +m[2]]);
    if (trazos.length) datos[k] = { t: trazos, n: numeros };
    else sinDatos.push(k);
  }
  const cabecera = `/* ORDEN DE LOS TRAZOS de cada kanji, para la animación de la ficha de kanji (ficha-kanji.js).
   Datos de KanjiVG (https://kanjivg.tagaini.net), © Ulrich Apel, licencia CC BY-SA 3.0
   (https://creativecommons.org/licenses/by-sa/3.0/). Generado con herramientas/generar-orden-trazos.js: no hace falta editarlo.
   Cada kanji: t = trazos en orden (dibujos SVG en un cuadro de 109 × 109), n = dónde va el número de cada trazo. */
`;
  fs.writeFileSync("datos/trazos/orden-trazos.js", cabecera + "window.ORDEN_TRAZOS = " + JSON.stringify(datos) + ";\n");
  console.log(`${Object.keys(datos).length} kanji guardados. Sin datos en KanjiVG: ${sinDatos.join(" ") || "ninguno"}`);
})();
