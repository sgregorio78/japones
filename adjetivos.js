// GENERADOR DE FRASES CON ADJETIVOS (para la pestaña "Adjetivos")
//
// Crea ejercicios de huecos, con el mismo formato que los de huecos de ejemplos.js:
//   { frase: "[くるま]は [あか][くない][です]。", traduccion: "El coche no es rojo.", extras: [palabras que sobran] }
// Los huecos van entre [corchetes]. Cada palabra del banco es una pieza: sustantivo, raíz del adjetivo,
// terminación (い, くない, かった, くなかった, くて), partícula (な, で) o verbo (です, でした).
//
// Reglas (de tus apuntes) que usa:
//  - Adjetivos en い: se quita la い final y se añade la terminación.
//      presente: い / くない      pasado: かった / くなかった      (después siempre です, que no cambia)
//      いい es especial: en presente es いい, pero en las demás formas la raíz es よ (よくない, よかった...)
//  - Adjetivos en な: no cambian; presente です, pasado でした.
//      きれい y ゆうめい acaban en い, pero son adjetivos en な.
//  - Unir dos adjetivos: en い -> くて;  en な -> で
//  - Delante de un sustantivo: en い se queda en い; en な se añade な.
//
// Todo va dentro de una función que se ejecuta al momento, para que sus nombres no choquen con los de
// app.js. Solo se "publica" generarAdjetivos, al final.
const generarAdjetivos = (() => {
  const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];
  // n elementos distintos al azar, sin contar los de "excluir" (mezclar está en app.js)
  const varios = (lista, n, excluir = []) => mezclar(lista.filter((x) => !excluir.includes(x))).slice(0, n);
  const si = (probabilidad) => Math.random() < probabilidad;
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  // ---------- Vocabulario ----------
  // Sustantivos: [japonés, español, género]
  const SUSTANTIVOS = [
    ["くるま", "coche", "m"], ["えいが", "película", "f"], ["へや", "habitación", "f"], ["まち", "ciudad", "f"],
    ["としょかん", "biblioteca", "f"], ["おてら", "templo", "m"], ["カメラ", "cámara", "f"], ["レストラン", "restaurante", "m"],
    ["ラーメン", "ramen", "m"], ["ほん", "libro", "m"], ["いえ", "casa", "f"], ["にわ", "jardín", "m"],
    ["パーティー", "fiesta", "f"], ["ホテル", "hotel", "m"], ["えき", "estación", "f"], ["がっこう", "escuela", "f"],
    ["みせ", "tienda", "f"], ["ひつじ", "oveja", "f"], ["ひと", "persona", "f"], ["せんせい", "profesor", "m"]
  ].map(([jp, es, g]) => ({ jp, es, g }));
  // Adjetivos en い: [diccionario, masculino, femenino, raíz especial (solo いい)]
  const ADJ_I = [
    ["あかい", "rojo", "roja"], ["あおい", "azul", "azul"], ["しろい", "blanco", "blanca"], ["くろい", "negro", "negra"],
    ["おおきい", "grande", "grande"], ["ちいさい", "pequeño", "pequeña"], ["ながい", "largo", "larga"], ["みじかい", "corto", "corta"],
    ["たかい", "caro", "cara"], ["やすい", "barato", "barata"], ["あたらしい", "nuevo", "nueva"], ["ふるい", "viejo", "vieja"],
    ["ひろい", "amplio", "amplia"], ["せまい", "estrecho", "estrecha"], ["あかるい", "luminoso", "luminosa"], ["くらい", "oscuro", "oscura"],
    ["おいしい", "rico", "rica"], ["つまらない", "aburrido", "aburrida"], ["おもしろい", "interesante", "interesante"],
    ["むずかしい", "difícil", "difícil"], ["やさしい", "fácil", "fácil"], ["つめたい", "frío", "fría"], ["かわいい", "mono", "mona"],
    ["たのしい", "divertido", "divertida"], ["いい", "bueno", "buena", "よ"]
  ].map(([jp, m, f, especial]) => ({ jp, m, f, especial, na: false, raiz: especial || jp.slice(0, -1) }));
  // Adjetivos en な: [palabra, masculino, femenino]
  const ADJ_NA = [
    ["きれい", "bonito", "bonita"], ["しずか", "silencioso", "silenciosa"], ["にぎやか", "animado", "animada"],
    ["べんり", "cómodo", "cómoda"], ["ゆうめい", "famoso", "famosa"], ["まじめ", "serio", "seria"],
    ["あんぜん", "seguro", "segura"], ["たいせつ", "importante", "importante"], ["りっぱ", "estupendo", "estupenda"]
  ].map(([jp, m, f]) => ({ jp, m, f, na: true, raiz: jp }));
  // Adjetivos que se usan en la ronda actual. generarAdjetivos los cambia por los marcados en
  // Configuración ("Elegir adjetivos"); por eso son "let" y no "const".
  let I = ADJ_I, NA = ADJ_NA, TODOS = [...ADJ_I, ...ADJ_NA];
  // Un adjetivo al azar: en い con un 70 % de probabilidad (si hay de los dos tipos)
  const adjetivoSencillo = () => azar(!NA.length || (I.length && si(0.7)) ? I : NA);

  // Palabras que siempre están en el banco, se usen o no
  const TERMINACIONES = ["い", "くない", "かった", "くなかった", "くて"];
  const PARTICULAS = ["な", "で"];
  const VERBOS = ["です", "でした"];

  // ---------- Piezas ----------
  const hueco = (t) => `[${t}]`;
  const art = (n) => (n.g === "m" ? "El" : "La");
  const un = (n) => (n.g === "m" ? "un " : "una ") + n.es;
  // Partes de un adjetivo en い: [raíz, terminación]. Con いい, la raíz es "い" en presente afirmativo y "よ" en el resto.
  function partesI(a, pasado, negativo) {
    const fin = pasado ? (negativo ? "くなかった" : "かった") : (negativo ? "くない" : "い");
    return [a.especial && fin === "い" ? "い" : a.raiz, fin];
  }
  // Para unir (くて) o delante de un sustantivo (い / な)
  const partesUnir = (a) => (a.na ? [a.jp, "で"] : [a.raiz, "くて"]);
  const partesAntes = (a) => (a.na ? [a.jp, "な"] : partesI(a, false, false));
  const juntar = (partes) => partes.map(hueco).join("");

  // Crea el ejercicio: a las palabras usadas se suman las que sobran (todas las terminaciones, partículas
  // y verbos que no se usan, más 2 sustantivos y 2 adjetivos de relleno).
  function crear(es, frase, usadas) {
    const sobran = [...TERMINACIONES, ...PARTICULAS, ...VERBOS].filter((t) => !usadas.includes(t));
    const sustantivos = varios(SUSTANTIVOS.map((x) => x.jp), 2, usadas);
    const adjetivos = varios(TODOS.map((x) => x.raiz), 2, usadas);
    return { frase, traduccion: cap(es), extras: [...sobran, ...sustantivos, ...adjetivos] };
  }

  // ---------- Plantillas ----------
  // 1. Frase sencilla: "El coche no era rojo."  くるまは あかくなかったです。
  function sencilla() {
    const n = azar(SUSTANTIVOS), a = adjetivoSencillo(), pasado = si(0.5);
    // Los adjetivos en な solo en afirmativo: la negación (じゃ ありません) todavía no se ha visto
    const negativo = !a.na && si(0.5);
    const partes = a.na ? [a.jp] : partesI(a, pasado, negativo);
    const verbo = a.na && pasado ? "でした" : "です"; // con adjetivos en い, です nunca cambia
    return crear(`${art(n)} ${n.es} ${negativo ? "no " : ""}${pasado ? "era" : "es"} ${a[n.g]}.`,
      `${hueco(n.jp)}は ${juntar(partes)}${hueco(verbo)}。`, [n.jp, ...partes, verbo]);
  }

  // 2. Unir dos adjetivos: "El coche es azul y silencioso."  くるまは あおくて しずかです。
  function unir() {
    const n = azar(SUSTANTIVOS), a1 = azar(TODOS), pasado = si(0.4);
    const a2 = azar(TODOS.filter((x) => x !== a1));
    const negativo = !a2.na && si(0.4);          // la negación afecta al segundo adjetivo
    const p1 = partesUnir(a1);
    const p2 = a2.na ? [a2.jp] : partesI(a2, pasado, negativo);
    const verbo = a2.na && pasado ? "でした" : "です";
    const ser = pasado ? "era" : "es";
    return crear(`${art(n)} ${n.es} ${ser} ${a1[n.g]} y ${negativo ? `no ${ser} ` : ""}${a2[n.g]}.`,
      `${hueco(n.jp)}は ${juntar(p1)} ${juntar(p2)}${hueco(verbo)}。`, [n.jp, ...p1, ...p2, verbo]);
  }

  // 3. Adjetivo(s) delante de un sustantivo: "Es una ciudad silenciosa y segura."  しずかで あんぜんな まちです。
  function antes() {
    const n = azar(SUSTANTIVOS), pasado = si(0.3), dos = si(0.5);
    const a1 = azar(TODOS), a2 = azar(TODOS.filter((x) => x !== a1));
    const verbo = pasado ? "でした" : "です";
    const partes = dos ? [...partesUnir(a1), ...partesAntes(a2)] : partesAntes(a1);
    const adjetivos = dos ? `${a1[n.g]} y ${a2[n.g]}` : a1[n.g];
    const frase = dos
      ? `${juntar(partesUnir(a1))} ${juntar(partesAntes(a2))} ${hueco(n.jp)}${hueco(verbo)}。`
      : `${juntar(partesAntes(a1))} ${hueco(n.jp)}${hueco(verbo)}。`;
    return crear(`${pasado ? "Era" : "Es"} ${un(n)} ${adjetivos}.`, frase, [n.jp, ...partes, verbo]);
  }

  // ---------- Lo único que se "publica" ----------
  // tipo: "simples", "union", "sustantivo" o "mezcla" (las tres plantillas, con más peso en las sencillas)
  // permitidos (opcional): conjunto (Set) con los adjetivos en japonés que se pueden usar. Sin él, se usan todos.
  // Devuelve una lista vacía si no hay ninguno permitido.
  function generarAdjetivos(cantidad, tipo = "mezcla", permitidos = null) {
    const vale = (a) => !permitidos || permitidos.has(a.jp);
    I = ADJ_I.filter(vale); NA = ADJ_NA.filter(vale); TODOS = [...I, ...NA];
    if (!TODOS.length) return [];
    let plantillas = { simples: [sencilla], union: [unir], sustantivo: [antes], mezcla: [sencilla, sencilla, unir, antes] }[tipo] || [sencilla, unir, antes];
    // Unir dos adjetivos necesita al menos dos: con uno solo, se hacen frases sencillas
    if (TODOS.length < 2) plantillas = [sencilla];
    const lista = [], vistas = new Set();
    let intentos = 0;
    while (lista.length < cantidad && intentos < cantidad * 40) { // el límite evita un bucle infinito
      intentos++;
      const ejercicio = azar(plantillas)();
      if (vistas.has(ejercicio.traduccion)) continue; // sin frases repetidas
      vistas.add(ejercicio.traduccion);
      lista.push(ejercicio);
    }
    return lista;
  }
  generarAdjetivos.vocabulario = { SUSTANTIVOS, ADJ_I, ADJ_NA }; // para poder revisar el vocabulario desde fuera
  return generarAdjetivos;
})();
