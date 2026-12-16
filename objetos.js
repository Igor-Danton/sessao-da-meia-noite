/* Os objetos espalhados pelos fundos: cada um lembra um filme, livro, música, série ou jogo da Mih.
   Todos os desenhos são originais. Usa o script.js, que carrega antes.
   Para mudar o que aparece em cada parte, mexa na lista LUGARES_OBJETOS, no fim do arquivo. */

(() => {
  // Três jeitos de desenhar, num quadro de 100 por 100: cheio, traço e bolinha.
  const f = (cor, d, extra = "") => `<path fill="var(--${cor})" d="${d}"${extra}/>`;
  const t = (cor, grossura, d) => `<path fill="none" stroke="var(--${cor})" stroke-width="${grossura}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
  const b = (cor, x, y, r, ry = r) => `<ellipse fill="var(--${cor})" cx="${x}" cy="${y}" rx="${r}" ry="${ry}"/>`;
  const texto = (cor, x, y, tam, frase, fonte = "serifa") => `<text x="${x}" y="${y}" text-anchor="middle" fill="var(--${cor})" font-family="var(--${fonte})" font-weight="${fonte === "mao" ? 700 : 900}" font-size="${tam}">${frase}</text>`;
  const volta = (quantos, desenho) => Array.from({ length: quantos }, (_, i) => `<g transform="rotate(${(360 / quantos) * i} 50 50)">${desenho}</g>`).join("");

  const OBJETOS = {
    /* Cinema */
    claquete: f("tinta", "M10 42h80v46q0 4-4 4H14q-4 0-4-4Z") + f("tinta", "M9 36 84 14l4 13L13 49Z") + f("papel", "m22 32 11-3 3 13-10 3ZM46 25l11-3 4 13-11 3ZM70 18l10-3 4 13-11 3Z") + f("papel", "M10 42h14l-5 11h-9ZM40 42h14l-5 11H35ZM70 42h14l-5 11H65Z") + t("papel", 2.5, "M18 65h30M18 77h44M62 65h20"),
    oculos3d: f("tinta", "M6 34h88l3 10-5 2v20q0 5-5 5H62q-4 0-6-5l-3-8h-6l-3 8q-2 5-6 5H13q-5 0-5-5V46l-5-2Z") + f("teia", "M15 43h26v13l-4 8H15Z") + f("mar", "M59 43h26v21H63l-4-8Z"),
    pipoca: [[26, 30], [40, 22], [55, 25], [70, 21], [78, 33], [34, 36], [50, 34], [64, 35]].map(([x, y], i) => b(i % 3 ? "papel" : "dourado", x, y, 10)).join("") + f("papel", "M16 38h68l-9 56H25Z") + f("teia", "M16 38h13l5 56h-9ZM43 38h14l-3 56h-8ZM71 38h13l-9 56h-9Z"),
    rolo: b("tinta", 50, 46, 38) + b("areia-3", 50, 46, 32) + b("tinta", 50, 46, 26) + volta(5, b("papel", 50, 31, 7)).replaceAll("50 50", "50 46") + b("papel", 50, 46, 4) + t("tinta", 9, "M52 84q20 0 42 6") + t("papel", 2, "M58 84h1M67 85h1M76 86h1M85 88h1"),
    camera: b("tinta", 30, 26, 17) + b("tinta", 62, 24, 20) + b("areia-2", 30, 26, 7) + b("areia-2", 62, 24, 8) + f("tinta", "M14 42h58q5 0 5 5v30q0 5-5 5H14q-5 0-5-5V47q0-5 5-5Z") + f("tinta", "m77 56 17-10v32L77 68Z") + b("mar", 28, 62, 9) + t("papel", 3, "M46 56h20M46 67h14"),
    cadeira: t("areia-3", 5, "M24 54 76 94M76 54 24 94M24 94V20M76 94V20") + f("tinta", "M20 20h60v18H20ZM18 52h64v9H18Z") + texto("papel", 50, 34, 14, "MIH"),

    /* As Branquelas */
    sacola: f("rosa-fundo", "M16 34h50l5 58H11Z") + t("tinta", 3.5, "M28 42V26q0-12 13-12t13 12v16") + f("papel", "M44 48h40l5 44H39Z") + t("tinta", 3, "M54 55V44q0-9 10-9t10 9v11") + f("brasa", "M64 81c-14-9-9-18 0-11 9-7 14 2 0 11Z"),
    oculosSol: f("tinta", "M4 38q22-8 42 0 4 2 8 0 20-8 42 0l-3 12q-2 18-20 18-16 0-18-16-5-4-10 0-2 16-18 16Q9 68 7 50Z") + t("rosa", 3.5, "M16 46q8-4 16 0M64 46q8-4 16 0"),
    batom: f("tinta", "M30 56h40v38H30Z") + f("dourado", "M35 42h30v16H35Z") + f("teia", "M38 42V20L62 8v34Z") + t("papel", 2.5, "M38 66v20"),
    salto: f("brasa", "M8 30q6-10 15-4 12 30 36 38 22 4 34 12 4 8-4 8H58Q36 78 24 52l-6 38h-5Z") + f("noite", "M15 30q6 0 8 5 10 24 30 31-22-2-35-26Z"),
    nota: t("tinta", 7, "M34 76V22l44-9v54") + f("tinta", "M31 22 81 12v15L31 37Z") + b("tinta", 24, 77, 14, 11) + b("tinta", 68, 68, 14, 11),

    /* Sociedade dos Poetas Mortos */
    livros: f("folha", "M14 72h70v16H14Z") + f("papel", "M76 75h8v10h-8Z") + f("teia", "M20 54h66v18H20Z") + f("papel", "M20 58h8v10h-8Z") + f("cobalto", "M16 38h60v16H16Z") + f("papel", "M68 41h8v10h-8Z") + f("papel", "M24 34q14-8 24 1 10-9 24-1v-14q-14-7-24 1-10-8-24-1Z") + t("tinta", 1.8, "M48 21v14M30 25q6-2 12 1M54 26q6-3 12-1"),
    bola: f("areia-3", "M8 62C10 28 48 6 88 14 96 52 70 88 32 88 18 88 8 76 8 62Z") + t("papel", 4, "M34 64 64 34M36 54l10 10M44 46l10 10M52 38l10 10") + t("papel", 4, "M12 46Q34 58 50 86M60 14Q68 38 88 44"),
    carpe: f("areia-3", "M4 18h92v62H4Z") + f("folha", "M10 24h80v50H10Z") + texto("papel", 50, 47, 20, "Carpe", "mao") + texto("papel", 50, 66, 20, "diem", "mao") + f("papel", "M66 76h14v4H66Z"),
    vela: b("dourado", 50, 22, 20) + f("arrakis", "M50 4q14 18 0 30-14-12 0-30Z") + f("papel", "M38 38h24v42H38Z") + f("papel-sombra", "M38 38q6 18 0 26ZM54 38h8v42h-8Z") + f("areia-3", "M24 80h52q-2 12-14 12H38q-12 0-14-12Z") + t("areia-3", 5, "M76 83q14-2 10 8h-12"),

    /* Esposa de Mentirinha */
    coco: t("teia", 5, "M60 40 74 6h14") + b("areia-3", 48, 62, 36, 32) + b("papel", 48, 45, 29, 13) + b("flor-5", 48, 46, 21, 8) + volta(5, b("rosa-fundo", 50, 41, 6, 9)).replace(/^/, `<g transform="translate(-26 8) scale(.9)">`) + b("amarelo", 50, 50, 4) + "</g>",
    abacaxi: f("folha", "M50 40Q26 34 24 14q14 4 20 14Q40 12 50 2q10 10 6 26 6-10 20-14-2 20-26 26Z") + b("amarelo", 50, 66, 24, 30) + t("areia-2", 3, "M32 50 66 90M28 64 56 94M42 40 74 74M68 50 34 90M72 64 44 94M58 40 26 74"),
    bolaPraia: b("papel", 50, 50, 42) + f("teia", "M50 50 50 8A42 42 0 0 1 86 29Z") + f("amarelo", "M50 50 86 71A42 42 0 0 1 50 92Z") + f("cobalto", "M50 50 14 71A42 42 0 0 1 14 29Z") + b("papel", 50, 50, 7),
    aviao: f("papel", "M6 46q4-8 18-8h44q22 0 28 12-8 10-30 10H26Q10 60 6 46Z") + f("brasa", "M8 44 2 20h12l14 20ZM46 52 30 86h12l26-32Z") + f("papel-sombra", "M48 40 40 16h9l18 24Z") + [32, 42, 52, 62].map((x) => b("cobalto", x, 46, 2.6)).join("") + f("cobalto", "M76 42q10 0 14 6H78Z"),
    chinelo: f("brasa", "M24 10q18-4 20 18 0 16-3 30-3 34-16 34T10 60Q6 14 24 10Z") + f("brasa", "M76 14q18 4 14 50-1 30-15 30T58 62Q54 46 56 32 58 10 76 14Z") + t("papel", 5, "M14 48q4-18 14-24 10 10 12 26M62 52q2-16 12-26 12 10 14 26"),

    /* Harry Potter */
    oculosRedondos: t("dourado", 5, "M44 50q6-7 12 0M9 46 2 38M91 46l7-8") + b("claro-fraco", 26, 52, 18) + b("claro-fraco", 74, 52, 18) + t("dourado", 5, "M8 52a18 18 0 1 0 36 0 18 18 0 1 0-36 0M56 52a18 18 0 1 0 36 0 18 18 0 1 0-36 0") + f("dourado", "m52 6-12 18h8l-4 14 14-19h-8l6-13Z"),
    pomo: f("papel", "M42 46Q22 14 2 22q2 10 12 12-6 4-4 10 8 2 14-1-2 6 2 9 10-1 16-6ZM58 46Q78 14 98 22q-2 10-12 12 6 4 4 10-8 2-14-1 2 6-2 9-10-1-16-6Z") + b("dourado", 50, 56, 17) + t("areia-3", 2, "M34 53q16 8 32 0M42 41q-6 16 2 31M58 41q6 16-2 31"),
    vassoura: t("areia-2", 5, "M62 40 96 6") + f("dourado", "M60 32 70 42Q62 62 40 76 22 90 4 96 10 78 24 60 40 40 60 32Z") + t("areia-3", 2.5, "M56 42Q36 60 14 88M62 46Q44 68 22 84M50 42Q30 56 12 78") + t("teia", 5, "m55 36 12 12"),
    chapeuBruxo: f("areia-3", "M2 80q16-14 28-12 6-32 22-50 14-14 28-6-10 4-10 12 8 24 4 44 14-2 24 12Q50 98 2 80Z") + t("garganta", 3, "M34 54q12 6 30 2M40 42q8 4 20 1M46 30q6 2 12 0") + f("garganta", "M36 60q16 10 36 0-2 10-16 11t-20-11Z"),
    coruja: b("papel", 50, 56, 28, 36) + f("papel", "M26 34 24 12l18 12ZM74 34l2-22-18 12Z") + b("dourado", 39, 40, 10) + b("dourado", 61, 40, 10) + b("noite", 39, 40, 5) + b("noite", 61, 40, 5) + f("arrakis", "m50 45 5 8-5 6-5-6Z") + t("papel-sombra", 3, "M38 66q4 5 8 0M54 66q4 5 8 0M44 76q6 6 12 0") + f("papel-sombra", "M24 48q-12 22 6 38 4-20-6-38ZM76 48q12 22-6 38-4-20 6-38Z") + f("arrakis", "M36 90h10v5H36ZM54 90h10v5H54Z"),
    castelo: f("flor-fundo", "M8 94V56h12V36l8-18 8 18v12h8V22l8-20 8 20v30h8V40l8-16 8 16v20h8v34Z") + f("dourado", "M25 44h6v9h-6ZM49 30h6v10h-6ZM49 50h6v10h-6ZM73 48h6v9h-6ZM30 70h6v10h-6ZM66 70h6v10h-6Z") + f("noite", "M44 94V80q8-10 16 0v14Z"),

    /* Multiverso: quadrinhos */
    pow: f("noite", "m50 2 9 18 17-12-1 20 22-2-13 18 14 13-19 6 6 20-20-6-6 19-13-15-15 13-3-19-21 5 9-19L1 53l17-11L6 24l21 2 2-20 14 14Z") + f("amarelo", "m50 13 6 15 13-8-1 15 15-1-9 12 9 9-13 4 4 13-14-4-5 13-9-11-11 9-2-13-14 3 6-13-11-6 12-8-8-12 14 1 2-13 10 9Z") + texto("teia", 50, 57, 19, "POW"),
    thwip: f("noite", "M8 18h84q6 0 6 6v36q0 6-6 6H50L28 90l4-24H8q-6 0-6-6V24q0-6 6-6Z") + f("papel", "M10 23h80q3 0 3 3v32q0 3-3 3H48L35 76l2-15H10q-3 0-3-3V26q0-3 3-3Z") + texto("cobalto", 50, 49, 18, "THWIP"),
    maquina: f("noite", "M6 30h20l6-12h28l6 12h28q4 0 4 4v46q0 4-4 4H6q-4 0-4-4V34q0-4 4-4Z") + f("mar", "M2 42h96v10H2Z") + b("papel", 46, 56, 23) + b("noite", 46, 56, 18) + b("cobalto", 46, 56, 11) + b("papel", 41, 51, 4) + f("amarelo", "M74 32h14v7H74Z"),
    martelo: f("papel-sombra", "M14 12h72l8 10v20l-8 10H14L6 42V22Z") + f("noite", "M14 12h72l3 4H11ZM14 52h72l3-4H11Z") + f("areia-3", "M42 52h16v34H42Z") + t("garganta", 3, "M42 60l16 6M42 70l16 6") + b("noite", 50, 91, 8, 6),
    joias: [["teia", 18, 30], ["amarelo", 50, 16], ["mar", 82, 30], ["folha-clara", 18, 70], ["arrakis", 50, 84], ["flor-3", 82, 70]].map(([cor, x, y]) => f("noite", `M${x} ${y - 17}l14 8v18l-14 8-14-8v-18Z`) + f(cor, `M${x} ${y - 13}l10.500 6v14l-10.500 6-10.500-6v-14Z`) + f("claro-fraco", `M${x} ${y - 13}l10.500 6-10.500 7-10.500-7Z`)).join(""),

    /* Rolo de fotos */
    instantanea: f("papel", "M12 14h76q6 0 6 6v46H6V20q0-6 6-6Z") + f("papel-sombra", "M4 62h92v22q0 6-6 6H10q-6 0-6-6Z") + b("tinta", 50, 42, 20) + b("cobalto", 50, 42, 12) + b("papel", 45, 37, 4) + f("tinta", "M72 20h16v12H72ZM16 72h68v6H16Z") + f("arrakis", "M12 20h10v10H12Z"),
    negativo: f("noite", "M2 24q24-14 48 0t48 0v50q-24 14-48 0t-48 0Z") + [10, 40, 70].map((x, i) => f(["arrakis", "mar", "amarelo"][i], `M${x} ${[31, 34, 42][i]}h20v28h-20Z`)).join("") + t("papel", 3, "M8 27h1M20 24h1M32 25h1M44 28h1M56 33h1M68 35h1M80 34h1M91 31h1M8 71h1M20 69h1M32 70h1M44 73h1M56 79h1M68 81h1M80 80h1M91 77h1"),
    gorro: f("teia", "M14 70Q20 18 58 16q28 2 30 38-8-12-18-12 10 14 12 28Z") + f("papel", "M12 66h72q8 0 8 9t-8 9H12q-8 0-8-9t8-9Z") + b("papel", 88, 60, 10),
    osso: f("papel", "M22 34q-2-14 10-14 8 0 10 8l0 6 24 24 6 0q10 2 10 10 0 12-14 10 2 14-10 14-10 0-10-10l0-6-24-24-6 0q-10-2-10-10 0-12 14-8Z"),
    pegada: b("azul", 50, 68, 24, 20) + b("azul", 20, 44, 10, 13) + b("azul", 40, 24, 10, 14) + b("azul", 62, 24, 10, 14) + b("azul", 82, 44, 10, 13),

    /* Arrakis */
    ornitoptero: `<g class="asas">${f("claro-fraco", "M46 40Q24 2 2 8q14 26 44 34ZM58 40Q80 2 98 8 88 34 58 42Z")}${f("claro-fraco", "M46 44Q20 34 6 44q20 12 40 4ZM58 44q22-10 38 0-18 12-38 4Z")}</g>` + f("garganta", "M30 46q10-14 30-10 10 2 14 10l22 8-22 4q-10 8-26 6-14-4-18-18Z") + f("arrakis", "M34 46q6-8 18-8l-2 10Z") + t("garganta", 2.5, "M44 60l-6 10M60 60l6 10"),
    lua: b("areia-1", 50, 50, 36) + b("areia-2", 38, 40, 7) + b("areia-2", 62, 56, 10) + b("areia-2", 44, 68, 5),

    /* Estante: livros, mangá, música, série e jogos */
    vigia: f("tinta", "M8 22h64l16 14v22H8Z") + b("papel", 78, 47, 13) + b("teia", 78, 47, 8) + b("noite", 78, 47, 4) + t("tinta", 7, "M28 58v18H8M8 64v24") + b("teia", 20, 33, 3.500),
    ampulheta: f("areia-3", "M18 6h64v10H18ZM18 84h64v10H18Z") + f("papel", "M26 16h48q0 20-18 34 18 14 18 34H26q0-20 18-34-18-14-18-34Z") + f("arrakis", "M33 28h34q-4 12-17 21-13-9-17-21ZM30 84q4-16 20-20 16 4 20 20Z") + t("arrakis", 2.500, "M50 48v20"),
    maquinaEscrever: f("papel", "M28 4h44v40H28Z") + t("tinta", 2.500, "M36 14h28M36 22h28M36 30h16") + f("tinta", "M12 38h76v12H12Z") + f("teia", "M16 48h68l12 42H4Z") + [0, 1, 2].map((l) => [0, 1, 2, 3, 4, 5].map((c) => b("papel", 24 + c * 10.400 - l, 59 + l * 10, 3.300)).join("")).join(""),
    onigiri: f("papel", "M50 12q10 0 16 12l22 42q6 20-14 22H26Q6 86 12 66l22-42q6-12 16-12Z") + f("tinta", "M34 60h32v28H34Z") + b("tinta", 40, 44, 3) + b("tinta", 60, 44, 3) + t("tinta", 2.500, "M46 50q4 4 8 0") + b("rosa-fundo", 33, 50, 4, 3) + b("rosa-fundo", 67, 50, 4, 3),
    fone: t("tinta", 8, "M14 62V52a36 36 0 0 1 72 0v10") + f("brasa", "M6 56h14q6 0 6 6v20q0 6-6 6H12q-8-2-8-16T6 56ZM94 56H80q-6 0-6 6v20q0 6 6 6h8q8-2 8-16T94 56Z"),
    bumerangue: f("tinta", "M50 40l5-8 4 9Q78 24 98 34 84 40 84 58q-14-8-20 2-6-6-14 12-8-18-14-12-6-10-20-2Q16 40 2 34q20-10 39 7l4-9Z"),
    varinha: t("areia-3", 7, "M10 92 62 38") + t("garganta", 9, "M10 92 26 75") + f("papel", "m74 4 5 17 17 5-17 5-5 17-5-17-17-5 17-5Z") + f("papel", "m92 56 2 7 6 2-6 2-2 7-2-7-6-2 6-2ZM42 10l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z"),
    patins: f("papel", "M20 8h30v30q20 4 34 14 6 4 6 16H14q0-20 6-28Z") + f("brasa", "M14 62h76v8H14ZM20 8h30v8H20Z") + t("brasa", 3, "M42 26h10M42 34h12") + f("tinta", "M22 70h60v5H22Z") + b("mar", 28, 83, 10) + b("mar", 74, 83, 10) + b("papel", 28, 83, 4) + b("papel", 74, 83, 4),
    controle: f("tinta", "M26 28h48q20 0 24 34 2 22-10 22-8 0-20-18H32Q20 84 12 84 0 84 2 62q4-34 24-34Z") + t("papel", 6, "M28 38v14M21 45h14") + b("teia", 74, 38, 4.500) + b("amarelo", 82, 46, 4.500) + b("mar", 66, 46, 4.500) + b("folha-clara", 74, 54, 4.500),
    picareta: f("mar", "M14 10h44v10h14v10h10v14h8v44H78V52H68V42H58V32H48V22H14Z") + f("areia-3", "M48 40h12v12H48ZM36 52h12v12H36ZM24 64h12v12H24ZM12 76h12v12H12Z"),

    /* Efeitos especiais */
    arco: t("dourado", 6, "M24 6Q92 12 86 78") + t("papel", 2, "M24 6Q40 50 86 78") + t("papel", 4, "M8 92 78 22") + f("arrakis", "m90 10-6 20-14-14ZM4 96l4-16 12 12Z"),
    chapeuCowboy: f("areia-3", "M2 58q10 4 22 2Q28 18 42 18q8 6 16 0 14 0 18 42 12 2 22-2-10 24-48 24T2 58Z") + f("teia", "M25 54q25 10 50 0l1 8q-26 10-52 0Z") + t("papel", 2, "M8 63q14 14 42 14t42-14"),
    luva: f("papel", "M30 94V66L14 46q-4-8 4-10l14 12V14q0-7 6-7t6 7v22-28q0-7 6-7t6 7v28-24q0-6 6-6t6 6v28-16q0-6 5-6t5 6v38q0 12-8 22v8Z") + f("dourado", "M30 80h40v5H30Z") + [[40, 60], [54, 52], [62, 66], [46, 72], [38, 30], [50, 24], [62, 30]].map(([x, y]) => f("flor-2", `m${x} ${y - 4} 1.500 3 3 1-3 1-1.500 3-1.500-3-3-1 3-1Z`)).join(""),
    parafuso: f("pele-sombra", "M16 8h68v22H16Z") + f("pele-morta", "M16 8h20v22H16ZM64 8h20v22H64Z") + f("pele-sombra", "M36 30h28v52l-14 14-14-14Z") + t("noite", 4, "M36 42l28-6M36 54l28-6M36 66l28-6M36 78l28-6"),
    torre: f("papel", "M47 2h6l3 34h-12ZM40 38h20v6H40ZM42 44h16l8 24H34ZM30 68h40v6H30ZM32 74h36l14 22H66q-4-14-16-14T34 96H18Z") + t("cobalto", 2, "M46 48l8 8M54 48l-8 8M42 60l14 6M58 60l-14 6"),
    concha: f("rosa", "M50 88 8 48Q4 22 24 22 30 8 50 10q20-2 26 12 20 0 16 26Z") + t("rosa-fundo", 3, "M50 86 22 28M50 86 36 16M50 86V12M50 86 64 16M50 86 78 28") + f("rosa-fundo", "M36 84h28l-6 10H42Z"),
    capacete: f("teia", "M10 60Q8 14 52 12q38 2 40 46l-2 24q-2 6-8 6H34L22 74Q10 72 10 60Z") + f("noite", "M40 34h48q4 12 3 24H48q-12-6-8-24Z") + t("mar", 4, "M50 42h24") + f("papel", "M14 44Q22 16 50 13l4 8Q30 24 24 50Z"),
    fita: f("papel", "M6 20h88q4 0 4 4v52q0 4-4 4H6q-4 0-4-4V24q0-4 4-4Z") + f("arrakis", "M10 28h80v34H10Z") + f("papel", "M16 32h68v8H16Z") + f("noite", "M24 44h52v14H24Z") + b("papel", 32, 51, 6) + b("papel", 68, 51, 6) + f("noite", "M26 80l5-12h38l5 12Z") + texto("noite", 50, 39, 7.500, "para a Mih", "mao"),
    capa: f("teia", "M22 10q28 12 56 0l4 10q6 40 16 64-14 10-24 2-10 10-24 2-14 8-24-2-12 8-24-2 12-30 16-64Z") + t("teia-escura", 3, "M34 24Q30 60 26 84M50 26v60M66 24q4 36 8 60") + f("amarelo", "M18 8q32 14 64 0v8q-32 14-64 0Z"),

    /* Não saia ainda e pedido */
    urso: b("areia-3", 24, 24, 13) + b("areia-3", 76, 24, 13) + b("rosa", 24, 24, 6) + b("rosa", 76, 24, 6) + b("areia-3", 50, 50, 38, 35) + b("areia-1", 50, 62, 17, 13) + b("noite", 35, 44, 4.500) + b("noite", 65, 44, 4.500) + b("noite", 50, 56, 6, 4.500) + t("noite", 3, "M50 60v5q-7 6-11 0M50 65q7 6 11 0"),
    poltrona: f("teia", "M22 14q28-12 56 0v46H22Z") + f("teia-escura", "M8 44q12-6 16 4v22h52V48q4-10 16-4v42H8Z") + f("heroi", "M24 60h52v16H24Z") + f("areia-3", "M16 86h8v10h-8ZM76 86h8v10h-8Z"),
    balao1: f("heroi", "M50 4q32 0 32 34 0 26-28 38l5 7H41l5-7Q18 64 18 38 18 4 50 4Z") + t("papel-sombra", 2, "M50 83q-8 8 0 15") + texto("papel", 50, 54, 40, "1"),
    balao7: f("cobalto", "M50 4q32 0 32 34 0 26-28 38l5 7H41l5-7Q18 64 18 38 18 4 50 4Z") + t("papel-sombra", 2, "M50 83q8 8 0 15") + texto("papel", 50, 54, 40, "7"),
    presente: f("flor-1", "M12 42h76v50H12Z") + f("flor-2", "M6 28h88v16H6Z") + f("amarelo", "M43 28h14v64H43Z") + t("amarelo", 6, "M50 27Q24 24 28 12 36 4 50 27 64 4 72 12 76 24 50 27"),
    chapeuFesta: f("mar", "M50 14 82 88Q50 98 18 88Z") + t("papel", 5, "M40 38q12 8 20 0M32 56q20 12 36 0M25 73q26 14 50 0") + b("amarelo", 50, 12, 9),
  };

  /* Onde cada um fica. x em % da largura; y em rem, do topo (positivo) ou do fim (negativo) da parte.
     Cada linha: [nome, computador: [x, y, tamanho, giro], celular: [x, y, tamanho, giro]]. Sem um deles, não aparece ali. */
  const LUGARES_OBJETOS = {
    ".review-secao": [
      ["claquete", [4, 12, 9, -12], [6, 1.6, 3.9, -10]], ["pipoca", [84, 16, 10, 8], [76, 1.4, 4.4, 9]], ["oculos3d", [86, 48, 10, -14], [40, 1.8, 4.2, 6]],
      ["rolo", [4, 46, 10, 8], null], ["camera", [5, 82, 10, -6], [6, -3.6, 4, -6]], ["cadeira", [85, 84, 10, 6], [76, -4, 4.4, 7]], ["pipoca", [4, -14, 8, -10], null], ["claquete", [86, -13, 8, 12], [41, -3.2, 3.8, 10]],
    ],
    ".fav-branquelas": [["oculosSol", [4, 5, 9, -10], [4, 1.6, 5.2, -12]], ["sacola", [34, 4, 8, 10], [78, 1.4, 4.4, 8]], ["nota", [44, -18, 6, 10], [44, 1.8, 3.2, 10]], ["salto", [5, -13, 8, -8], [84, -13.500, 4, 12]], ["batom", [88, 8, 7, 16], null], ["nota", [90, -18, 5, -12], null]],
    ".fav-poetas": [["livros", [4, 4, 9, -5], [4, 1.4, 4.6, -6]], ["carpe", [33, 5, 10, 7], [38, 1.2, 5.4, 4]], ["bola", [5, -8, 8, 10], [80, 1.6, 4.2, 12]], ["vela", [40, -16, 7, -3], [84, -11, 3.6, 0]], ["livros", [89, -14, 7, 6], null]],
    ".fav-esposa": [["coco", [4, 4, 9, -8], [4, 1.2, 4.6, -8]], ["aviao", [32, 5, 11, -8], [38, 1.4, 5.2, -8]], ["abacaxi", [88, 7, 8, 12], [82, 1.2, 4.2, 10]], ["bolaPraia", [5, -11, 8, 14], [80, -11.5, 4, 14]], ["chinelo", [42, -13, 7, 18], null]],
    ".fav-potter": [["pomo", [34, 7, 8, -10], [38, 12.500, 3.600, -8]], ["chapeuBruxo", [4, 4, 9, -8], null], ["coruja", [88, 5, 8, 6], null], ["vassoura", [38, -17, 10, 6], [82, -15.500, 4.2, 4]], ["oculosRedondos", [4, -7, 9, -8], null], ["castelo", [86, -19, 11, 0], null]],
    ".herois": [["pow", [84, 3, 10, 10], [40, 1.4, 5, -8]], ["thwip", [43, -5.500, 9, -8], [66, -9.500, 6.4, 8]], ["martelo", [91, -20, 7, 24], [78, -3, 4.2, 20]], ["maquina", [1.500, 2, 7, -10], null], ["joias", [72, -5.500, 7, 0], null]],
    ".fotos": [["instantanea", [65, 5, 9, -8], [6, 1.2, 4.4, -8]], ["gorro", [80, 4, 8, 10], [40, 1.4, 4.2, 8]], ["negativo", [38, -4, 10, 6], [72, 1, 5.2, 8]], ["osso", [5, -9, 6, -10], [6, -9.500, 3.8, 0]], ["pegada", [74, -9, 6, 14], [76, -9.500, 3.8, 16]], ["pipoca", [90, -10, 7, 8], null]],
    ".arrakis": [["ornitoptero", [72, 5, 11, -6], [62, 1.2, 6.4, -6]], ["ornitoptero", [56, 14, 5, -4], [36, 2.4, 3, -4]], ["lua", [90, 4, 5, 0], null]],
    ".estante": [["vigia", [57, 3, 7, 6], [4, 1.4, 4, -4]], ["ampulheta", [68, 6, 7, 10], [32, 1.2, 4, 10]], ["maquinaEscrever", [78, 4, 10, -6], [56, 1.2, 4.6, -6]], ["fone", [90, 13, 7, 12], [81, 1.4, 4.2, 10]], ["onigiri", [3, 2, 6, -12], null], ["varinha", [92, -11, 7, 6], null], ["controle", [2, -10, 7.500, -14], null], ["patins", [70, 18, 7, 8], null], ["picareta", [56, 16, 6, -8], null]],
    ".sala-efeitos": [["chapeuCowboy", [75, 2, 8, 10], [4, 1.4, 4.6, -8]], ["torre", [88, 3, 9, 6], [78, 5.500, 5, 8]], ["arco", [88, 16, 8, 8], [32, 1.2, 4.2, 6]], ["fita", [60, 13.500, 8, -10], [56, 1.4, 4.8, -8]], ["luva", [3, 1.500, 6, -12], [80, 1.200, 3.8, 12]], ["capacete", [1, -14, 6.500, -8], [8, -2.400, 4.2, -8]], ["capa", [91.500, -15, 6.500, 8], [76, -2.400, 4.2, 8]], ["concha", [40, -8, 6, 10], [42, -2, 4, 10]], ["parafuso", [77, 13.500, 5, 24], null]],
    ".pos": [["poltrona", [32, -3.500, 8, 0], [6, 1.600, 4.4, 0]], ["poltrona", [22, -3.500, 8, 0], [31, 1.600, 4.4, 0]], ["poltrona", [12, -3.500, 8, 0], [56, 1.600, 4.4, 0]], ["urso", [88, 8, 8, 10], [80, 5.800, 4.6, 10]], ["urso", [4, 5, 7, -12], null]],
    ".pedido": [["balao1", [1.500, 8, 10, -8], [3, 1.200, 5.4, -10]], ["balao7", [9, 4, 10, 7], [15, 2.400, 5.4, 8]], ["presente", [82, 24, 9, 8], [78, -1.200, 4.2, 8]], ["chapeuFesta", [84, 7, 9, 12], [78, 1.400, 4.6, 14]], ["pomo", [72, 14, 5, -6], null], ["presente", [8, 30, 7, -8], [8, -1.200, 4, -8]]],
  };

  function espalhar(seletor, lista) {
    const cena = document.querySelector(seletor);
    const camada = document.createElement("div");
    camada.className = "enfeites";
    camada.setAttribute("aria-hidden", "true");
    camada.innerHTML = lista.map(([nome, computador, celular], i) => {
      const lugar = (prefixo, dados) => (dados ? `--${prefixo}x:${dados[0]}%;--${prefixo}y:${Math.abs(dados[1])}rem;--${prefixo}t:${dados[2]}rem;--${prefixo}g:${dados[3]}deg;` : "");
      const classes = ["enfeite", !computador && "so-celular", !celular && "so-computador", computador?.[1] < 0 && "embaixo-c", celular?.[1] < 0 && "embaixo-m"].filter(Boolean).join(" ");
      return `<span class="${classes}" style="${lugar("c", computador)}${lugar("m", celular)}--ritmo:${3.4 + ((i * 1.7) % 2.6)}s;--atraso:${-i * 1.3}s"><svg viewBox="0 0 100 100">${OBJETOS[nome]}</svg></span>`;
    }).join("");
    const sol = cena.querySelector(":scope > .sol");
    if (sol) sol.after(camada);
    else cena.prepend(camada);
    new IntersectionObserver(([e]) => camada.classList.toggle("parado", !e.isIntersecting)).observe(camada);

    // Um segredo: tocar num objeto faz ele dar uma cambalhota.
    cena.addEventListener("click", (e) => {
      if (calmo || e.target.closest("button, a, input, textarea, video")) return;
      const desenho = document.elementsFromPoint(e.clientX, e.clientY).find((el) => camada.contains(el))?.closest("svg");
      if (!desenho) return;
      gsap.fromTo(desenho, { rotation: 0, y: 0 }, { keyframes: { y: [0, -34, 0], rotation: [0, 200, 360] }, duration: 0.8, ease: "power1.inOut", clearProps: "transform", overwrite: true });
    });
    if (calmo) return;
    const objetos = [...camada.children];
    gsap.from(objetos, { scale: 0, duration: 0.8, stagger: 0.07, ease: "back.out(2)", scrollTrigger: { trigger: cena, start: "top 70%" } });
    objetos.forEach((el, i) => gsap.fromTo(el, { y: 18 + (i % 3) * 14 }, { y: -18 - (i % 3) * 14, ease: "none", scrollTrigger: { trigger: cena, start: "top bottom", end: "bottom top", scrub: true } }));
  }
  Object.entries(LUGARES_OBJETOS).forEach(([seletor, lista]) => espalhar(seletor, lista));
})();
