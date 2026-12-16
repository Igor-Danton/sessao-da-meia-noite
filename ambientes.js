/* O cenário da trilha: cada música tem o seu, desenhado a partir da capa do disco.
   Usa o script.js, que carrega antes. Os cenários estão na mesma ordem da lista MUSICAS. */

const ambientes = (() => {
  const VOLTA = Math.PI * 2;
  const acaso = (n) => { // sempre o mesmo número para o mesmo n, entre 0 e 1
    const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const resto = (v, total) => ((v % total) + total) % total;
  const CHAO = 96; // espaço da caixinha de música, embaixo

  /* ---------- Peças usadas em mais de um cenário ---------- */

  function ceu(ctx, w, h, tintas) {
    const fundo = ctx.createLinearGradient(0, 0, 0, h);
    tintas.forEach((tinta, i) => fundo.addColorStop(i / (tintas.length - 1), tinta));
    ctx.fillStyle = fundo;
    ctx.fillRect(0, 0, w, h);
  }
  function bola(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, VOLTA);
    ctx.fill();
  }
  function clarao(ctx, x, y, r, tinta, opaco = 1) {
    const luz = ctx.createRadialGradient(x, y, 0, x, y, r);
    luz.addColorStop(0, tinta);
    luz.addColorStop(1, `${tinta}00`);
    ctx.save();
    ctx.globalAlpha *= opaco;
    ctx.fillStyle = luz;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }
  function forma(ctx, d, tinta, grossura) {
    const caminho = new Path2D(d);
    if (grossura) {
      ctx.lineWidth = grossura;
      ctx.strokeStyle = tinta;
      ctx.stroke(caminho);
    } else {
      ctx.fillStyle = tinta;
      ctx.fill(caminho);
    }
  }
  function em(ctx, x, y, tam, giro, desenhar) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(giro);
    ctx.scale(tam, tam);
    desenhar();
    ctx.restore();
  }
  // Coisas que caem ou sobem sem parar. Devolve a posição de cada uma conforme o tempo.
  function chuvinha(quantas, t, w, h, { vy, vx = 0, balanco = 0, semente = 0 }, desenhar) {
    for (let i = 0; i < quantas; i++) {
      const n = i + semente * 100;
      const ritmo = 0.6 + acaso(n + 0.3) * 0.8;
      const y = resto(acaso(n) * (h + 80) + t * vy * ritmo, h + 80) - 40;
      const x = resto(acaso(n + 0.7) * (w + 80) + t * vx * ritmo + Math.sin(t * 0.9 + n) * balanco, w + 80) - 40;
      desenhar(x, y, n, ritmo);
    }
  }
  const coracao = "M0 8C-22-8-12-24 0-12 12-24 22-8 0 8Z";

  function casal(ctx, x, y, tam, t, { dele, calca, dela, saia, pele, peleDela, colado }) {
    const passo = Math.sin(t * (colado ? 1.1 : 5));
    const salto = colado ? 0 : Math.abs(Math.cos(t * 5)) * 5;
    em(ctx, x, y, tam, passo * (colado ? 0.05 : 0.07), () => {
      ctx.lineCap = ctx.lineJoin = "round";
      const risco = (d, tinta, g) => forma(ctx, d, tinta, g);
      const abre = colado ? 11 : 24;
      const p = passo * (colado ? 3 : 11);
      // Ele
      risco(`M${-abre}-44L${-abre - 6 - p}-22 ${-abre - 7 - p * 0.6}-1M${-abre}-44L${-abre + 6 + p}-22 ${-abre + 5 + p * 0.8}-1`, calca, 8);
      risco(`M${-abre} ${-50 - salto}V${-70 - salto}`, dele, 20);
      // Ela
      risco(`M${abre}-40L${abre - 3 + p}-18 ${abre - 5 + p}-1M${abre}-40L${abre + 5 - p}-18 ${abre + 7 - p}-1`, peleDela, 5);
      risco(`M${abre} ${-54 - salto}V${-70 - salto}`, dela, 15);
      const roda = passo * (colado ? 3 : 12);
      forma(ctx, `M${abre - 8} ${-56 - salto}Q${abre - 18 + roda}-34 ${abre - 24 + roda * 1.4}-20Q${abre + roda}-${12 - Math.abs(roda) * 0.4} ${abre + 24 + roda * 1.4}-20Q${abre + 17 + roda}-36 ${abre + 8} ${-56 - salto}Z`, saia);
      if (colado) {
        risco(`M${abre}-70Q0-84-12-76`, peleDela, 6);
        risco(`M${-abre}-68Q0-60 ${abre + 4}-54`, dele, 6);
      } else {
        risco(`M${-abre} ${-72 - salto}Q-10 ${-86 - salto} 0 ${-97 - salto}`, dele, 7);
        risco(`M${abre} ${-72 - salto}Q11 ${-86 - salto} 0 ${-97 - salto}`, dela, 6);
        risco(`M${-abre} ${-70 - salto}L${-abre - 20} ${-62 + p}`, dele, 7);
        risco(`M${abre} ${-70 - salto}L${abre + 20} ${-64 - p}`, dela, 6);
      }
      ctx.fillStyle = pele;
      bola(ctx, -abre + (colado ? 3 : 0), -91 - salto, 9.5);
      ctx.fillStyle = peleDela;
      bola(ctx, abre - (colado ? 4 : 0), -88 - salto, 9);
      ctx.fillStyle = "#1A1210";
      ctx.beginPath();
      ctx.arc(-abre + (colado ? 3 : 0), -93 - salto, 10, Math.PI * 0.95, Math.PI * 2.05);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(abre - (colado ? 4 : 0), -90 - salto, 10.5, Math.PI * 1, Math.PI * 2.35);
      ctx.fill();
    });
  }

  function violao(ctx, x, y, tam, giro, { corpo, beira, braco }) {
    em(ctx, x, y, tam, giro, () => {
      forma(ctx, "M-7-40h14l-2-104h-10Z", braco);
      forma(ctx, "M-9-144h18l3-30q-12-8-24 0Z", braco);
      forma(ctx, "M0 62C-42 64-52 22-30 2-18-9-24-20-24-30-22-54 22-54 24-30 24-20 18-9 30 2 52 22 42 64 0 62Z", corpo);
      forma(ctx, "M0 62C-42 64-52 22-30 2-18-9-24-20-24-30-22-54 22-54 24-30 24-20 18-9 30 2 52 22 42 64 0 62Z", beira, 4);
      ctx.fillStyle = "#1A0E08";
      bola(ctx, 0, -10, 11);
      forma(ctx, "M-16 34h32v6h-32z", braco);
      forma(ctx, "M-4-160V36M-1.300-160V36M1.300-160V36M4-160V36", "#FFF6E399", 0.9);
    });
  }

  const onda = (x, w, t, lobulos, fina) => {
    const u = x / w;
    return Math.sin(u * w * fina + t * 5) * Math.abs(Math.sin(u * Math.PI * lobulos + t * 0.12)) ** 1.3;
  };

  /* ---------- 1. Disritmia: roda de samba, colcha de retalhos e varal de luzes ---------- */

  function samba(ctx, t, w, h, fundo, p) {
    ceu(ctx, w, h, [fundo, "#B2450F", "#E8871E"]);
    clarao(ctx, w / 2, h * 0.5, w * 0.7, "#FFC04D", 0.45);
    const TONS = ["#D4380D", "#F2A516", "#1F7A4D", "#3A1A12", "#F6E0B5"];
    const lado = limitar(38, 64, w / 9);
    const linhas = Math.ceil((CHAO + lado * 2.1) / lado);
    for (let l = 0; l < linhas; l++) {
      for (let c = -1; c * lado < w + lado; c++) {
        const n = l * 31 + c;
        const x = c * lado + (l % 2) * lado * 0.5;
        const y = h - (linhas - l) * lado + Math.sin(t * 1.6 + c * 0.5) * 5 * p;
        const tom = Math.floor(acaso(n) * 5);
        ctx.fillStyle = TONS[tom];
        ctx.fillRect(x, y, lado + 1, lado + 8);
        ctx.fillStyle = TONS[(tom + 1 + Math.floor(acaso(n + 9) * 3)) % 5];
        const tipo = Math.floor(acaso(n + 5) * 4);
        const q = lado / 4;
        if (tipo === 0) for (let i = 0; i < 16; i++) { if ((i + (i >> 2)) % 2) ctx.fillRect(x + (i % 4) * q, y + (i >> 2) * q, q, q); }
        if (tipo === 1) for (let i = 0; i < 4; i += 2) ctx.fillRect(x + i * q, y, q, lado);
        if (tipo === 2) for (let i = 0; i < 9; i++) bola(ctx, x + (0.5 + (i % 3)) * (lado / 3), y + (0.5 + Math.floor(i / 3)) * (lado / 3), lado * 0.09);
        if (tipo === 3) {
          ctx.beginPath();
          [[0.5, 0.05], [0.95, 0.5], [0.5, 0.95], [0.05, 0.5]].forEach(([a, b]) => ctx.lineTo(x + a * lado, y + b * lado));
          ctx.fill();
        }
      }
    }
    // Varal de lâmpadas
    for (const [y0, barriga, fase] of [[h * 0.04, h * 0.1, 0], [h * 0.12, h * 0.16, 1.4]]) {
      const ponto = (u) => [u * w, y0 + Math.sin(u * Math.PI) * barriga + Math.sin(t * 1.3 + fase + u * 3) * 5];
      ctx.strokeStyle = "#2B1008";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let u = 0; u <= 1.001; u += 0.05) ctx.lineTo(...ponto(u));
      ctx.stroke();
      const quantas = Math.round(limitar(7, 15, w / 70));
      for (let i = 0; i <= quantas; i++) {
        const [x, y] = ponto(i / quantas);
        const luz = 0.65 + 0.35 * Math.sin(t * 5 + i * 2.1 + fase) * p;
        clarao(ctx, x, y + 11, 34, "#FFD766", luz * 0.6);
        ctx.fillStyle = "#FFF0B8";
        bola(ctx, x, y + 10, 6);
      }
    }
    // Pandeiro e cavaquinho
    const base = h - linhas * lado;
    violao(ctx, w * 0.17, base - 6, limitar(0.75, 1.15, w / 620), -0.28 + Math.sin(t * 3) * 0.06 * p, { corpo: "#C9711F", beira: "#4A1C0C", braco: "#3A160A" });
    em(ctx, w * 0.82, base - 10, limitar(0.8, 1.3, w / 520), Math.sin(t * 9) * 0.16 * p, () => {
      ctx.fillStyle = "#7A2E12";
      bola(ctx, 0, 0, 56);
      ctx.fillStyle = "#F6E0B5";
      bola(ctx, 0, 0, 46);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * VOLTA + 0.3;
        ctx.save();
        ctx.translate(Math.cos(a) * 52, Math.sin(a) * 52);
        ctx.rotate(a + Math.sin(t * 18 + i) * 0.25 * p);
        ctx.fillStyle = "#FFD766";
        ctx.fillRect(-4, -12, 3, 24);
        ctx.fillRect(2, -12, 3, 24);
        ctx.restore();
      }
    });
    chuvinha(14, t, w, base, { vy: -30, balanco: 26, semente: 1 }, (x, y, n, r) => em(ctx, x, y, 0.5 * r, Math.sin(t + n) * 0.4, () => forma(ctx, "M0-18C10-6 18 0 14 9 11 15 4 13 2 8L6 20H-6L-2 8C-4 13-11 15-14 9-18 0-10-6 0-18Z", n % 2 ? "#3A1A12" : "#F2A516")));
  }

  /* ---------- 2. This I Love: beco em sépia, bicicleta com cesto e pétalas de rosa ---------- */

  function beco(ctx, t, w, h, fundo) {
    ceu(ctx, w, h, [fundo, "#6A5D44", "#4A3F2D"]);
    const chao = h - CHAO - h * 0.06;
    for (let i = 0; i < 34; i++) { // manchas do muro
      const x = acaso(i) * w;
      ctx.globalAlpha = 0.07 + acaso(i + 3) * 0.1;
      ctx.fillStyle = i % 2 ? "#1C150B" : "#D8C79C";
      ctx.fillRect(x, acaso(i + 8) * h * 0.4, 2 + acaso(i + 5) * 22, h * (0.1 + acaso(i + 1) * 0.5));
    }
    ctx.globalAlpha = 1;
    clarao(ctx, w * 0.76, h * 0.16, Math.max(w * 0.6, 260), "#FFE3A0", 0.42 + Math.sin(t * 7) * 0.02);
    ctx.fillStyle = "#1E170D";
    ctx.fillRect(w * 0.76 - 2, 0, 4, h * 0.11);
    forma(ctx, `M${w * 0.76 - 30} ${h * 0.14}L${w * 0.76 - 8} ${h * 0.105}h16l22 ${h * 0.035}Z`, "#1E170D");
    const piso = ctx.createLinearGradient(0, chao, 0, h);
    piso.addColorStop(0, "#2B2315");
    piso.addColorStop(1, "#120D07");
    ctx.fillStyle = piso;
    ctx.fillRect(0, chao, w, h - chao);
    // A bicicleta atravessa devagar
    const tam = limitar(1, 1.6, w / 420);
    const anda = t * 34;
    const x = resto(anda + w * 0.45, w + 280 * tam) - 140 * tam;
    const roda = (cx) => {
      ctx.strokeStyle = "#120D07";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, -36, 36, 0, VOLTA);
      ctx.stroke();
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * VOLTA + anda / (36 * tam);
        ctx.moveTo(cx, -36);
        ctx.lineTo(cx + Math.cos(a) * 34, -36 + Math.sin(a) * 34);
      }
      ctx.stroke();
    };
    em(ctx, x, chao + 16, tam, 0, () => {
      ctx.lineCap = ctx.lineJoin = "round";
      roda(-58);
      roda(58);
      forma(ctx, "M-58-36-30-84H30L-4-36H-58M-4-36-32-92M58-36 34-98 50-106M-42-94h20", "#120D07", 5);
      const pedal = anda / (36 * tam) / 1.6;
      forma(ctx, `M${-4 - Math.cos(pedal) * 15} ${-36 - Math.sin(pedal) * 15}L${-4 + Math.cos(pedal) * 15} ${-36 + Math.sin(pedal) * 15}`, "#120D07", 4);
      // Cesto cheio de rosas
      for (let i = 0; i < 9; i++) {
        const rx = 34 + (i % 5) * 13;
        const ry = -152 - (i > 4 ? 13 : 0) + Math.sin(t * 3 + i) * 1.5;
        ctx.fillStyle = i % 3 ? "#A8142C" : "#D22A42";
        bola(ctx, rx, ry, 11);
        forma(ctx, `M${rx - 5} ${ry}q5-9 9 0t-6 4`, "#5E0A18", 1.8);
      }
      forma(ctx, "M24-148h72l-9 50H34Z", "#B59A62");
      forma(ctx, "M26-137h68M28-125h64M30-112h58M38-148l5 50M52-148l2 50M68-148l-1 50M82-148l-4 50", "#5F4C28", 2.2);
    });
    chuvinha(26, t, w, h, { vy: 52, vx: 14, balanco: 34, semente: 2 }, (px, py, n, r) => em(ctx, px, py, r * 0.75, t * r + n, () => {
      ctx.scale(0.5 + 0.5 * Math.abs(Math.cos(t * r + n)), 1);
      forma(ctx, "M0 13C-14 4-13-12 0-14 13-12 14 4 0 13Z", n % 3 ? "#B3182F" : "#7E0F20");
    }));
  }

  /* ---------- 3. 505: a fileira de casas à noite e as janelas que acendem ---------- */

  function casas(ctx, t, w, h, fundo) {
    ceu(ctx, w, h, [fundo, "#2E3338", "#3D4144"]);
    chuvinha(40, 0, w, h * 0.5, { vy: 0, semente: 3 }, (x, y, n) => {
      ctx.globalAlpha = 0.25 + 0.4 * Math.abs(Math.sin(t * 0.8 + n));
      ctx.fillStyle = "#FFF6E3";
      bola(ctx, x, y, 1.3);
    });
    ctx.globalAlpha = 1;
    const chao = h - CHAO - 10;
    const L = limitar(150, 230, w / 2.4);
    const A = L * 1.28;
    const desenho = (x, y, lw, lh, n) => { // a janela colorida, cada uma de um jeito
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, lw, lh);
      ctx.clip();
      const tons = [["#F0C419", "#15171A", "#FFF6E3"], ["#C2206B", "#FFF6E3", "#15171A"], ["#E9762B", "#F0C419", "#3A1230"]][n % 3];
      ctx.fillStyle = tons[0];
      ctx.fillRect(x, y, lw, lh);
      if (n % 2) {
        for (let i = 5; i > 0; i--) {
          ctx.fillStyle = tons[i % 3];
          bola(ctx, x + lw * 0.2, y + lh, lw * 0.22 * i + Math.sin(t * 2) * 2);
        }
      } else {
        for (let i = 0; i < 5; i++) {
          ctx.fillStyle = tons[1 + (i % 2)];
          ctx.beginPath();
          ctx.ellipse(x + lw * (0.1 + i * 0.22), y + lh * (0.3 + (i % 3) * 0.25), lw * 0.13, lh * 0.3, i + t * 0.3, 0, VOLTA);
          ctx.fill();
        }
      }
      ctx.restore();
    };
    for (let c = -1; c * L < w + L; c++) {
      const x = c * L + (w % L) / 2;
      const topo = chao - A;
      ctx.fillStyle = "#16191C";
      ctx.fillRect(x, topo, L + 1, A);
      ctx.strokeStyle = "#24282B";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = topo + 8; y < chao; y += 8) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + L, y);
      }
      ctx.stroke();
      forma(ctx, `M${x - 4} ${topo}l14-${L * 0.17}h${L - 20}l14 ${L * 0.17}Z`, "#0C0E10");
      forma(ctx, `M${x + L * 0.72} ${topo - L * 0.14}v-${L * 0.15}h${L * 0.13}v${L * 0.15}Z`, "#0C0E10");
      [[0.1, 0.1, 0.32, 0.27], [0.58, 0.1, 0.32, 0.27], [0.1, 0.56, 0.36, 0.28]].forEach(([jx, jy, jw, jh], i) => {
        const n = Math.abs(c * 3 + i) + 1;
        const turno = Math.floor(t / 3.2 + acaso(n) * 4);
        const acesa = acaso(n * 7 + turno) < 0.48;
        const [px, py, lw, lh] = [x + jx * L, topo + jy * A, jw * L, jh * A];
        if (acesa) {
          clarao(ctx, px + lw / 2, py + lh / 2, lw * 1.5, "#F0C419", 0.3);
          desenho(px, py, lw, lh, n);
        } else {
          ctx.fillStyle = "#090B0D";
          ctx.fillRect(px, py, lw, lh);
        }
        ctx.strokeStyle = "#9A9C98";
        ctx.lineWidth = 3;
        ctx.strokeRect(px, py, lw, lh);
        ctx.beginPath();
        ctx.moveTo(px + lw / 2, py);
        ctx.lineTo(px + lw / 2, py + lh);
        ctx.stroke();
      });
      const especial = c === Math.floor(w / L / 2);
      ctx.fillStyle = especial ? "#C2206B" : "#2C3034";
      ctx.fillRect(x + L * 0.6, topo + A * 0.54, L * 0.27, A * 0.46);
      if (especial) {
        clarao(ctx, x + L * 0.735, topo + A * 0.6, L * 0.4, "#FFD766", 0.45);
        ctx.fillStyle = "#FFF6E3";
        ctx.font = `800 ${L * 0.12}px ${cor("--serifa")}`;
        ctx.textAlign = "center";
        ctx.fillText("505", x + L * 0.735, topo + A * 0.68);
      }
    }
    ctx.fillStyle = "#0A0B0D";
    ctx.fillRect(0, chao, w, h - chao);
  }

  /* ---------- 4. Purple Rain: chuva roxa, neblina, moto e flores nas beiradas ---------- */

  function chuvaRoxa(ctx, t, w, h, fundo, p) {
    ceu(ctx, w, h, [fundo, "#5B1FA0", "#8E45D6", "#2A0B4A"]);
    const chao = h - CHAO - 6;
    const tam = limitar(1, 1.7, w / 430);
    // O prédio com a porta acesa
    ctx.fillStyle = "#1A0730";
    ctx.fillRect(w * 0.06, h * 0.2, w * 0.36, chao - h * 0.2);
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = acaso(i + Math.floor(t * 0.4)) > 0.6 ? "#FFB65C" : "#3B1566";
      ctx.fillRect(w * (0.095 + (i % 3) * 0.11), h * (0.24 + Math.floor(i / 3) * 0.095), w * 0.06, h * 0.055);
    }
    clarao(ctx, w * 0.24, chao - 50 * tam, 150 * tam, "#FF9A3D", 0.6);
    ctx.fillStyle = "#FFC37A";
    ctx.fillRect(w * 0.24 - 22 * tam, chao - 92 * tam, 44 * tam, 92 * tam);
    const piso = ctx.createLinearGradient(0, chao, 0, h);
    piso.addColorStop(0, "#4B1A85");
    piso.addColorStop(1, "#14052A");
    ctx.fillStyle = piso;
    ctx.fillRect(0, chao, w, h - chao);
    for (let i = 0; i < 9; i++) { // neblina
      const x = resto(acaso(i) * w * 1.5 + t * (8 + i * 2), w * 1.5) - w * 0.25;
      clarao(ctx, x, chao - acaso(i + 4) * h * 0.14, w * 0.3 + 60, i % 2 ? "#C79BFF" : "#E7B6F2", 0.28);
    }
    // A moto, com o farol ligado
    em(ctx, w * (w < 832 ? 0.56 : 0.5), chao + 4, tam, Math.sin(t * 22) * 0.004 * p, () => {
      ctx.lineCap = ctx.lineJoin = "round";
      const facho = ctx.createLinearGradient(70, 0, 270, 0);
      facho.addColorStop(0, "#FFF3C4CC");
      facho.addColorStop(1, "#FFF3C400");
      forma(ctx, "M74-74 290-150V20L74-60Z", facho);
      for (const x of [-62, 64]) {
        ctx.fillStyle = "#0B0314";
        bola(ctx, x, -28, 28);
        ctx.strokeStyle = "#B98BEA";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x, -28, 18, 0, VOLTA);
        for (let i = 0; i < 8; i++) {
          ctx.moveTo(x, -28);
          ctx.lineTo(x + Math.cos((i / 8) * VOLTA + t * 3 * p) * 18, -28 + Math.sin((i / 8) * VOLTA + t * 3 * p) * 18);
        }
        ctx.stroke();
      }
      forma(ctx, "M-90-52C-84-74-40-76-22-62L-12-72C6-92 40-90 52-74L46-52 24-30H-28L-40-50Z", "#6A22B8");
      forma(ctx, "M-92-60Q-70-80-28-74L-20-62Q-60-60-92-60Z", "#0B0314");
      forma(ctx, "M-24-46H30L22-18H-20Z", "#24103F");
      forma(ctx, "M-18-40h40M-17-33h38M-16-26h36", "#B98BEA", 2);
      forma(ctx, "M64-28 46-88 34-100M-62-28-20-34M-10-20h-70", "#D9C6F2", 5);
      forma(ctx, "M44-92 28-104 16-100", "#0B0314", 5);
      forma(ctx, "M50-96Q66-110 72-88L74-58Q58-60 52-74Z", "#7F2FD6");
      ctx.fillStyle = "#FFF3C4";
      bola(ctx, 70, -70, 8);
      clarao(ctx, 72, -70, 46, "#FFF3C4", 0.8);
    });
    // A chuva
    ctx.lineCap = "round";
    for (const [quantas, comprido, rapido, opaco, grossa, semente] of [[70, 20, 620, 0.35, 1.4, 4], [46, 36, 900, 0.7, 2.2, 5]]) {
      ctx.strokeStyle = "#D7B3FF";
      ctx.globalAlpha = opaco;
      ctx.lineWidth = grossa;
      ctx.beginPath();
      chuvinha(Math.round(quantas * limitar(1, 2, w / 600)), t, w, h, { vy: rapido, vx: -rapido * 0.16, semente }, (x, y) => {
        ctx.moveTo(x, y);
        ctx.lineTo(x + comprido * 0.16, y - comprido);
      });
      ctx.stroke();
    }
    ctx.strokeStyle = "#E9D3FF";
    for (let i = 0; i < 16; i++) { // os pingos no chão
      const s = resto(t * 1.7 + acaso(i), 1);
      const n = i + Math.floor(t * 1.7 + acaso(i)) * 17;
      ctx.globalAlpha = (1 - s) * 0.8;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(acaso(n) * w, chao + 8 + acaso(n + 2) * (CHAO - 10), s * 22, s * 6, 0, 0, VOLTA);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // As flores das laterais do disco
    for (let i = 0; i < 22; i++) {
      const ladoD = i % 2;
      const x = (ladoD ? w : 0) + (ladoD ? -1 : 1) * acaso(i + 40) * limitar(14, 40, w * 0.035);
      em(ctx, x, (Math.floor(i / 2) + 0.4) * (h / 11), limitar(0.8, 1.2, w / 700) * (0.7 + acaso(i) * 0.5), Math.sin(t * 1.2 + i) * 0.2, () => {
        const tinta = ["#FF6FA8", "#FFF6E3", "#FFC93C", "#E2253B", "#C79BFF"][i % 5];
        forma(ctx, "M0 0Q20 12 30 2 18-6 0 0M0 0Q-16 18-28 10-18-2 0 0", "#2F8F5B");
        ctx.fillStyle = tinta;
        for (let n = 0; n < 6; n++) {
          ctx.save();
          ctx.rotate((n / 6) * VOLTA);
          ctx.beginPath();
          ctx.ellipse(0, -11, 6, 10, 0, 0, VOLTA);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = "#8A4B12";
        bola(ctx, 0, 0, 5);
      });
    }
  }

  /* ---------- 5. Carolina, Carol Bela: baile de samba rock ---------- */

  function baile(ctx, t, w, h, fundo, p) {
    ceu(ctx, w, h, [fundo, "#6E8B1C", "#B7A81E"]);
    const chao = h - CHAO - h * 0.1;
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.translate(w / 2, chao);
    ctx.fillStyle = "#FFE27A";
    for (let i = 0; i < 14; i++) {
      ctx.rotate(VOLTA / 14);
      forma(ctx, `M0 0L-60-${h * 1.2}H60Z`, "#FFE27A");
    }
    ctx.restore();
    // Assoalho
    ctx.fillStyle = "#C87A23";
    ctx.fillRect(0, chao, w, h - chao);
    ctx.strokeStyle = "#7A420E";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = -14; i <= 14; i++) {
      ctx.moveTo(w / 2 + i * w * 0.07, chao);
      ctx.lineTo(w / 2 + i * w * 0.2, h);
    }
    ctx.stroke();
    // Caixas de som que batem com a música
    const bate = (Math.sin(t * 10) ** 2) * p;
    const tam = limitar(0.85, 1.35, w / 480);
    for (const x of [w * 0.1, w * 0.9]) {
      em(ctx, x, chao + 20, tam, 0, () => {
        ctx.fillStyle = "#2A1608";
        ctx.fillRect(-42, -164, 84, 164);
        ctx.strokeStyle = "#8A5A22";
        ctx.lineWidth = 4;
        ctx.strokeRect(-42, -164, 84, 164);
        for (const [y, r] of [[-48, 32], [-112, 25], [-147, 10]]) {
          ctx.fillStyle = "#0F0A06";
          bola(ctx, 0, y, r);
          ctx.fillStyle = "#4A3A2A";
          bola(ctx, 0, y, r * (0.78 + bate * 0.12));
          ctx.fillStyle = "#151009";
          bola(ctx, 0, y, r * (0.34 + bate * 0.08));
        }
      });
    }
    casal(ctx, w / 2, chao + 44, limitar(1.25, 2, w / 300), t, { dele: "#2C4FA3", calca: "#16213D", dela: "#C22A1E", saia: "#FFF6E3", pele: "#D79A6B", peleDela: "#7A4526" });
    // Discos e notas pelo ar
    chuvinha(7, t, w, chao, { vy: -24, balanco: 40, semente: 6 }, (x, y, n, r) => em(ctx, x, y, r, t * 3, () => {
      ctx.fillStyle = "#16120E";
      bola(ctx, 0, 0, 19);
      ctx.fillStyle = ["#E0531B", "#FFC93C", "#F9BFD3"][n % 3];
      bola(ctx, 0, 0, 7);
      forma(ctx, "M-13-5A14 14 0 0 1-5-13", "#6A6258", 1.6);
    }));
    chuvinha(12, t, w, chao, { vy: -46, balanco: 30, semente: 7 }, (x, y, n, r) => em(ctx, x, y, r * 0.8, Math.sin(t * 2 + n) * 0.3, () => {
      forma(ctx, "M-3 11V-18L12-22V6", "#23350B", 3);
      ctx.fillStyle = "#23350B";
      bola(ctx, -8, 12, 5.5);
      bola(ctx, 7, 7, 5.5);
    }));
  }

  /* ---------- 6. Carta ao Tempo: céu azul, lua, relógio e folhas soltas ---------- */

  function tempoAzul(ctx, t, w, h, fundo) {
    ceu(ctx, w, h, [fundo, "#1448C8", "#3E9BFF", "#0B2E8C"]);
    const lua = [w * 0.78, h * 0.17];
    clarao(ctx, ...lua, Math.max(w * 0.5, 240), "#CFF2FF", 0.75);
    ctx.fillStyle = "#F4FBFF";
    bola(ctx, ...lua, limitar(26, 46, w * 0.06));
    chuvinha(60, 0, w, h * 0.7, { vy: 0, semente: 8 }, (x, y, n) => {
      ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.1 + n));
      ctx.fillStyle = "#E6F7FF";
      bola(ctx, x, y, 0.8 + acaso(n + 2) * 1.6);
    });
    ctx.globalAlpha = 1;
    // Nuvens compridas
    for (let i = 0; i < 6; i++) {
      const x = resto(acaso(i) * w * 1.6 + t * (4 + i), w * 1.6) - w * 0.3;
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = "#DCEFFF";
      ctx.beginPath();
      ctx.ellipse(x, h * (0.3 + i * 0.055), w * 0.3, 11 + i * 2, 0, 0, VOLTA);
      ctx.fill();
    }
    // O relógio gigante: o ponteiro anda de verdade
    ctx.globalAlpha = 0.34;
    const R = Math.min(w * 0.42, h * 0.3);
    ctx.save();
    ctx.translate(w * 0.4, h * 0.46);
    ctx.strokeStyle = ctx.fillStyle = "#EAF6FF";
    ctx.lineCap = "round";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, VOLTA);
    ctx.stroke();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * VOLTA;
      const dentro = i % 5 ? 0.93 : 0.84;
      ctx.lineWidth = i % 5 ? 1.5 : 5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * dentro, Math.sin(a) * R * dentro);
      ctx.lineTo(Math.cos(a) * R * 0.97, Math.sin(a) * R * 0.97);
      ctx.stroke();
    }
    for (const [giro, comprido, grossa] of [[t * 0.045, 0.5, 9], [t * 0.5, 0.76, 6], [Math.floor(t) * 0.105 + Math.min(1, resto(t, 1) * 8) * 0.105, 0.84, 2.5]]) {
      ctx.lineWidth = grossa;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.sin(giro) * R * comprido, -Math.cos(giro) * R * comprido);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    // Campo à noite, com flores acesas
    const chao = h - CHAO - h * 0.05;
    for (const [tinta, sobe, fase] of [["#0D3AA8", 46, 0], ["#08246E", 20, 2], ["#041345", -6, 4]]) {
      ctx.fillStyle = tinta;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w + 20; x += 20) ctx.lineTo(x, chao - sobe + Math.sin(x / 130 + fase) * 12);
      ctx.lineTo(w + 20, h);
      ctx.fill();
    }
    for (let i = 0; i < 30; i++) {
      const x = acaso(i + 60) * w;
      const y = chao + acaso(i + 61) * (CHAO * 0.6) - 20;
      clarao(ctx, x, y, 15, i % 3 ? "#7FE7FF" : "#FF6FB5", 0.5 + 0.4 * Math.sin(t * 2 + i));
      ctx.fillStyle = i % 3 ? "#CFF8FF" : "#FFC2DE";
      bola(ctx, x, y, 2.6);
    }
    // As páginas da carta
    chuvinha(Math.round(limitar(11, 22, w / 45)), t, w, h - CHAO, { vy: -22, vx: 26, balanco: 44, semente: 9 }, (x, y, n, r) => em(ctx, x, y, r, Math.sin(t * 0.8 + n) * 0.7 + n, () => {
      ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(t * 0.9 + n)));
      forma(ctx, "M-19-25Q0-30 19-25L21 25Q0 20-18 26Z", n % 4 ? "#F2F8FF" : "#F9BFD3");
      forma(ctx, "M-12-15H12M-12-7H12M-11 1H12M-11 9H4", "#5C86D6", 2);
    }));
  }

  /* ---------- 7. I Wanna Be Yours: a onda do disco batendo como coração ---------- */

  function ondaCoracao(ctx, t, w, h, fundo, p) {
    ceu(ctx, w, h, [fundo, "#0A1013", "#05080A"]);
    const alto = h * (w < 832 ? 0.605 : 0.4); // no celular o coração fica embaixo do disco
    const linha = h * (w < 832 ? 0.79 : 0.73);
    const batida = (Math.max(0, Math.sin(t * 3.6)) ** 8 + Math.max(0, Math.sin(t * 3.6 - 0.7)) ** 8 * 0.6) * p;
    clarao(ctx, w / 2, alto, w * 0.6 + batida * 70, "#C4102B", 0.2 + batida * 0.16);
    // O coração desenhado pela própria onda
    const escala = Math.min(w * 0.0132, h * 0.0145) * (1 + batida * 0.07);
    for (const [sobra, opaco, grossa] of [[1.22, 0.16, 2], [1.1, 0.35, 2.5], [1, 1, 4.5]]) {
      ctx.globalAlpha = opaco;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = grossa;
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let i = 0; i <= 420; i++) {
        const a = (i / 420) * VOLTA;
        const treme = 1 + Math.sin(a * 46 + t * 6) * 0.075 * Math.abs(Math.sin(a * 1.5 + t * 0.5)) * (0.4 + p);
        ctx.lineTo(w / 2 + 16 * Math.sin(a) ** 3 * escala * sobra * treme, alto - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * escala * sobra * treme);
      }
      ctx.stroke();
    }
    // A linha do som, atravessando embaixo
    for (const [opaco, grossa, atraso] of [[0.2, 2, 0.5], [0.45, 2.5, 0.25], [1, 4, 0]]) {
      ctx.globalAlpha = opaco;
      ctx.lineWidth = grossa;
      ctx.beginPath();
      for (let x = 0; x <= w + 4; x += 3) ctx.lineTo(x, linha + onda(x, w, t - atraso, 2, 0.11) * h * 0.055 * (0.35 + p * 0.65));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    chuvinha(13, t, w, h, { vy: -34, balanco: 24, semente: 10 }, (x, y, n, r) => em(ctx, x, y, 0.55 * r, Math.sin(t + n) * 0.3, () => {
      if (n % 3) forma(ctx, coracao, "#FFFFFFAA", 2.4);
      else forma(ctx, coracao, "#E2253B");
    }));
  }

  /* ---------- 8. Love Me: luzes desfocadas, microfone antigo e violão ---------- */

  function palcoAntigo(ctx, t, w, h, fundo, p) {
    ceu(ctx, w, h, [fundo, "#C9722A", "#E4A43A", "#5C2416"]);
    const TONS = ["#FFD45E", "#E8542B", "#4F9C86", "#F3A9C8", "#FFB03B"];
    for (let i = 0; i < 20; i++) {
      const x = acaso(i + 70) * w + Math.sin(t * 0.3 + i) * 34;
      const y = acaso(i + 71) * h * 0.85 + Math.cos(t * 0.25 + i * 2) * 26;
      clarao(ctx, x, y, limitar(60, 190, w * 0.16) * (0.6 + acaso(i + 72)), TONS[i % 5], 0.5 + 0.18 * Math.sin(t * 1.4 + i) * p);
    }
    // Refletores
    for (const [x, giro] of [[0.12, 0.42], [0.88, -0.42]]) {
      ctx.save();
      ctx.translate(w * x, -20);
      ctx.rotate(-giro + Math.sin(t * 0.8 + x * 9) * 0.12);
      const luz = ctx.createLinearGradient(0, 0, 0, h * 0.95);
      luz.addColorStop(0, "#FFF3C4AA");
      luz.addColorStop(1, "#FFF3C400");
      forma(ctx, `M-10 0H10L${w * 0.17} ${h}H${-w * 0.17}Z`, luz);
      ctx.restore();
    }
    const chao = h - CHAO + 4;
    ctx.fillStyle = "#3A140C";
    ctx.beginPath();
    ctx.ellipse(w / 2, h + 10, w * 0.75, h - chao + 46, 0, 0, VOLTA);
    ctx.fill();
    const tam = limitar(1, 1.55, w / 420);
    violao(ctx, w * (w < 832 ? 0.23 : 0.41), chao - 44 * tam, tam * 0.92, -0.22 + Math.sin(t * 1.5) * 0.07, { corpo: "#D9822B", beira: "#3A140C", braco: "#4A1F10" });
    em(ctx, w * (w < 832 ? 0.6 : 0.53), chao + 20, tam, Math.sin(t * 1.1) * 0.05, () => {
      forma(ctx, "M0 0V-150", "#E9DFC8", 6);
      forma(ctx, "M-34 4Q0-12 34 4Z", "#E9DFC8");
      forma(ctx, "M-24-196Q-24-222 0-222T24-196V-164Q24-146 0-146T-24-164Z", "#C9C2B2");
      forma(ctx, "M-24-196Q-24-222 0-222T24-196V-164Q24-146 0-146T-24-164Z", "#4A4238", 4);
      forma(ctx, "M-9-218V-150M9-218V-150M0-220V-148", "#4A4238", 4);
      forma(ctx, "M-25-184H25", "#8A7F6C", 7);
      clarao(ctx, -8, -206, 26, "#FFFFFF", 0.6);
    });
    chuvinha(15, t, w, h - CHAO, { vy: -38, balanco: 32, semente: 11 }, (x, y, n, r) => em(ctx, x, y, 0.8 * r, Math.sin(t * 1.3 + n) * 0.35, () => forma(ctx, coracao, n % 3 ? "#E2253B" : "#FFF6E3")));
  }

  /* ---------- 9. My Kind of Woman: folhagem em preto e branco e rabiscos verde-água ---------- */

  function quintal(ctx, t, w, h, fundo) {
    ceu(ctx, w, h, [fundo, "#2B3231", "#151A1A"]);
    clarao(ctx, w * 0.5, h * 0.42, w * 0.7, "#8B9492", 0.3);
    // Galhos que entram pelas beiradas
    for (const [camada, tinta] of [[0, "#101414"], [1, "#465050"], [2, "#1C2222"], [3, "#6C7775"]]) {
      for (let i = 0; i < 13; i++) {
        const n = i + camada * 20;
        const deD = i % 2;
        const y = acaso(n) * (h + 60) - 30;
        const entra = limitar(36, 150, w * 0.13) * (1.5 - camada * 0.22) * (0.5 + acaso(n + 0.4));
        em(ctx, deD ? w + 12 : -12, y, 1, (deD ? Math.PI : 0) + (acaso(n + 0.2) - 0.5) * 1.3 + Math.sin(t * 0.9 + n) * 0.06, () => {
          forma(ctx, `M0 0Q${entra * 0.5}-6 ${entra} 0`, tinta, 3);
          ctx.fillStyle = tinta;
          for (let f = 0; f < 6; f++) {
            for (const lado of [-1, 1]) {
              ctx.save();
              ctx.translate((f / 5.4) * entra, 0);
              ctx.rotate(lado * (0.95 + Math.sin(t * 1.6 + n + f) * 0.09));
              ctx.beginPath();
              ctx.ellipse(15, 0, 16, 6.5, 0, 0, VOLTA);
              ctx.fill();
              ctx.restore();
            }
          }
        });
      }
    }
    // Rabiscos à mão, que se desenham e somem
    const RABISCOS = [
      "M0 24C-40-4-24-34-4-18 0-38 40-28 22 2 16 12 4 20 0 24",
      "M-26-10 26-12-16 22 2-30 18 24-26-10",
      "M-30 0Q-22-24-14 0T2 0 18 0 34 0",
      "M-24-12q4-12 10 0M10-12q4-12 10 0M-28 8Q0 36 28 6",
      "M-20-16C0-40 30-18 12 2-2 16-24 22-26 26L28 22",
      "M0-30C22-30 30 0 8 10-12 18-20-6-4-10 8-12 8 2 0 2",
      "M-8 26V-6l-12-26M-8-6l8-30M-8 2Q8-12 14 4T6 26",
    ];
    ctx.lineCap = ctx.lineJoin = "round";
    const colunas = w < 700 ? 3 : 5;
    for (let i = 0; i < colunas * 4; i++) {
      const vida = resto(t * 0.13 + acaso(i + 80), 1);
      const ciclo = Math.floor(t * 0.13 + acaso(i + 80));
      const x = w * (((i % colunas) + 0.5) / colunas) + (acaso(i + 81 + ciclo) - 0.5) * 60;
      const y = h * ((Math.floor(i / colunas) + 0.5) / 4.6) + (acaso(i + 82 + ciclo) - 0.5) * 70;
      em(ctx, x, y, limitar(0.95, 1.5, w / 620), (acaso(i + ciclo) - 0.5) * 0.6, () => {
        ctx.setLineDash([320]);
        ctx.lineDashOffset = 320 * (1 - Math.min(1, vida * 3.4));
        ctx.globalAlpha = Math.min(1, (1 - vida) * 4);
        forma(ctx, RABISCOS[(i + ciclo) % RABISCOS.length], "#3FD6C4", 5);
      });
    }
    ctx.setLineDash([]);
    // A barra xadrez da camisa
    const lado = 24;
    const topo = h - CHAO - lado * 2;
    for (let l = 0; l * lado < CHAO + lado * 3; l++) {
      for (let c = 0; c * lado < w; c++) {
        ctx.fillStyle = ["#E4E6E2", "#8A918F", "#8A918F", "#1A1F1F"][(l % 2) * 2 + (c % 2)];
        ctx.fillRect(c * lado, topo + l * lado + Math.sin(t * 1.4 + c * 0.35) * 4, lado + 0.5, lado + 5);
      }
    }
  }

  /* ---------- 10. No. 1 Party Anthem: fim de festa, globo e plateia ---------- */

  function fimDeFesta(ctx, t, w, h, fundo, p) {
    ceu(ctx, w, h, [fundo, "#2A1F4D", "#0B0D16"]);
    const globo = [w * 0.74, h * 0.2];
    const R = limitar(40, 76, w * 0.12);
    const TONS = ["#FFF6E3", "#FFC93C", "#7C9DF0", "#F3A9C8"];
    for (let i = 0; i < 7; i++) { // fachos
      ctx.save();
      ctx.translate(...globo);
      ctx.rotate(i * 0.9 + t * 0.16);
      const luz = ctx.createLinearGradient(0, 0, 0, h);
      luz.addColorStop(0, `${TONS[i % 4]}66`);
      luz.addColorStop(1, `${TONS[i % 4]}00`);
      forma(ctx, `M-4 0H4L46 ${h}H-46Z`, luz);
      ctx.restore();
    }
    for (let i = 0; i < 90; i++) { // pontinhos de luz girando na parede
      const a = acaso(i + 90) * VOLTA + t * 0.3;
      if (Math.cos(a) < 0) continue;
      ctx.globalAlpha = Math.cos(a) * (0.35 + 0.4 * p);
      ctx.fillStyle = TONS[i % 4];
      ctx.beginPath();
      ctx.ellipse(w / 2 + Math.sin(a) * w * 0.62, acaso(i + 91) * h, 8 * Math.cos(a) + 2, 7, 0, 0, VOLTA);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#8C93A8";
    ctx.fillRect(globo[0] - 1.5, 0, 3, globo[1]);
    ctx.save();
    ctx.beginPath();
    ctx.arc(...globo, R, 0, VOLTA);
    ctx.clip();
    ctx.fillStyle = "#6E7690";
    ctx.fillRect(globo[0] - R, globo[1] - R, R * 2, R * 2);
    for (let l = -5; l <= 5; l++) {
      const raio = Math.sqrt(Math.max(0, 1 - (l / 5.6) ** 2)) * R;
      for (let c = 0; c < 12; c++) {
        const a = resto((c / 12) * Math.PI + t * 0.5, Math.PI) - Math.PI / 2;
        ctx.fillStyle = acaso(l * 13 + c + Math.floor(t * 2.4 + c)) > 0.7 ? "#FFFFFF" : ["#A9B2CC", "#8088A4", "#C6CDE0"][(c + l + 12) % 3];
        ctx.fillRect(globo[0] + Math.sin(a) * raio, globo[1] + (l / 5.6) * R, raio * 0.22 * Math.cos(a), R * 0.15);
      }
    }
    ctx.restore();
    clarao(ctx, globo[0] - R * 0.3, globo[1] - R * 0.3, R, "#FFFFFF", 0.5);
    // As linhas do disco
    ctx.strokeStyle = "#FFFFFF";
    for (let i = 0; i < 5; i++) {
      ctx.globalAlpha = 1 - i * 0.2;
      ctx.lineWidth = 3.5 - i * 0.5;
      ctx.beginPath();
      for (let x = 0; x <= w + 4; x += 3) ctx.lineTo(x, h * 0.6 + i * 13 + onda(x, w, t + i * 0.35, 2, 0.1) * h * 0.06 * (0.3 + p * 0.7));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // A plateia
    const chao = h - CHAO + 26;
    ctx.lineCap = "round";
    for (const [fila, tinta] of [[0, "#1B1534"], [1, "#07080D"]]) {
      ctx.fillStyle = ctx.strokeStyle = tinta;
      const passo = limitar(40, 62, w / 9);
      for (let i = -1; i * passo < w + passo; i++) {
        const n = i + fila * 40;
        const x = i * passo + fila * passo * 0.5;
        const y = chao - (1 - fila) * 34 - Math.abs(Math.sin(t * 3 + n)) * 7 * p - acaso(n) * 12;
        bola(ctx, x, y - 34, 15);
        ctx.beginPath();
        ctx.ellipse(x, y + 22, 27, 42, 0, 0, VOLTA);
        ctx.fill();
        if (acaso(n + 7) < 0.42) continue;
        ctx.lineWidth = 9;
        const mao = Math.sin(t * 3 + n) * 11;
        ctx.beginPath();
        ctx.moveTo(x + 18, y);
        ctx.quadraticCurveTo(x + 30, y - 34, x + 22 + mao, y - 74);
        if (acaso(n + 8) > 0.5) {
          ctx.moveTo(x - 18, y);
          ctx.quadraticCurveTo(x - 30, y - 34, x - 22 + mao, y - 72);
        }
        ctx.stroke();
      }
    }
    ctx.fillRect(0, chao + 26, w, h);
  }

  /* ---------- 11. Sign of the Times: céu rosado, mar, falésia e alguém voando ---------- */

  function voar(ctx, t, w, h, fundo) {
    ceu(ctx, w, h, [fundo, "#C97B72", "#F0B79C", "#F6D3B4"]);
    const mar = h * 0.72;
    clarao(ctx, w * 0.3, mar, w * 0.6 + 80, "#FFE9BF", 0.85);
    const nuvem = (x, y, tam, opaco) => {
      ctx.globalAlpha = opaco;
      ctx.fillStyle = "#FFEFE2";
      for (const [dx, dy, r] of [[-46, 6, 24], [-18, -9, 33], [18, -4, 29], [46, 8, 21]]) bola(ctx, x + dx * tam, y + dy * tam, r * tam);
      ctx.fillRect(x - 46 * tam, y + 4 * tam, 92 * tam, 25 * tam);
      ctx.globalAlpha = 1;
    };
    for (let i = 0; i < 7; i++) nuvem(resto(acaso(i + 110) * w * 1.5 - t * (6 + i * 3), w * 1.5) - w * 0.2, h * (0.07 + acaso(i + 111) * 0.5), 0.6 + acaso(i + 112) * 0.8, 0.3 + (i % 3) * 0.12);
    ctx.fillStyle = "#3E7E86";
    ctx.fillRect(0, mar, w, h - mar);
    ctx.strokeStyle = "#D9EDE6";
    ctx.lineCap = "round";
    for (let i = 0; i < 46; i++) {
      const y = mar + acaso(i + 120) ** 1.4 * (h - mar);
      const x = resto(acaso(i + 121) * w + t * 9, w);
      ctx.globalAlpha = 0.25 + 0.4 * Math.abs(Math.sin(t * 1.2 + i));
      ctx.lineWidth = 1.5 + ((y - mar) / (h - mar)) * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 14 + acaso(i) * 34, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // Falésia verde
    forma(ctx, `M${w} ${mar - h * 0.15}Q${w * 0.82} ${mar - h * 0.17} ${w * 0.72} ${mar - h * 0.1}L${w * 0.66} ${mar + h * 0.07}Q${w * 0.84} ${mar + h * 0.12} ${w} ${mar + h * 0.11}Z`, "#6B4B3E");
    forma(ctx, `M${w} ${mar - h * 0.15}Q${w * 0.82} ${mar - h * 0.17} ${w * 0.72} ${mar - h * 0.1}Q${w * 0.74} ${mar - h * 0.06} ${w * 0.83} ${mar - h * 0.075}T${w} ${mar - h * 0.05}Z`, "#4F8A55");
    for (let i = 0; i < 7; i++) { // gaivotas
      const x = resto(acaso(i + 130) * w + t * 22, w + 60) - 30;
      const bate = Math.sin(t * 6 + i * 2) * 5;
      const y = h * (0.14 + acaso(i + 131) * 0.38);
      forma(ctx, `M${x - 14} ${y - bate}Q${x - 6} ${y - 6} ${x} ${y}Q${x + 6} ${y - 6} ${x + 14} ${y - bate}`, "#5A2E33", 2.5);
    }
    // Quem está voando, de casaco aberto
    const tam = limitar(1.25, 2, w / 400);
    em(ctx, w * 0.49 + Math.sin(t * 0.4) * w * (w < 832 ? 0.15 : 0.06), h * 0.59 + Math.sin(t * 0.75) * h * 0.05, tam, -0.35 + Math.sin(t * 0.5) * 0.13, () => {
      ctx.lineCap = ctx.lineJoin = "round";
      const v = Math.sin(t * 5) * 4;
      forma(ctx, `M8-9Q-20-22-58 ${-14 + v}Q-44 ${2 - v} -56 ${14 + v}Q-24 12 8 8Z`, "#1E2C4A");
      forma(ctx, "M-18-3-48-5M-18 3-47 9", "#23180F", 6);
      forma(ctx, "M10 0H-18", "#1E2C4A", 15);
      forma(ctx, `M8-5Q18-24 ${34} ${-30 + v}M8 5Q22 20 40 ${20 - v}`, "#1E2C4A", 6);
      ctx.fillStyle = "#EBC09A";
      bola(ctx, 22, -1, 8);
      bola(ctx, 35, -31 + v, 3.4);
      bola(ctx, 41, 20 - v, 3.4);
      forma(ctx, "M14-4Q16-13 25-10T29-3Q20-6 15 4Z", "#3A2016");
    });
  }

  /* ---------- 12. slow dancing: a árvore florida sobre o vinho e um casal dançando ---------- */

  // Os galhos são sorteados uma vez só; depois só balançam.
  const ARVORE = (() => {
    const galhos = [];
    const flores = [];
    let n = 500;
    const crescer = (x, y, a, comprido, grosso, nivel) => {
      const x2 = x + Math.cos(a) * comprido;
      const y2 = y + Math.sin(a) * comprido;
      const torto = (acaso(n++) - 0.5) * comprido * 0.5;
      galhos.push([x, y, (x + x2) / 2 - Math.sin(a) * torto, (y + y2) / 2 + Math.cos(a) * torto, x2, y2, grosso, nivel]);
      if (nivel > 1) for (let i = 0; i < 4; i++) flores.push([x + (x2 - x) * acaso(n++) + (acaso(n++) - 0.5) * 34, y + (y2 - y) * acaso(n++) + (acaso(n++) - 0.5) * 34, 0.6 + acaso(n++) * 0.6, nivel, acaso(n++) * 6]);
      if (nivel === 4) return;
      const filhos = nivel ? 2 + (acaso(n++) > 0.6) : 3;
      for (let i = 0; i < filhos; i++) crescer(x2, y2, a + (i - (filhos - 1) / 2) * 0.72 + (acaso(n++) - 0.5) * 0.5, comprido * (0.66 + acaso(n++) * 0.18), grosso * 0.62, nivel + 1);
    };
    crescer(0, 0, -1.72, 150, 30, 0);
    return { galhos, flores };
  })();
  const FLOR = (() => { // desenhada uma vez e carimbada em todos os galhos
    const molde = document.createElement("canvas");
    molde.width = molde.height = 96;
    const ctx = molde.getContext("2d");
    ctx.scale(3, 3);
    ctx.translate(16, 16);
    ctx.fillStyle = "#EEF0DC";
    for (let i = 0; i < 5; i++) {
      ctx.rotate(VOLTA / 5);
      ctx.beginPath();
      ctx.ellipse(0, -7, 5, 7.5, 0, 0, VOLTA);
      ctx.fill();
    }
    ctx.fillStyle = "#A9B46E";
    bola(ctx, 0, 0, 3);
    return molde;
  })();
  function arvoreFlorida(ctx, t, w, h, fundo) {
    ceu(ctx, w, h, [fundo, "#8E2453", "#6A1840"]);
    clarao(ctx, w * 0.42, h * 0.62, w * 0.6 + 60, "#F08AAE", 0.4);
    const chao = h - CHAO - h * 0.03;
    ctx.fillStyle = "#3A0C24";
    ctx.beginPath();
    ctx.ellipse(w / 2, h + 20, w * 0.85, h - chao + 34, 0, 0, VOLTA);
    ctx.fill();
    const tam = limitar(0.9, 1.6, Math.min(w / 420, h / 640));
    ctx.lineCap = "round";
    em(ctx, w * 0.88, chao + 8, tam, 0, () => {
      const balanca = (nivel, x) => Math.sin(t * 0.9 + x * 0.01) * nivel * nivel * 0.9;
      for (const [x, y, mx, my, x2, y2, grosso, nivel] of ARVORE.galhos) {
        ctx.strokeStyle = nivel > 2 ? "#33402E" : "#26301F";
        ctx.lineWidth = grosso;
        ctx.beginPath();
        ctx.moveTo(x + balanca(nivel, x), y);
        ctx.quadraticCurveTo(mx + balanca(nivel, mx), my, x2 + balanca(nivel + 1, x2), y2);
        ctx.stroke();
      }
      for (const [x, y, r, nivel, fase] of ARVORE.flores) {
        em(ctx, x + balanca(nivel + 1, x), y, r, fase + Math.sin(t * 1.3 + fase) * 0.2, () => {
          ctx.drawImage(FLOR, -16, -16, 32, 32);
        });
      }
    });
    // Lampiões pendurados
    for (let i = 0; i < 4; i++) {
      const x = w * (0.16 + i * 0.2);
      const y = h * (0.12 + (i % 2) * 0.07) + Math.sin(t * 1.2 + i) * 4;
      ctx.strokeStyle = "#26301F";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, y);
      ctx.stroke();
      clarao(ctx, x, y + 11, 62, "#FFD08A", 0.6 + Math.sin(t * 3 + i * 2) * 0.08);
      ctx.fillStyle = "#FFE7BC";
      ctx.beginPath();
      ctx.ellipse(x, y + 11, 9, 12, 0, 0, VOLTA);
      ctx.fill();
    }
    casal(ctx, w * (w < 832 ? 0.36 : 0.5), chao + 16, limitar(1.3, 2, w / 300), t, { dele: "#1C1730", calca: "#1C1730", dela: "#F9BFD3", saia: "#F9BFD3", pele: "#D8A37C", peleDela: "#E9BE9C", colado: true });
    chuvinha(30, t, w, h, { vy: 40, vx: -20, balanco: 36, semente: 12 }, (x, y, n, r) => em(ctx, x, y, r * 0.8, t * r + n, () => {
      ctx.scale(0.4 + 0.6 * Math.abs(Math.cos(t * r * 1.3 + n)), 1);
      ctx.fillStyle = n % 4 ? "#EEF0DC" : "#F3A9C8";
      ctx.beginPath();
      ctx.ellipse(0, 0, 5, 8.5, 0, 0, VOLTA);
      ctx.fill();
    }));
  }

  const CENARIOS = [samba, beco, casas, chuvaRoxa, baile, tempoAzul, ondaCoracao, palcoAntigo, quintal, fimDeFesta, voar, arvoreFlorida];

  /* ---------- O projetor: pinta o cenário da vez e troca abrindo um círculo ---------- */

  function projetar(canvas, ligado = () => true) {
    const ctx = canvas.getContext("2d");
    let [largura, altura] = [0, 0];
    let atual = faixa;
    let anterior = faixa;
    let troca = 1;
    let energia = calmo ? 1 : 0; // a cena fica quase parada quando a música pausa
    let t = 7;
    const pintar = (i) => {
      ctx.save();
      CENARIOS[i](ctx, t, largura, altura, MUSICAS[i].cor, energia);
      ctx.restore();
    };
    function desenhar() {
      if (!largura || !altura) return;
      const escala = Math.min(devicePixelRatio || 1, 1.5);
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      if (troca < 1) {
        pintar(anterior);
        ctx.save();
        ctx.beginPath();
        ctx.arc(largura / 2, altura * 0.45, Math.hypot(largura, altura) * troca * troca * 0.62, 0, VOLTA);
        ctx.clip();
        pintar(atual);
        ctx.restore();
      } else {
        pintar(atual);
      }
    }
    new ResizeObserver(() => {
      const escala = Math.min(devicePixelRatio || 1, 1.5);
      largura = canvas.clientWidth;
      altura = canvas.clientHeight;
      canvas.width = largura * escala;
      canvas.height = altura * escala;
      desenhar();
    }).observe(canvas);
    raiz.addEventListener("troca-de-faixa", () => {
      if (faixa === atual) return;
      anterior = atual;
      atual = faixa;
      troca = calmo ? 1 : 0;
      if (calmo) desenhar();
    });
    if (calmo) return;
    enquantoVisivel(canvas, (_, delta) => {
      if (!ligado()) return;
      const dt = Math.min(delta / 1000, 0.05);
      energia += ((audio.paused ? 0 : 1) - energia) * dt * 2.4;
      t += dt * (0.2 + 0.8 * energia);
      troca = Math.min(1, troca + dt / 1.1);
      desenhar();
    }, 30);
  }

  projetar($("cenario"), () => !folha.open);
  projetar($("cenario-folha"), () => folha.open);
  return { total: CENARIOS.length };
})();
if (ambientes.total !== MUSICAS.length) console.error("Cada música precisa de um cenário no ambientes.js");
