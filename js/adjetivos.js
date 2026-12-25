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

  // ---------- Vocabulario (solo palabras vistas en clase) ----------
  // Para que las frases tengan sentido, cada sustantivo tiene una CLASE (k) y cada adjetivo dice con qué
  // clases se puede usar. Así no sale "El libro es picante" ni "La película es amable".
  //   c = cosa   l = lugar   p = persona o animal   f = comida   e = obra o evento (película, fiesta, canción)
  // Sustantivos: [japonés, español, género, clase]
  const SUSTANTIVOS = [
    ["くるま", "coche", "m", "c"], ["えいが", "película", "f", "e"], ["へや", "habitación", "f", "l"], ["まち", "ciudad", "f", "l"],
    ["としょかん", "biblioteca", "f", "l"], ["おてら", "templo", "m", "l"], ["カメラ", "cámara", "f", "c"], ["レストラン", "restaurante", "m", "l"],
    ["ラーメン", "ramen", "m", "f"], ["ほん", "libro", "m", "c"], ["いえ", "casa", "f", "l"], ["パーティー", "fiesta", "f", "e"],
    ["えき", "estación", "f", "l"], ["がっこう", "escuela", "f", "l"], ["みせ", "tienda", "f", "l"], ["ひつじ", "oveja", "f", "p"],
    ["ひと", "persona", "f", "p"], ["せんせい", "profesor", "m", "p"], ["ねこ", "gato", "m", "p"], ["いぬ", "perro", "m", "p"],
    ["かばん", "mochila", "f", "c"], ["えんぴつ", "lápiz", "m", "c"], ["かさ", "paraguas", "m", "c"], ["こうえん", "parque", "m", "l"],
    ["ケーキ", "tarta", "f", "f"], ["たこやき", "takoyaki", "m", "f"], ["うた", "canción", "f", "e"], ["びょういん", "hospital", "m", "l"]
  ].map(([jp, es, g, k]) => ({ jp, es, g, k }));
  const TODAS = "clpfe"; // adjetivos que valen para cualquier sustantivo
  // Adjetivos en い: [diccionario, masculino, femenino, clases con las que se usa, raíz especial (solo いい)]
  const ADJ_I = [
    ["あかい", "rojo", "roja", "clp"], ["あおい", "azul", "azul", "cl"], ["しろい", "blanco", "blanca", "clp"], ["くろい", "negro", "negra", "cp"],
    ["おおきい", "grande", "grande", "clp"], ["ちいさい", "pequeño", "pequeña", "clp"], ["ながい", "largo", "larga", "ce"],
    ["たかい", "caro", "cara", "cfl"], ["やすい", "barato", "barata", "cfl"], ["あたらしい", "nuevo", "nueva", "cl"], ["ふるい", "viejo", "vieja", "cl"],
    ["ひろい", "amplio", "amplia", "l"], ["あかるい", "luminoso", "luminosa", "l"], ["おいしい", "rico", "rica", "f"],
    ["つまらない", "aburrido", "aburrida", "ecp"], ["おもしろい", "interesante", "interesante", "ecp"], ["かわいい", "mono", "mona", "pc"],
    ["たのしい", "divertido", "divertida", "e"], ["かしこい", "inteligente", "inteligente", "p"], ["いそがしい", "ocupado", "ocupada", "p"],
    ["おかしい", "extraño", "extraña", TODAS], ["あまい", "dulce", "dulce", "f"], ["からい", "picante", "picante", "f"],
    ["さむい", "frío", "fría", "l"], ["あつい", "caliente", "caliente", "f"], ["あたたかい", "calentito", "calentita", "lf"],
    ["すずしい", "fresco", "fresca", "l"], ["うるさい", "ruidoso", "ruidosa", "lp"], ["まるい", "redondo", "redonda", "cf"],
    ["いい", "bueno", "buena", TODAS, "よ"]
  ].map(([jp, m, f, k, especial]) => ({ jp, m, f, k, especial, na: false, raiz: especial || jp.slice(0, -1) }));
  // Adjetivos en な: [palabra, masculino, femenino, clases]
  const ADJ_NA = [
    ["きれい", "bonito", "bonita", TODAS], ["しずか", "tranquilo", "tranquila", "lp"], ["にぎやか", "animado", "animada", "le"],
    ["ゆうめい", "famoso", "famosa", TODAS], ["まじめ", "serio", "seria", "p"], ["あんぜん", "seguro", "segura", "lc"],
    ["げんき", "alegre", "alegre", "p"], ["しんせつ", "amable", "amable", "p"], ["すてき", "precioso", "preciosa", "cle"]
  ].map(([jp, m, f, k]) => ({ jp, m, f, k, na: true, raiz: jp }));
  // ¿Se puede usar el adjetivo "a" con el sustantivo "n"?
  const encaja = (a, n) => a.k.includes(n.k);
  // Un sustantivo al azar que encaje con todos los adjetivos dados (o null si no hay ninguno)
  function sustantivoPara(...adjetivos) {
    const validos = SUSTANTIVOS.filter((n) => adjetivos.every((a) => encaja(a, n)));
    return validos.length ? azar(validos) : null;
  }
  // Un segundo adjetivo distinto de "a1" que se pueda usar con algún sustantivo a la vez que a1
  // Parejas de contrarios: no se unen en la misma frase ("grande y pequeño" no tiene sentido)
  const CONTRARIOS = [["おおきい", "ちいさい"], ["たかい", "やすい"], ["あたらしい", "ふるい"],
    ["つまらない", "おもしろい"], ["あまい", "からい"], ["さむい", "あつい"], ["さむい", "あたたかい"],
    ["しずか", "うるさい"], ["しずか", "にぎやか"], ["しろい", "くろい"]];
  const sonContrarios = (a, b) => CONTRARIOS.some(([x, y]) => (a.jp === x && b.jp === y) || (a.jp === y && b.jp === x));
  const pareja = (a1) => {
    const validos = TODOS.filter((x) => x !== a1 && !sonContrarios(a1, x) &&
      SUSTANTIVOS.some((n) => encaja(a1, n) && encaja(x, n)));
    return validos.length ? azar(validos) : null;
  };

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
    const a = adjetivoSencillo(), n = sustantivoPara(a), pasado = si(0.5); // primero el adjetivo, luego un sustantivo que encaje
    // Los adjetivos en な solo en afirmativo: la negación (じゃ ありません) todavía no se ha visto
    const negativo = !a.na && si(0.5);
    const partes = a.na ? [a.jp] : partesI(a, pasado, negativo);
    const verbo = a.na && pasado ? "でした" : "です"; // con adjetivos en い, です nunca cambia
    return crear(`${art(n)} ${n.es} ${negativo ? "no " : ""}${pasado ? "era" : "es"} ${a[n.g]}.`,
      `${hueco(n.jp)}は ${juntar(partes)}${hueco(verbo)}。`, [n.jp, ...partes, verbo]);
  }

  // 2. Unir dos adjetivos: "El coche es azul y silencioso."  くるまは あおくて しずかです。
  function unir() {
    const a1 = azar(TODOS), a2 = pareja(a1), pasado = si(0.4);
    if (!a2) return sencilla(); // no hay otro adjetivo que vaya con los mismos sustantivos
    const n = sustantivoPara(a1, a2);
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
    const pasado = si(0.3);
    const a1 = azar(TODOS), a2 = pareja(a1), dos = !!a2 && si(0.5);
    const n = dos ? sustantivoPara(a1, a2) : sustantivoPara(a1);
    const verbo = pasado ? "でした" : "です";
    const partes = dos ? [...partesUnir(a1), ...partesAntes(a2)] : partesAntes(a1);
    const adjetivos = dos ? `${a1[n.g]} y ${a2[n.g]}` : a1[n.g];
    const frase = dos
      ? `${juntar(partesUnir(a1))} ${juntar(partesAntes(a2))} ${hueco(n.jp)}${hueco(verbo)}。`
      : `${juntar(partesAntes(a1))} ${hueco(n.jp)}${hueco(verbo)}。`;
    return crear(`${pasado ? "Era" : "Es"} ${un(n)} ${adjetivos}.`, frase, [n.jp, ...partes, verbo]);
  }

  // ---------- Frases de clase ----------
  // Las frases con adjetivos que han salido en clase, tal cual (tipo "clase"). Se escriben con los huecos
  // entre [corchetes]; las piezas de los huecos son las palabras del banco. [frase, traducción]
  const FRASES_CLASE = [
    ["この[ねこ]は [あか][くない][です]。", "Este gato no es rojo."],
    ["この[たこやき]は [おいし][い][です]。", "Este takoyaki está delicioso."],
    ["その[えんぴつ]は [あお][い][です]。", "Ese lápiz es azul."],
    ["あの[いえ]は [おおき][い][です]。", "Aquella casa es grande."],
    ["この[えんぴつ]は [あたらし][い][です]。", "Este lápiz es nuevo."],
    ["この[へび]は [おおき][い][です]。", "Esta serpiente es grande."],
    ["その[ねこ]は [かわい][い][です]。", "Ese gato es mono."],
    ["その[さかな]は [おおき][くない][です]。", "Ese pez no es grande."],
    ["これは [くろ][い][です]。", "Esto es negro."],
    ["これは [あか][い][です]。", "Esto es rojo."],
    ["それは [きれい][です]。", "Eso es bonito."],
    ["あれは [かしこ][い][です]。", "Aquello es inteligente."],
    ["この[かさ]は [あか][い][です]。", "Este paraguas es rojo."],
    ["その[き]は [きれい][です]。", "Ese árbol es bonito."],
    ["あの[たこ]は [かしこ][い][です]。", "Aquel pulpo es inteligente."],
    ["この[ひ]は [あか][い][です]。", "Este fuego es rojo."],
    ["その[うた]は [きれい][です]。", "Esa canción es bonita."],
    ["この[かばん]は [あお][い][です]。", "Esta mochila es azul."],
    ["その [あお][い] [かばん]は わたしのです。", "Esa mochila azul es mía."],
    ["この[おてら]は [ふる][くない][です]。", "Este templo no es antiguo."],
    ["[カメラ]は [たか][くなかった][です]。", "La cámara no era cara."],
    ["[あお][い] Tシャツを かいました。", "Me compré una camiseta azul."],
    ["[にぎやか][な] [パーティー][です]。", "Es una fiesta animada."],
    ["[パーティー]は [にぎやか][です]。", "La fiesta es animada."],
    ["[まじめ][な] [ひと][です]。", "Es una persona seria."],
    ["[しずか][な] [ひつじ][です]。", "Es una oveja tranquila."],
    ["[しずか][な] [まち][でした]。", "Era una ciudad tranquila."],
    ["[きれい][な] [つき][です]。", "Es una luna bonita."],
    ["[ゆうめい][な] [ひと][です]。", "Es una persona famosa."],
    ["[くるま]は [あお][くて] [しろ][い][です]。", "El coche es azul y blanco."],
    ["[くるま]は [あお][くて] [しずか][です]。", "El coche es azul y silencioso."],
    ["この[まち]は [しずか][で] [あんぜん][です]。", "Esta ciudad es tranquila y segura."],
    ["[しずか][で] [あんぜん][な] [まち][です]。", "Es una ciudad tranquila y segura."],
    ["[ラーメン]は [やす][くも] [おいし][くない][です]。", "El ramen no es ni barato ni rico."],
    ["[ラーメン]は [やす][くも] [おいし][くも] ありません。", "El ramen no es ni barato ni rico (repitiendo くも)."],
    ["[へや]は [あかる][くて] [ひろ][い][です]。", "La habitación es luminosa y amplia."],
    ["[としょかん]は [しずか][で] [きれい][です]。", "La biblioteca es tranquila y bonita."],
    ["[えいが]は [なが][くて] [つまらな][い][です]。", "La película es larga y aburrida."],
    ["[えいが]は [なが][くて] [つまらな][かった][です]。", "La película fue larga y aburrida."],
    ["さやかさんは [かしこ][くて] [まじめ][です]。", "Sayaka es inteligente y seria."],
    ["さやかさんは [まじめ][で] [かしこ][い] [ひと][です]。", "Sayaka es una persona responsable e inteligente."],
    ["アマゾンがわは とても [なが][い] [かわ][です]。", "El río Amazonas es un río muy largo."],
    ["やまださんは [あかる][くて] [げんき][です]。", "Yamada es extrovertido y alegre."],
    ["やまださんは [あかる][くて] [げんき][な] [ひと][です]。", "Yamada es una persona extrovertida y alegre."],
    ["やまださんは [げんき][で] [あかる][い] [ひと][です]。", "Yamada es una persona alegre y extrovertida."],
    ["かおが [あか][く] なります。", "Se enrojece la cara."],
    ["みちが [しずか][に] なります。", "La calle se vuelve silenciosa."],
    ["[ふゆ]は [さむ][くて]、ゆきが たくさん ふります。", "El invierno es frío y nieva mucho."],
    ["[ラーメン]は [たか][い][です]が、[おいし][い][です]。", "El ramen es caro, pero está rico."],
    ["[おいし][い][です]から、よく たべます。", "Como está rico, lo como a menudo."],
    ["[ラーメン]も [ゆうめい][です]。", "El ramen también es famoso."],
    ["やまださんは めが [ちゃいろ][です]。", "Yamada tiene los ojos marrones."],
    ["みみが [おおき][い][です]。", "Tengo las orejas grandes."],
    ["つきが [まる][い][です]。", "La luna es redonda (ahora está llena)."],
    ["そらが [あお][い][です]。", "El cielo es azul (ahora)."],
    ["Aさんは せが [たか][い][です]。", "A es alto."],
    ["あしが [いた][くない][です]。", "No me duelen los pies."],
    ["さかなが [だいすき][です]。", "Me encanta el pescado."],
    ["くがつの つきは とても [きれい][です]。", "La luna de septiembre es muy bonita."],
    ["あの[こ]は [かしこ][い][です]。", "Aquel niño es inteligente."],
    ["[つき]は [まる][い][です]。", "La luna es circular."]
  ];
  // Convierte una frase de clase en ejercicio: las piezas usadas son las de los huecos
  const deClase = ([frase, es]) => crear(es, frase, [...frase.matchAll(/\[(.+?)\]/g)].map((m) => m[1]));

  // ---------- Lo único que se "publica" ----------
  // tipo: "simples", "union", "sustantivo", "clase" (todas las frases de clase, en orden aleatorio)
  //       o "mezcla" (las tres plantillas, con más peso en las sencillas, y frases de clase)
  // permitidos (opcional): conjunto (Set) con los adjetivos en japonés que se pueden usar. Sin él, se usan todos.
  // Devuelve una lista vacía si no hay ninguno permitido.
  function generarAdjetivos(cantidad, tipo = "mezcla", permitidos = null) {
    const vale = (a) => !permitidos || permitidos.has(a.jp);
    I = ADJ_I.filter(vale); NA = ADJ_NA.filter(vale); TODOS = [...I, ...NA];
    if (tipo === "clase") return mezclar(FRASES_CLASE).map(deClase); // todas, aunque haya adjetivos desmarcados
    if (!TODOS.length) return [];
    let plantillas = { simples: [sencilla], union: [unir], sustantivo: [antes], mezcla: [sencilla, sencilla, unir, antes, () => deClase(azar(FRASES_CLASE))] }[tipo] || [sencilla, unir, antes];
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
