/* As cenas inspiradas nos filmes dela. Usa as funções do script.js, que carrega antes. */

/* =====================================================================
   EDITE AQUI
   ===================================================================== */

// O que aparece na legenda de filme quando ela toca em cada favorito.
const FALAS = {
  carro: ["Aquela música. Você sabe qual.", "Canta mais alto, o carro aguenta.", "Eu também finjo que sei a letra."],
  turma: "Oh captain, my captain.",
  anel: "O anel é de mentirinha. O carinho é de verdade.",
  carta: "No mundo bruxo, 17 anos é maioridade. Varinha liberada.",
  deserto: ["O chão tremeu.", "Ele está vindo.", "“Definição de absolute cinema pro max.” Palavras suas."],
  estalo: "Metade do multiverso virou pó.",
  volta: "Voltou todo mundo.",
};

// As quatro variantes dos quadrinhos.
const VARIANTES = [
  { nome: "Mih", legenda: "Terra 16. Só aparece no intervalo." },
  { nome: "Lena", legenda: "Terra 450. Um filme para cada número." },
  { nome: "Guria", legenda: "Terra do Patolino. Nunca foi vista sem a calça." },
  { nome: "Dona moça", legenda: "Terra sem chocolate amargo. A melhor de todas." },
];

// Os ingressos. nota e curtiu vêm do perfil dela. efeito: nome de uma função lá embaixo.
const BILHETES = [
  { filme: "Jogos Vorazes: Em Chamas", nota: 5, curtiu: true, efeito: "brasas", cor: "--arrakis", fala: "“MEU DEUS DO CÉU.” Palavras suas." },
  { filme: "Toy Story 5", nota: 5, curtiu: true, efeito: "paraquedas", cor: "--azul", fala: "Amigo, estou aqui." },
  { filme: "Michael", nota: 5, curtiu: true, efeito: "piso", cor: "--amarelo", fala: "O chão acende para quem sabe pisar." },
  { filme: "Frankenstein", nota: 5, curtiu: true, efeito: "raios", cor: "--flor-3", fala: "Ela está viva! E fazendo dezessete." },
  { filme: "Mistério em Paris", nota: 5, curtiu: true, efeito: "lanterna", cor: "--rosa", fala: "Apagaram a luz. Passe o dedo para procurar a culpada." },
  { filme: "Moana 2", nota: 5, curtiu: false, efeito: "onda", cor: "--mar", fala: "O mar mandou parabéns." },
  { filme: "F1", nota: 5, curtiu: false, efeito: "largada", cor: "--rosa-fundo", fala: "Apagaram as luzes. Lá vão os dezessete!" },
  { filme: "Guardiões da Galáxia Vol. 3", nota: 4.5, curtiu: true, efeito: "fita", cor: "--arrakis-claro", fala: "Fita da Mih, volume 17. Tocando:" },
  { filme: "Superman", nota: 4, curtiu: true, efeito: "voo", cor: "--flor-2", fala: "É um pássaro? É um avião? É o seu parabéns chegando." },
];

// A estante. Os cinco primeiros são livros; os outros têm desenho próprio.
const LIVROS = [
  { nome: "1984", efeito: "olho", altura: 15, capa: "--tinta", detalhe: "--amarelo", fala: "O Grande Irmão está vendo você fazer 17." },
  { nome: "A Morte de Ivan Ilitch", efeito: "estrelas", altura: 13, capa: "--papel", detalhe: "--teia", fala: "Cinco estrelas e um coração. Palavra da crítica." },
  { nome: "A Hora da Estrela", efeito: "cadente", altura: 14, capa: "--rosa", detalhe: "--tinta", fala: "A hora da estrela é agora." },
  { nome: "What If… Wanda", efeito: "levitar", altura: 16, capa: "--teia", detalhe: "--papel", fala: "E se a Mih tivesse poderes? Ué, ela tem." },
  { nome: "Mangá", efeito: "avesso", altura: 11.5, capa: "--papel-sombra", detalhe: "--noite", fala: "Mangá se lê ao contrário." },
];
const OBJETOS = [
  { nome: "Disco do Arctic Monkeys", efeito: "vinil", fala: "Saindo um Arctic Monkeys no capricho. Tocando:" },
  { nome: "Batman: Arkham Knight", efeito: "morcegos", fala: "Gotham pode dormir. A Mih está de plantão." },
  { nome: "Hogwarts Legacy", efeito: "feitico", fala: "Só mais uma missão e eu desligo." },
  { nome: "Dancing Queen", efeito: "globo", fala: "A rainha da pista tem 17. Bem na sua vez." },
];

/* =====================================================================
   A partir daqui é o funcionamento
   ===================================================================== */

const TINTAS = Object.fromEntries([
  "noite", "tinta", "ciano", "papel", "papel-sombra", "brasa", "amarelo", "dourado", "arrakis", "arrakis-claro", "azul", "rosa", "rosa-fundo", "folha",
  "mar", "flor-1", "flor-2", "flor-5", "areia-1", "areia-2", "areia-3", "teia",
].map((nome) => [nome, cor(`--${nome}`)]));
const FESTA = ["amarelo", "azul", "rosa", "arrakis", "papel"].map((nome) => TINTAS[nome]);
const meioDe = (elemento) => {
  const caixa = elemento.getBoundingClientRect();
  return { x: caixa.left + caixa.width / 2, y: caixa.top + caixa.height / 2 };
};

/* ---------- Legenda de filme ---------- */

const legenda = $("legenda-filme");
let apagarLegenda = 0;
function legendar(texto, segundos = 4.5) {
  clearTimeout(apagarLegenda);
  legenda.textContent = texto;
  legenda.classList.add("visivel");
  if (!calmo) gsap.fromTo(legenda, { y: 18, scale: 0.94 }, { y: 0, scale: 1, duration: 0.35, ease: "back.out(2)", overwrite: true });
  apagarLegenda = setTimeout(() => legenda.classList.remove("visivel"), segundos * 1000);
}

/* ---------- Motor dos efeitos de tela cheia ---------- */

const palco = (() => {
  const canvas = $("efeitos");
  const ctx = canvas.getContext("2d");
  let partes = [];
  let cena = null; // { desenhar, duracao, inicio }
  let ligado = false;

  function ajustar() {
    const escala = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * escala;
    canvas.height = innerHeight * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
  }

  function quadro(tempo, delta) {
    const dt = Math.min(delta / 1000, 0.05);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    if (cena) {
      const s = tempo - cena.inicio;
      ctx.save();
      if (s < cena.duracao) cena.desenhar(ctx, s, innerWidth, innerHeight, dt);
      else cena = null;
      ctx.restore();
    }
    partes = partes.filter((p) => p.idade < p.vida);
    for (const p of partes) {
      p.idade += dt;
      if (p.idade < 0) continue;
      p.vy += p.peso * dt;
      p.vx *= 1 - p.atrito * dt;
      p.vy *= 1 - p.atrito * dt;
      p.x += (p.vx + Math.sin(p.idade * 2.2 + p.fase) * p.balanco) * dt;
      p.y += p.vy * dt;
      p.giro += p.rotacao * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      ctx.globalAlpha = limitar(0, 1, (p.vida - p.idade) / (p.vida * 0.35));
      ctx.fillStyle = ctx.strokeStyle = p.cor;
      p.desenho(ctx, p.tamanho, p);
      ctx.restore();
    }
    if (!cena && !partes.length) {
      ligado = false;
      gsap.ticker.remove(quadro);
    }
  }

  function ligar() {
    if (ligado) return;
    ligado = true;
    ajustar();
    gsap.ticker.add(quadro);
  }
  addEventListener("resize", () => ligado && ajustar());

  return {
    encenar(desenhar, duracao) {
      if (calmo) return;
      cena = { desenhar, duracao, inicio: gsap.ticker.time };
      ligar();
    },
    soltar(quantidade, molde) {
      if (calmo) return;
      partes.push(...Array.from({ length: quantidade }, (_, i) => ({
        x: 0, y: 0, vx: 0, vy: 0, peso: 0, atrito: 0, giro: 0, rotacao: 0, balanco: 0, tamanho: 10,
        vida: 1.5, idade: 0, fase: entre(0, 6.28), cor: TINTAS.papel, ...molde(i),
      })));
      ligar();
    },
  };
})();

/* Desenhos pequenos, usados como partículas */
const DESENHOS = {
  grao(ctx, t) { ctx.fillRect(-t / 2, -t / 2, t, t); },
  bolha(ctx, t) {
    ctx.beginPath();
    ctx.arc(0, 0, t / 2, 0, 6.3);
    ctx.fill();
  },
  nota(ctx, t) {
    ctx.lineWidth = t * 0.12;
    ctx.beginPath();
    ctx.ellipse(-t * 0.14, t * 0.34, t * 0.2, t * 0.15, -0.4, 0, 6.3);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(t * 0.04, t * 0.32);
    ctx.lineTo(t * 0.04, -t * 0.45);
    ctx.quadraticCurveTo(t * 0.12, -t * 0.2, t * 0.36, -t * 0.12);
    ctx.stroke();
  },
  faisca(ctx, t) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const raio = i % 2 ? t * 0.14 : t * 0.5;
      ctx.lineTo(Math.cos((i * Math.PI) / 4) * raio, Math.sin((i * Math.PI) / 4) * raio);
    }
    ctx.fill();
  },
  carta(ctx, t) {
    ctx.fillRect(-t / 2, -t * 0.33, t, t * 0.66);
    ctx.strokeStyle = TINTAS["papel-sombra"];
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-t / 2, -t * 0.33);
    ctx.lineTo(0, t * 0.08);
    ctx.lineTo(t / 2, -t * 0.33);
    ctx.stroke();
    ctx.fillStyle = TINTAS.brasa;
    ctx.beginPath();
    ctx.arc(0, t * 0.08, t * 0.1, 0, 6.3);
    ctx.fill();
  },
  papelSolto(ctx, t) {
    ctx.fillRect(-t * 0.36, -t / 2, t * 0.72, t);
    ctx.fillStyle = TINTAS["papel-sombra"];
    for (let i = -1; i < 3; i++) ctx.fillRect(-t * 0.24, i * t * 0.16, t * 0.48, 2);
  },
  paraquedas(ctx, t, p) {
    ctx.rotate(Math.sin(p.idade * 2.2 + p.fase) * 0.22);
    ctx.beginPath();
    ctx.arc(0, 0, t / 2, Math.PI, 0);
    for (let i = 3; i >= 0; i--) ctx.quadraticCurveTo(-t / 2 + (i + 0.5) * t * 0.25, -t * 0.1, -t / 2 + i * t * 0.25, 0);
    ctx.fill();
    ctx.strokeStyle = TINTAS.tinta;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const x of [-0.5, -0.17, 0.17, 0.5]) {
      ctx.moveTo(x * t, 0);
      ctx.lineTo(0, t * 0.62);
    }
    ctx.stroke();
    // O presente que desce pendurado
    ctx.fillStyle = TINTAS.brasa;
    ctx.fillRect(-t * 0.15, t * 0.6, t * 0.3, t * 0.28);
    ctx.fillStyle = TINTAS.amarelo;
    ctx.fillRect(-t * 0.03, t * 0.6, t * 0.06, t * 0.28);
  },
};

const tremer = (forca = 8, duracao = 0.5) => !calmo && gsap.fromTo("#sessao", { x: 0 }, {
  keyframes: { x: [0, -forca, forca, -forca * 0.7, forca * 0.6, -forca * 0.3, 0], y: [0, forca * 0.5, -forca * 0.5, forca * 0.3, 0] },
  duration: duracao, overwrite: true, clearProps: "transform",
});

/* ---------- Favorito 1: As Branquelas ---------- */

let vezesCarro = 0;
$("fav-carro").addEventListener("click", () => {
  legendar(FALAS.carro[vezesCarro % FALAS.carro.length]);
  vezesCarro += 1;
  if (calmo) return;
  gsap.timeline({ overwrite: true })
    .to("#carro", { y: -34, rotation: -4, svgOrigin: "200 260", duration: 0.2, ease: "power2.out" })
    .to("#carro", { y: 0, rotation: 3, duration: 0.18, ease: "power2.in" })
    .to("#carro", { y: -18, rotation: -2, duration: 0.15, ease: "power2.out" })
    .to("#carro", { y: 0, rotation: 0, duration: 0.7, ease: "bounce.out" });
  const { x, y } = meioDe($("carro"));
  palco.soltar(16, () => ({
    desenho: DESENHOS.nota, cor: sortear([TINTAS.tinta, TINTAS.brasa, TINTAS["flor-1"], TINTAS.folha]), tamanho: entre(30, 62),
    x: x + entre(-70, 70), y: y - 30, vx: entre(-260, 260), vy: entre(-460, -160), peso: -40, atrito: 1.1, rotacao: entre(-1, 1), balanco: 60, vida: entre(1.6, 2.8),
  }));
});

/* ---------- Favorito 2: Sociedade dos Poetas Mortos ---------- */

const SENTADO = 52; // quanto cada aluno desce para sentar atrás da mesa
const LUGARES = [[70, 194, 0.78], [157, 190, 0.78], [243, 190, 0.78], [330, 194, 0.78], [104, 250, 1], [200, 256, 1], [296, 250, 1]];
const CASACOS = ["tinta", "folha", "flor-1", "brasa"];
$("turma").innerHTML = LUGARES.map(([x, y, tamanho], i) => `
  <g class="lugar" transform="translate(${x} ${y}) scale(${tamanho})">
    <g class="aluno" transform="translate(0 ${SENTADO})">
      <path fill="${TINTAS.noite}" d="M-13-42H13L11 0H2L0-30-2 0H-11Z"/>
      <path fill="${TINTAS[CASACOS[i % CASACOS.length]]}" d="M-19-40q-4-40 8-46h22q12 6 8 46Z"/>
      <path fill="${TINTAS.papel}" d="M-6-86H6L0-62Z"/>
      <path fill="${TINTAS.brasa}" d="M-2.500-80h5L4-60 0-54-4-60Z"/>
      <circle cy="-101" r="15" fill="${TINTAS["areia-1"]}"/>
      <path fill="${TINTAS.noite}" d="M-16-101q-2-19 16-19t16 19q-8-${4 + (i % 3) * 3}-16-${4 + (i % 3) * 3}t-16 ${4 + (i % 3) * 3}Z"/>
    </g>
    <path fill="${TINTAS["areia-3"]}" d="M-34 6h68v52h-68z"/><path fill="${TINTAS["areia-2"]}" d="M-40 0h80v9h-80z"/>
  </g>`).join("");
const alunos = todos("#turma .aluno").map((el) => ({ el, dePe: false }));

function moverAluno(aluno, dePe, espera = 0) {
  aluno.dePe = dePe;
  const y = dePe ? 0 : SENTADO;
  if (calmo) aluno.el.setAttribute("transform", `translate(0 ${y})`);
  else gsap.to(aluno.el, { y, duration: dePe ? 0.55 : 0.35, delay: espera, ease: dePe ? "back.out(2.2)" : "power2.in", overwrite: true });
}
$("fav-turma").addEventListener("click", (e) => {
  if (alunos.every((a) => a.dePe)) {
    alunos.forEach((a, i) => moverAluno(a, false, i * 0.05));
    gsap.to("#luz-janela", { opacity: 0, duration: 0.4 });
    return;
  }
  const tocado = alunos.find((a) => a.el.parentNode.contains(e.target) && !a.dePe);
  moverAluno(tocado ?? alunos.find((a) => !a.dePe), true);
  const faltam = alunos.filter((a) => !a.dePe).length;
  if (faltam) {
    legendar(faltam === 1 ? "Falta um." : `Faltam ${faltam}.`, 1.8);
    return;
  }
  legendar(FALAS.turma, 6);
  gsap.to("#luz-janela", { opacity: 0.45, duration: calmo ? 0.01 : 1.2 });
  const { x, y } = meioDe($("turma"));
  palco.soltar(34, () => ({
    desenho: DESENHOS.papelSolto, tamanho: entre(22, 42), x: x + entre(-140, 140), y: y + 40,
    vx: entre(-320, 320), vy: entre(-760, -320), peso: 420, atrito: 1, rotacao: entre(-4, 4), balanco: 80, vida: entre(2.4, 3.8),
  }));
});

/* ---------- Favorito 3: Esposa de Mentirinha ---------- */

const botaoAnel = $("fav-anel");
const brilhar = (onde, quantidade = 14) => palco.soltar(quantidade, () => ({
  desenho: DESENHOS.faisca, cor: sortear([TINTAS.papel, TINTAS.amarelo]), tamanho: entre(14, 38), ...onde,
  vx: entre(-260, 260), vy: entre(-300, 120), atrito: 2, rotacao: entre(-3, 3), vida: entre(0.7, 1.5),
}));
botaoAnel.addEventListener("click", () => {
  const aberta = botaoAnel.getAttribute("aria-expanded") === "true";
  legendar(FALAS.anel);
  if (aberta) {
    if (calmo) return;
    gsap.fromTo("#anel", { scaleX: 1 }, { keyframes: { scaleX: [1, -1, 1, -1, 1] }, svgOrigin: "200 204", duration: 1.3, ease: "power2.out" });
    brilhar(meioDe($("anel")));
    return;
  }
  botaoAnel.setAttribute("aria-expanded", "true");
  if (calmo) return;
  gsap.timeline()
    .to("#tampa", { rotation: -104, y: 54, svgOrigin: "134 232", duration: 0.7, ease: "back.out(1.6)" })
    .fromTo("#anel", { y: 74 }, { y: -42, duration: 1, ease: "elastic.out(1, 0.5)" }, 0.12)
    .add(() => brilhar(meioDe($("anel")), 20), 0.35);
});

/* ---------- Favorito 4: Harry Potter ---------- */

$("velas-no-ar").innerHTML = [[7, 9], [20, 22], [34, 6], [50, 14], [64, 5], [77, 20], [90, 10], [12, 40], [88, 42]].map(([x, y], i) => `
  <span class="vela-no-ar" style="left:${x}%;top:${y}%;--h:${2 + (i % 3) * 0.7}rem;--ritmo:${2.4 + (i % 4) * 0.5}s;--atraso:-${i * 0.7}s"><span class="chama"></span></span>`).join("");

const botaoCarta = $("fav-carta");
botaoCarta.addEventListener("click", () => {
  const primeira = botaoCarta.getAttribute("aria-expanded") !== "true";
  botaoCarta.setAttribute("aria-expanded", "true");
  legendar(FALAS.carta, 7);
  if (calmo) return;
  if (primeira) {
    gsap.timeline()
      .to("#lacre", { scale: 1.5, rotation: 30, opacity: 0, svgOrigin: "200 232", duration: 0.35, ease: "power2.in" })
      .to("#aba", { scaleY: -1, svgOrigin: "200 150", duration: 0.45, ease: "power2.inOut" }, 0.2)
      .to("#carta-bruxa", { y: -112, duration: 0.9, ease: "back.out(1.5)" }, 0.5);
  }
  // As cartas invadem a tela por todos os lados
  palco.soltar(46, () => {
    const lado = Math.random() < 0.5 ? -1 : 1;
    return {
      desenho: DESENHOS.carta, tamanho: entre(38, 84), x: innerWidth / 2 - lado * (innerWidth / 2 + 60), y: entre(0, innerHeight * 0.8),
      vx: lado * entre(260, 760), vy: entre(-260, 60), peso: entre(90, 220), atrito: 0.35, rotacao: entre(-2.4, 2.4), balanco: 70, vida: entre(2.6, 4), idade: -entre(0.3, 1.7),
    };
  });
});

/* ---------- Multiverso ---------- */

const herois = $("herois");
$("quadrinhos").append(...VARIANTES.map(({ nome, legenda: texto }) => {
  const quadro = document.createElement("li");
  quadro.className = "quadro";
  quadro.innerHTML = `<p class="quadro-nome"></p><p class="quadro-legenda"></p>`;
  quadro.firstChild.textContent = nome;
  quadro.lastChild.textContent = texto;
  return quadro;
}));

const teias = (() => {
  const canvas = $("teias");
  const ctx = canvas.getContext("2d");
  const VIDA = 6;
  let largura = 0;
  let altura = 0;
  let lancadas = [];
  let cantos = calmo ? 1 : 0; // 0 a 1: as teias dos cantos crescem ao chegar

  const novosRaios = (quantos, arco = Math.PI * 2, inicio = entre(0, 6.28)) => (
    Array.from({ length: quantos }, (_, i) => ({ angulo: inicio + (i / (arco > 6 ? quantos : quantos - 1)) * arco + (arco > 6 ? entre(-0.14, 0.14) : 0), tamanho: entre(0.82, 1.12) })));
  const CANTO_E = novosRaios(6, Math.PI / 2, 0).map((r) => ({ ...r, tamanho: 1 }));
  const CANTO_D = novosRaios(6, Math.PI / 2, Math.PI / 2).map((r) => ({ ...r, tamanho: 1 }));

  // Fios saindo do centro, ligados por arcos que afundam para dentro.
  function desenharTeia(x, y, raio, raios, fechada, voltas = 5) {
    const ponto = (r, parte) => [x + Math.cos(r.angulo) * raio * r.tamanho * parte, y + Math.sin(r.angulo) * raio * r.tamanho * parte];
    ctx.beginPath();
    for (const r of raios) {
      ctx.moveTo(x, y);
      ctx.lineTo(...ponto(r, 1.12));
    }
    for (let v = 1; v <= voltas; v++) {
      const parte = v / voltas;
      for (let i = 0; i < raios.length - (fechada ? 0 : 1); i++) {
        const a = raios[i];
        const b = raios[(i + 1) % raios.length];
        const [ax, ay] = ponto(a, parte);
        const [bx, by] = ponto(b, parte);
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(x + ((ax + bx) / 2 - x) * 0.8, y + ((ay + by) / 2 - y) * 0.8, bx, by);
      }
    }
    ctx.stroke();
  }

  function desenhar(tempo) {
    const escala = Math.min(devicePixelRatio || 1, 2);
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, largura, altura);
    ctx.strokeStyle = TINTAS.papel;
    ctx.lineCap = "round";
    const grande = Math.min(largura * 0.4, 300) * cantos;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 1.8;
    if (grande > 2) {
      desenharTeia(0, 0, grande * 0.62, CANTO_E, false);
      desenharTeia(largura, 0, grande, CANTO_D, false, 6);
    }
    lancadas = lancadas.filter((t) => tempo - t.inicio < VIDA);
    for (const t of lancadas) {
      const s = calmo ? 1 : tempo - t.inicio;
      const fio = limitar(0, 1, s / 0.13);
      const abre = limitar(0, 1, (s - 0.12) / 0.28);
      const salto = 1 + 2.7 * (abre - 1) ** 3 + 1.7 * (abre - 1) ** 2;
      ctx.globalAlpha = limitar(0, 1, VIDA - s);
      const px = t.ox + (t.x - t.ox) * fio;
      const py = t.oy + (t.y - t.oy) * fio;
      const frouxo = Math.sin(limitar(0, 1, s / 0.8) * Math.PI * 5) * (1 - limitar(0, 1, s / 0.8)) * 36; // o fio vibra e para
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(t.ox, t.oy);
      ctx.quadraticCurveTo((t.ox + px) / 2 + frouxo, (t.oy + py) / 2 + frouxo * 0.5, px, py);
      ctx.stroke();
      ctx.lineWidth = 2.2;
      if (abre > 0) desenharTeia(t.x, t.y, t.raio * salto, t.raios, true);
    }
  }

  new ResizeObserver(() => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    largura = canvas.clientWidth;
    altura = canvas.clientHeight;
    canvas.width = largura * escala;
    canvas.height = altura * escala;
    desenhar(gsap.ticker.time);
  }).observe(canvas);
  if (!calmo) enquantoVisivel(canvas, desenhar);

  return {
    crescer: () => gsap.to({ n: 0 }, { n: 1, duration: 1.1, ease: "back.out(1.4)", onUpdate() { cantos = this.targets()[0].n; } }),
    // x e y em relação à cena
    lancar(x, y) {
      lancadas = [...lancadas, {
        x, y, ox: x < largura / 2 ? largura : 0, oy: y - innerHeight * entre(0.45, 0.75),
        raio: entre(54, 92), raios: novosRaios(9), inicio: gsap.ticker.time,
      }].slice(-12);
      desenhar(gsap.ticker.time);
    },
  };
})();

const quadros = todos(".quadro");
function acertarQuadro(quadro) {
  if (calmo || !quadro) return;
  gsap.fromTo(quadro, { scale: 0.93 }, { keyframes: { rotation: [0, -5, 4, -3, 2, 0] }, scale: 1, duration: 0.7, delay: 0.12, ease: "power2.out", overwrite: true });
}
herois.addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  const caixa = herois.getBoundingClientRect();
  teias.lancar(e.clientX - caixa.left, e.clientY - caixa.top);
  acertarQuadro(e.target.closest(".quadro"));
});
let proximoAlvo = 0;
$("lancar-teia").addEventListener("click", () => {
  const quadro = quadros[proximoAlvo++ % quadros.length];
  const caixa = herois.getBoundingClientRect();
  const { x, y } = meioDe(quadro);
  teias.lancar(x - caixa.left + entre(-30, 30), y - caixa.top + entre(-30, 30));
  acertarQuadro(quadro);
});

/* O estalo: metade das letras vira pó. No segundo toque, tudo volta. */
let letrasHerois = []; // preenchido quando as animações estão ligadas
let sumidos = [];
const botaoEstalo = $("estalo");
botaoEstalo.addEventListener("click", () => {
  const voltar = sumidos.length > 0;
  botaoEstalo.setAttribute("aria-pressed", !voltar);
  botaoEstalo.textContent = voltar ? "Estalar os dedos" : "Desfazer o estalo";
  legendar(voltar ? FALAS.volta : FALAS.estalo);
  if (voltar) {
    if (calmo) sumidos.forEach((el) => el.classList.remove("sumiu"));
    else gsap.to(sumidos, { opacity: 1, x: 0, y: 0, rotation: 0, duration: 0.9, stagger: { each: 0.02, from: "random" }, ease: "back.out(1.7)", overwrite: true });
    sumidos = [];
    return;
  }
  const alvos = letrasHerois.length ? letrasHerois : quadros;
  sumidos = gsap.utils.shuffle([...alvos]).slice(0, Math.ceil(alvos.length / 2));
  if (calmo) {
    sumidos.forEach((el) => el.classList.add("sumiu"));
    return;
  }
  gsap.to(sumidos, { opacity: 0, x: () => entre(12, 50), y: () => entre(-34, 4), rotation: () => entre(-25, 25), duration: 0.9, stagger: { amount: 1.4 }, ease: "power1.in", overwrite: true });
  sumidos.forEach((el, i) => {
    const caixa = el.getBoundingClientRect();
    if (caixa.bottom < 0 || caixa.top > innerHeight) return;
    const tinta = getComputedStyle(el).color;
    palco.soltar(limitar(8, 34, Math.round((caixa.width * caixa.height) / 60)), () => ({
      desenho: DESENHOS.grao, cor: tinta, tamanho: entre(2, 5.5), x: entre(caixa.left, caixa.right), y: entre(caixa.top, caixa.bottom),
      vx: entre(30, 190), vy: entre(-130, 10), peso: -26, balanco: 40, rotacao: entre(-5, 5), vida: entre(1, 2.3), idade: -(i / sumidos.length) * 1.4 - 0.3,
    }));
  });
});

/* ---------- Arrakis ---------- */

$("verme-aneis").innerHTML = Array.from({ length: 8 }, (_, i) => `<path d="M${58 - i * 1.5} ${232 + i * 36}q92 ${34 - i}  ${184 + i} 0"/>`).join("");
$("verme-dentes").innerHTML = [[26, 84, 73, 44], [18, 52, 45, 24]].map(([quantos, rx, ry, fundo]) => (
  Array.from({ length: quantos }, (_, i) => {
    const ponto = (angulo, menos) => `${(150 + Math.cos(angulo) * (rx - menos)).toFixed(1)} ${(122 + Math.sin(angulo) * (ry - menos)).toFixed(1)}`;
    const a = (i / quantos) * Math.PI * 2;
    return `<path d="M${ponto(a - 0.07, 0)}L${ponto(a + 0.07, 0)}L${ponto(a, fundo * 0.62)}Z"/>`;
  }).join(""))).join("");

let batidas = 0;
let vermeSolto = false;
const areiaVoa = (x, y, quantidade, forca) => palco.soltar(quantidade, () => ({
  desenho: DESENHOS.bolha, cor: sortear([TINTAS["areia-1"], TINTAS["areia-2"], TINTAS["areia-3"]]), tamanho: entre(4, 17),
  x: x + entre(-70, 70), y, vx: entre(-forca, forca) * 0.6, vy: entre(-forca, -forca * 0.2), peso: 900, atrito: 0.4, vida: entre(0.9, 2),
}));

function sairVerme() {
  const verme = $("verme");
  legendar(FALAS.deserto[2], 6);
  if (calmo) {
    verme.classList.toggle("saiu");
    return;
  }
  vermeSolto = true;
  const deserto = $("deserto").getBoundingClientRect();
  const x = deserto.left + deserto.width * 0.58;
  const y = deserto.top + deserto.height * 0.72;
  tremer(12, 1.4);
  areiaVoa(x, y, 110, 1000);
  gsap.timeline({ onComplete: () => { vermeSolto = false; } })
    .set(verme, { autoAlpha: 1 })
    .fromTo(verme, { yPercent: 115, rotation: 9 }, { yPercent: 0, rotation: -5, transformOrigin: "50% 100%", duration: 1.3, ease: "back.out(1.2)" })
    .to(verme, { rotation: 4, duration: 0.9, ease: "sine.inOut", repeat: 2, yoyo: true })
    .fromTo("#verme-dentes", { scale: 1 }, { scale: 0.72, svgOrigin: "150 122", duration: 0.45, repeat: 5, yoyo: true, ease: "sine.inOut" }, 1)
    .add(() => areiaVoa(x, y, 60, 700), ">-0.3")
    .to(verme, { yPercent: 115, rotation: 8, duration: 1.1, ease: "power2.in" }, "<")
    .set(verme, { autoAlpha: 0 });
}

$("bater").addEventListener("click", () => {
  if (vermeSolto) return;
  batidas += 1;
  if (batidas === 3) {
    batidas = 0;
    sairVerme();
    return;
  }
  legendar(FALAS.deserto[batidas - 1], 2.5);
  if (calmo) return;
  tremer(4 + batidas * 3, 0.5);
  const deserto = $("deserto").getBoundingClientRect();
  areiaVoa(deserto.left + deserto.width * 0.58, deserto.top + deserto.height * 0.72, 22 * batidas, 340 * batidas);
  gsap.fromTo(".duna-meio", { scaleY: 1 }, { keyframes: { scaleY: [1, 1 + batidas * 0.09, 0.97, 1] }, transformOrigin: "50% 100%", duration: 0.7, overwrite: "auto" });
});

/* ---------- Efeitos especiais ---------- */

const suave = (a, b, v) => {
  const t = limitar(0, 1, (v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// Sobe no começo, segura e desce no fim.
const envelope = (s, duracao, rampa = 0.5) => suave(0, rampa, s) * (1 - suave(duracao - rampa, duracao, s));
function cobrir(ctx, w, h, tinta, opacidade) {
  ctx.globalAlpha = opacidade;
  ctx.fillStyle = tinta;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;
}

const EFEITOS = {
  brasas() {
    palco.encenar((ctx, s, w, h) => {
      const fogo = ctx.createLinearGradient(0, h, 0, h * 0.3);
      fogo.addColorStop(0, TINTAS.arrakis);
      fogo.addColorStop(1, "transparent");
      ctx.globalAlpha = envelope(s, 4.5, 0.8) * (0.72 + Math.sin(s * 13) * 0.05);
      ctx.fillStyle = fogo;
      ctx.fillRect(0, 0, w, h);
    }, 4.5);
    palco.soltar(150, () => ({
      desenho: DESENHOS.bolha, cor: sortear([TINTAS.amarelo, TINTAS.arrakis, TINTAS.dourado, TINTAS.brasa]), tamanho: entre(3, 13),
      x: entre(0, innerWidth), y: innerHeight + 10, vx: entre(-50, 50), vy: entre(-620, -220), balanco: 130, vida: entre(1.6, 3), idade: -entre(0, 2.4),
    }));
  },

  paraquedas() {
    palco.soltar(26, () => ({
      desenho: DESENHOS.paraquedas, cor: sortear(FESTA), tamanho: entre(50, 104), x: entre(0, innerWidth), y: -110,
      vy: entre(130, 260), balanco: 60, vida: innerHeight / 130 + 1.5, idade: -entre(0, 2.6),
    }));
  },

  // Chão em perspectiva: as placas acendem por onde o passo passa.
  piso() {
    const cores = [TINTAS.amarelo, TINTAS.papel, TINTAS.rosa, TINTAS.azul];
    palco.encenar((ctx, s, w, h) => {
      const forca = envelope(s, 5);
      cobrir(ctx, w, h, TINTAS.noite, forca * 0.82);
      const colunas = w < 700 ? 6 : 10;
      const linhas = 7;
      const topo = h * 0.38;
      const ponto = (c, l) => {
        const fundo = (l / linhas) ** 1.7;
        return [w / 2 + (c - colunas / 2) * (w / colunas) * (0.45 + fundo * 1.25), topo + (h - topo) * fundo];
      };
      const passo = Math.floor(s * 4.2);
      for (let l = 0; l < linhas; l++) {
        for (let c = 0; c < colunas; c++) {
          let luz = 0.1;
          for (let p = 0; p < 5; p++) {
            const n = passo - p;
            const pc = Math.round((Math.sin(n * 0.7) * 0.5 + 0.5) * (colunas - 1));
            const pl = 2 + ((n * 3) % (linhas - 2));
            if (pc === c && pl === l) luz = Math.max(luz, 1 - (s * 4.2 - n) / 5);
            if (Math.abs(pc - c) + Math.abs(pl - l) === 1) luz = Math.max(luz, 0.5 - (s * 4.2 - n) / 10);
          }
          ctx.globalAlpha = forca * luz;
          ctx.fillStyle = cores[(l * 3 + c) % cores.length];
          ctx.beginPath();
          const folga = 0.05;
          ctx.moveTo(...ponto(c + folga, l + folga));
          ctx.lineTo(...ponto(c + 1 - folga, l + folga));
          ctx.lineTo(...ponto(c + 1 - folga, l + 1 - folga));
          ctx.lineTo(...ponto(c + folga, l + 1 - folga));
          ctx.fill();
        }
      }
    }, 5);
  },

  // Só dois clarões, fracos e espaçados, para não incomodar quem é sensível a luz.
  raios() {
    const riscar = (ctx, raio) => {
      ctx.beginPath();
      raio.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    };
    const criar = (x) => {
      const pontos = [[x, -10]];
      while (pontos.at(-1)[1] < innerHeight * 0.8) {
        const [px, py] = pontos.at(-1);
        pontos.push([px + entre(-60, 60), py + entre(30, 80)]);
      }
      const galho = pontos.slice(3, 9).map(([px, py], i) => [px + i * entre(16, 40), py + i * 8]);
      return [pontos, galho];
    };
    const descargas = [{ quando: 0.6, raios: criar(innerWidth * 0.3) }, { quando: 1.9, raios: criar(innerWidth * 0.68) }];
    descargas.forEach(({ quando }) => gsap.delayedCall(quando, tremer, [9, 0.5]));
    palco.encenar((ctx, s, w, h) => {
      cobrir(ctx, w, h, TINTAS.noite, envelope(s, 3.6) * 0.85);
      for (const { quando, raios } of descargas) {
        const depois = s - quando;
        if (depois < 0 || depois > 0.8) continue;
        const forca = 1 - depois / 0.8;
        cobrir(ctx, w, h, TINTAS.azul, forca * 0.28);
        ctx.globalAlpha = forca;
        ctx.lineJoin = "round";
        for (const [tinta, grossura] of [[TINTAS["flor-2"], 16], [TINTAS["flor-5"], 5]]) {
          ctx.strokeStyle = tinta;
          ctx.lineWidth = grossura;
          riscar(ctx, raios[0]);
          ctx.lineWidth = grossura * 0.5;
          riscar(ctx, raios[1]);
        }
      }
    }, 3.6);
  },

  lanterna() {
    const luz = { x: innerWidth / 2, y: innerHeight / 2 };
    let guiada = false;
    const guiar = (e) => {
      guiada = true;
      luz.ax = e.clientX;
      luz.ay = e.clientY;
    };
    // Guarda o toque para a tela não rolar enquanto ela procura.
    const segurar = (e) => e.preventDefault();
    addEventListener("pointermove", guiar);
    addEventListener("pointerdown", guiar);
    addEventListener("touchmove", segurar, { passive: false });
    gsap.delayedCall(7, () => {
      removeEventListener("pointermove", guiar);
      removeEventListener("pointerdown", guiar);
      removeEventListener("touchmove", segurar);
    });
    gsap.delayedCall(5.2, legendar, ["Achei a culpada: a Dona moça. Roubou a cena.", 4]);
    palco.encenar((ctx, s, w, h) => {
      const alvoX = guiada ? luz.ax : w * (0.5 + Math.sin(s * 1.3) * 0.32);
      const alvoY = guiada ? luz.ay : h * (0.45 + Math.sin(s * 2.1) * 0.22);
      luz.x += (alvoX - luz.x) * 0.2;
      luz.y += (alvoY - luz.y) * 0.2;
      cobrir(ctx, w, h, TINTAS.noite, envelope(s, 7, 0.35) * 0.96);
      const raio = Math.min(w, h) * 0.3 + suave(5.6, 7, s) * Math.max(w, h);
      const foco = ctx.createRadialGradient(luz.x, luz.y, raio * 0.6, luz.x, luz.y, raio);
      foco.addColorStop(0, "black");
      foco.addColorStop(1, "transparent");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = foco;
      ctx.fillRect(0, 0, w, h);
    }, 7);
  },

  onda() {
    const camadas = [[TINTAS["flor-1"], 0, 46, 0.6], [TINTAS.mar, 0.16, 38, 1.1], [TINTAS["flor-2"], 0.3, 30, 1.7]];
    palco.encenar((ctx, s, w, h) => {
      const mare = Math.sin(Math.PI * limitar(0, 1, s / 4)) ** 0.7;
      camadas.forEach(([tinta, atraso, crista, ritmo], i) => {
        const nivel = h - mare * h * (0.86 - atraso);
        const topoEm = (x) => nivel + Math.sin(x / (w * 0.16) + s * 3 * ritmo + i * 2) * crista + Math.sin(x / 46 - s * 4) * 6;
        for (const [pintura, sobe] of [[TINTAS.papel, 13], [tinta, 0]]) { // a espuma vem antes, um pouco mais alta
          ctx.fillStyle = pintura;
          ctx.beginPath();
          ctx.moveTo(0, h + 80);
          for (let x = 0; x <= w + 12; x += 12) ctx.lineTo(x, topoEm(x) - sobe);
          ctx.lineTo(w + 12, h + 80);
          ctx.fill();
        }
      });
    }, 4);
    palco.soltar(70, () => ({
      desenho: DESENHOS.bolha, cor: TINTAS["flor-5"], tamanho: entre(4, 16), x: entre(0, innerWidth), y: innerHeight * entre(0.25, 0.6),
      vx: entre(-60, 60), vy: entre(-320, -90), peso: 560, vida: entre(0.8, 1.6), idade: -entre(1, 2),
    }));
  },

  largada() {
    gsap.delayedCall(3.1, tremer, [10, 0.7]);
    const riscos = Array.from({ length: 46 }, () => ({ y: Math.random(), atraso: entre(0, 0.6), tamanho: entre(0.2, 0.6), grossura: entre(2, 10), cor: sortear(FESTA) }));
    palco.encenar((ctx, s, w, h) => {
      const apagou = s > 3.1;
      cobrir(ctx, w, h, TINTAS.noite, envelope(s, 4.9, 0.4) * 0.84);
      const lado = Math.min(w / 6.5, 110);
      const largada = apagou ? suave(3.4, 3.9, s) : 0;
      for (let i = 0; i < 5; i++) {
        const x = w / 2 + (i - 2) * lado * 1.15;
        const y = h * 0.34 - largada * h * 0.6;
        const acesa = !apagou && s > 0.5 + i * 0.45;
        ctx.globalAlpha = suave(0, 0.3, s);
        ctx.fillStyle = TINTAS.tinta;
        ctx.beginPath();
        ctx.roundRect(x - lado / 2, y - lado * 0.6, lado, lado * 1.2, lado * 0.16);
        ctx.fill();
        ctx.fillStyle = acesa ? TINTAS.brasa : TINTAS.noite;
        ctx.beginPath();
        ctx.arc(x, y, lado * 0.34, 0, 6.3);
        ctx.fill();
      }
      if (!apagou) return;
      for (const r of riscos) {
        const t = (s - 3.1 - r.atraso) / 0.55;
        if (t < 0 || t > 1.6) continue;
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = r.cor;
        ctx.fillRect(w * (t * 1.6 - r.tamanho - 0.3), r.y * h, w * r.tamanho, r.grossura);
      }
    }, 4.9);
  },

  fita() {
    let sorteada = faixa;
    while (sorteada === faixa) sorteada = Math.floor(Math.random() * MUSICAS.length);
    tocarFaixa(sorteada);
    const caixa = miniCartao.getBoundingClientRect();
    palco.soltar(18, () => ({
      desenho: DESENHOS.nota, cor: sortear(FESTA), tamanho: entre(26, 56), x: entre(caixa.left, caixa.right), y: caixa.top,
      vx: entre(-120, 120), vy: entre(-620, -260), atrito: 0.8, balanco: 80, rotacao: entre(-1, 1), vida: entre(1.6, 2.8),
    }));
    return MUSICAS[sorteada].titulo;
  },

  voo() {
    const caminho = (t) => [innerWidth * (-0.2 + t * 1.4), innerHeight * (0.95 - Math.sin(t * 1.9) * 0.82)];
    gsap.delayedCall(0.55, tremer, [14, 0.8]);
    palco.encenar((ctx, s, w) => {
      const frente = s / 0.95;
      ctx.lineCap = "round";
      for (const [tinta, desvio, atraso] of [[TINTAS.brasa, -18, 0], [TINTAS.amarelo, 0, 0.05], [TINTAS["flor-1"], 18, 0.1]]) {
        for (let i = 0; i < 26; i++) {
          const t = frente - atraso - i * 0.018;
          if (t < 0 || t > 1.15) continue;
          const [x, y] = caminho(t);
          const [x2, y2] = caminho(t - 0.02);
          ctx.globalAlpha = 1 - i / 26;
          ctx.strokeStyle = tinta;
          ctx.lineWidth = Math.max(2, (1 - i / 26) * Math.min(w * 0.05, 34));
          ctx.beginPath();
          ctx.moveTo(x, y + desvio);
          ctx.lineTo(x2, y2 + desvio);
          ctx.stroke();
        }
      }
    }, 1.8);
    palco.soltar(60, (i) => {
      const [x, y] = caminho(i / 60);
      return {
        desenho: DESENHOS.faisca, cor: sortear([TINTAS.papel, TINTAS.amarelo]), tamanho: entre(10, 28), x, y: y + entre(-30, 30),
        vx: entre(-90, 90), vy: entre(-60, 160), atrito: 1, rotacao: entre(-4, 4), vida: entre(0.7, 1.6), idade: -(i / 60) * 0.95,
      };
    });
  },
};

const ICONES = {
  brasas: `<path d="M20 5c2 7 10 10 10 19a10 10 0 0 1-20 0c0-5 3-7 4-11 3 2 4 4 4 7 3-4 3-9 2-15Z"/>`,
  paraquedas: `<path d="M5 18a15 13 0 0 1 30 0ZM5 18l12 12M35 18 23 30M20 18v12M16 30h8v6h-8z"/>`,
  piso: `<path d="M11 12h18l7 18H4ZM7 22h26M20 12v18"/>`,
  raios: `<path d="M23 4 9 23h10l-3 13 15-20H21Z"/>`,
  lanterna: `<circle cx="17" cy="17" r="11"/><path d="m25 25 10 10"/>`,
  onda: `<path d="M4 27c6 0 6-17 17-17 7 0 10 5 9 10-4-4-10-1-8 4 2 4 9 4 14 0M4 34c5-4 9-4 14 0s9 4 18 0"/>`,
  largada: `<path d="M9 5v31M9 7h24l-5 7 5 7H9M17 7v14M25 7v14M9 14h19"/>`,
  fita: `<rect x="4" y="9" width="32" height="22" rx="3"/><circle cx="14" cy="18" r="3.500"/><circle cx="26" cy="18" r="3.500"/><path d="m10 31 3-5h14l3 5"/>`,
  voo: `<path d="M5 33C13 30 22 23 34 7M34 7l-11 2M34 7l-1 11M6 22c4-1 8-3 11-6M17 35c4-2 8-5 11-9"/>`,
};

$("bilhetes").append(...BILHETES.map((bilhete) => {
  const item = document.createElement("li");
  const inteiras = Math.floor(bilhete.nota);
  const estrelas = "★".repeat(inteiras) + (bilhete.nota % 1 ? "½" : "");
  item.innerHTML = `<button type="button" class="bilhete"><span class="bilhete-icone" aria-hidden="true"><svg viewBox="0 0 40 40">${ICONES[bilhete.efeito]}</svg></span>
    <span class="bilhete-texto"><span class="bilhete-filme"></span><span class="bilhete-nota" aria-hidden="true">${estrelas}${bilhete.curtiu ? " ♥" : ""}</span></span></button>`;
  item.querySelector(".bilhete-filme").textContent = bilhete.filme;
  item.style.setProperty("--cor-bilhete", `var(${bilhete.cor})`);
  item.firstChild.addEventListener("click", () => {
    const extra = EFEITOS[bilhete.efeito]();
    legendar(extra ? `${bilhete.fala} ${extra}.` : bilhete.fala, 5);
    if (!calmo) gsap.fromTo(item, { rotationX: -35, scale: 0.94 }, { rotationX: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: true });
  });
  return item;
}));

/* ---------- Estante ---------- */

Object.assign(EFEITOS, {
  // Um olho se abre na tela e segue o dedo.
  olho() {
    const alvo = { x: innerWidth / 2, y: innerHeight / 2 };
    const pupila = { x: 0, y: 0 };
    const guiar = (e) => { alvo.x = e.clientX; alvo.y = e.clientY; };
    addEventListener("pointermove", guiar);
    gsap.delayedCall(4.2, () => removeEventListener("pointermove", guiar));
    palco.encenar((ctx, s, w, h) => {
      const forca = envelope(s, 4.2, 0.4);
      cobrir(ctx, w, h, TINTAS.noite, forca * 0.8);
      const piscada = Math.abs(s - 2.2) < 0.14 ? Math.abs(s - 2.2) / 0.14 : 1;
      const rx = Math.min(w * 0.44, 380);
      const ry = rx * 0.62 * forca * piscada;
      ctx.translate(w / 2, h * 0.42);
      ctx.beginPath();
      ctx.moveTo(-rx, 0);
      ctx.quadraticCurveTo(0, -ry * 2, rx, 0);
      ctx.quadraticCurveTo(0, ry * 2, -rx, 0);
      ctx.fillStyle = TINTAS.papel;
      ctx.fill();
      ctx.clip();
      const passeio = s < 1 ? Math.sin(s * 6) * 0.3 : 0;
      pupila.x += (limitar(-1, 1, (alvo.x - w / 2) / (w / 2)) * rx * 0.4 + passeio * rx - pupila.x) * 0.15;
      pupila.y += (limitar(-1, 1, (alvo.y - h * 0.42) / (h / 2)) * rx * 0.2 - pupila.y) * 0.15;
      for (const [tinta, raio, dx] of [[TINTAS.brasa, 0.36, 0], [TINTAS.amarelo, 0.27, 0], [TINTAS.noite, 0.18, 0], [TINTAS.papel, 0.05, -0.08]]) {
        ctx.fillStyle = tinta;
        ctx.beginPath();
        ctx.arc(pupila.x + dx * rx, pupila.y + dx * rx, raio * rx, 0, 6.3);
        ctx.fill();
      }
    }, 4.2);
  },

  // As cinco estrelas carimbam a tela, uma por uma, e o coração fecha.
  estrelas() {
    palco.encenar((ctx, s, w, h) => {
      const passo = Math.min(w / 6.6, 130);
      cobrir(ctx, w, h, TINTAS.noite, envelope(s, 3.8, 0.35) * 0.72);
      ctx.globalAlpha = 1 - suave(3.4, 3.8, s);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 6; i++) {
        const t = (s - 0.3 - i * 0.26) / 0.3;
        if (t < 0) continue;
        const cresce = t < 1 ? 3.4 - 2.4 * suave(0, 1, t) : 1;
        const bate = i === 5 && t > 1 ? 1 + Math.max(0, Math.sin(s * 9)) * 0.16 : 1;
        ctx.save();
        ctx.translate(w / 2 + (i - 2.5) * passo, h * 0.42);
        ctx.scale(cresce * bate, cresce * bate);
        ctx.fillStyle = i === 5 ? TINTAS.brasa : TINTAS.amarelo;
        ctx.font = `${passo}px Georgia, serif`;
        ctx.fillText(i === 5 ? "♥" : "★", 0, 0);
        ctx.restore();
      }
    }, 3.8);
  },

  // Uma estrela grande cruza o céu e se desfaz em outras.
  cadente() {
    const caminho = (t) => [innerWidth * (1.1 - t * 0.85), innerHeight * (-0.1 + t * 0.6)];
    palco.encenar((ctx, s, w, h) => cobrir(ctx, w, h, TINTAS.noite, envelope(s, 3.6, 0.4) * 0.84), 3.6);
    const estrela = (extra) => ({ desenho: DESENHOS.faisca, cor: sortear([TINTAS.papel, TINTAS.amarelo, TINTAS.rosa]), ...extra });
    palco.soltar(40, () => estrela({ tamanho: entre(8, 22), x: entre(0, innerWidth), y: entre(0, innerHeight * 0.8), rotacao: 0.4, vida: entre(1.6, 3.2), idade: -entre(0, 0.8) }));
    palco.soltar(70, (i) => {
      const [x, y] = caminho(i / 70);
      return estrela({ tamanho: entre(12, 40), x, y, vx: entre(-30, 60), vy: entre(-50, 40), rotacao: entre(-4, 4), vida: entre(0.6, 1.3), idade: -0.5 - (i / 70) * 0.8 });
    });
    const [fimX, fimY] = caminho(1);
    palco.soltar(1, () => estrela({ cor: TINTAS.amarelo, tamanho: 210, x: fimX, y: fimY, rotacao: 1.2, vida: 1.8, idade: -1.25 }));
    palco.soltar(40, () => estrela({ tamanho: entre(14, 46), x: fimX, y: fimY, vx: entre(-520, 520), vy: entre(-520, 520), atrito: 1.4, rotacao: entre(-4, 4), vida: entre(1, 2), idade: -1.3 }));
  },

  // A estante inteira flutua, com uma névoa vermelha em volta.
  levitar() {
    if (calmo) return;
    gsap.timeline()
      .to(".item", { y: () => entre(-150, -40), x: () => entre(-26, 26), rotation: () => entre(-28, 28), duration: 1.1, stagger: { each: 0.05, from: "random" }, ease: "back.out(1.6)", overwrite: true })
      .to(".item", { y: "+=22", duration: 0.6, repeat: 3, yoyo: true, ease: "sine.inOut" })
      .to(".item", { x: 0, y: 0, rotation: 0, duration: 0.6, stagger: 0.04, ease: "bounce.out", clearProps: "transform" });
    const caixa = $("movel").getBoundingClientRect();
    palco.soltar(130, () => ({
      desenho: DESENHOS.bolha, cor: sortear([TINTAS.teia, TINTAS.brasa, TINTAS.rosa]), tamanho: entre(4, 15), x: entre(caixa.left, caixa.right), y: entre(caixa.top, caixa.bottom),
      vx: entre(-60, 60), vy: entre(-150, -40), balanco: 190, vida: entre(1.4, 2.8), idade: -entre(0, 2),
    }));
  },

  // A cena vira ao contrário e volta.
  avesso() {
    if (calmo) return;
    gsap.timeline({ overwrite: true })
      .fromTo(".estante-dentro", { scaleX: 1 }, { scaleX: -1, duration: 0.7, ease: "back.inOut(1.5)" })
      .to(".estante-dentro", { scaleX: 1, duration: 0.7, delay: 1.8, ease: "back.inOut(1.5)", clearProps: "transform" });
  },

  vinil() {
    const opcoes = MUSICAS.map((m, i) => i).filter((i) => MUSICAS[i].artista === "Arctic Monkeys" && i !== faixa);
    const sorteada = sortear(opcoes);
    tocarFaixa(sorteada);
    if (!calmo) gsap.fromTo("#vinil", { rotation: 0 }, { rotation: 1080, svgOrigin: "78 72", duration: 4, ease: "power1.out", overwrite: true });
    const { x, y } = meioDe($("vinil"));
    palco.soltar(16, () => ({
      desenho: DESENHOS.nota, cor: sortear([TINTAS.tinta, TINTAS.teia, TINTAS.folha]), tamanho: entre(26, 54), x, y,
      vx: entre(-260, 260), vy: entre(-520, -180), atrito: 0.9, balanco: 80, rotacao: entre(-1, 1), vida: entre(1.6, 2.8),
    }));
    return MUSICAS[sorteada].titulo;
  },

  morcegos() {
    palco.encenar((ctx, s, w, h) => {
      const forca = envelope(s, 4.2, 0.5);
      cobrir(ctx, w, h, TINTAS.noite, forca * 0.82);
      ctx.globalAlpha = forca;
      ctx.fillStyle = TINTAS.dourado;
      ctx.beginPath();
      ctx.arc(w * 0.7, h * 0.28, Math.min(w, h) * 0.2, 0, 6.3);
      ctx.fill();
      ctx.fillStyle = TINTAS.tinta;
      for (let i = 0; i * 64 < w; i++) ctx.fillRect(i * 64, h * (0.86 - ((i * 37) % 23) / 100), 58, h);
    }, 4.2);
    const bater = (ctx, t, p) => {
      const asa = Math.sin(p.idade * 17 + p.fase) * t * 0.22;
      ctx.beginPath();
      ctx.moveTo(0, -t * 0.1);
      ctx.lineTo(t * 0.05, -t * 0.2);
      ctx.lineTo(t * 0.09, -t * 0.08);
      ctx.quadraticCurveTo(t * 0.3, -t * 0.2 - asa, t * 0.6, -asa);
      ctx.quadraticCurveTo(t * 0.42, -asa * 0.4, t * 0.34, t * 0.08 - asa * 0.3);
      ctx.quadraticCurveTo(t * 0.2, t * 0.02, 0, t * 0.2);
      ctx.quadraticCurveTo(-t * 0.2, t * 0.02, -t * 0.34, t * 0.08 - asa * 0.3);
      ctx.quadraticCurveTo(-t * 0.42, -asa * 0.4, -t * 0.6, -asa);
      ctx.quadraticCurveTo(-t * 0.3, -t * 0.2 - asa, -t * 0.09, -t * 0.08);
      ctx.lineTo(-t * 0.05, -t * 0.2);
      ctx.fill();
    };
    palco.soltar(34, () => ({
      desenho: bater, cor: TINTAS.tinta, tamanho: entre(34, 100), x: -60, y: innerHeight * entre(0.4, 0.95),
      vx: innerWidth * entre(0.45, 0.8), vy: -innerHeight * entre(0.1, 0.35), balanco: 90, vida: 3, idade: -entre(0.3, 1.7),
    }));
  },

  // Uma espiral de faíscas sai do castelo.
  feitico() {
    const { x, y } = meioDe($("castelo"));
    palco.soltar(150, (i) => {
      const t = i / 150;
      const raio = t * Math.hypot(innerWidth, innerHeight) * 0.42;
      return {
        desenho: DESENHOS.faisca, cor: sortear([TINTAS.papel, TINTAS.ciano, TINTAS["flor-1"], TINTAS.brasa]), tamanho: entre(12, 40),
        x: x + Math.cos(t * 19) * raio, y: y + Math.sin(t * 19) * raio, vx: entre(-40, 40), vy: entre(-50, 50), rotacao: entre(-3, 3), vida: entre(0.7, 1.4), idade: -t * 1.9,
      };
    });
  },

  // Luzes do globo girando pela tela toda.
  globo() {
    const pontos = Array.from({ length: 80 }, () => ({ angulo: entre(0, 6.28), altura: entre(-1, 1), cor: sortear(FESTA), tamanho: entre(9, 24) }));
    if (!calmo) gsap.fromTo("#globo-luz", { x: 0 }, { x: 24, duration: 0.4, repeat: 11, ease: "none", clearProps: "transform" });
    palco.encenar((ctx, s, w, h) => {
      const forca = envelope(s, 5, 0.5);
      cobrir(ctx, w, h, TINTAS.noite, forca * 0.76);
      for (const p of pontos) {
        const a = p.angulo + s * 0.9;
        if (Math.cos(a) < 0) continue;
        ctx.globalAlpha = forca * Math.cos(a);
        ctx.fillStyle = p.cor;
        ctx.beginPath();
        ctx.ellipse(w / 2 + Math.sin(a) * w * 0.62, h / 2 + p.altura * h * 0.52, p.tamanho * Math.max(0.25, Math.cos(a)), p.tamanho, 0, 0, 6.3);
        ctx.fill();
      }
    }, 5);
  },
});

const DESENHOS_ESTANTE = {
  vinil: `<g id="vinil"><circle cx="78" cy="72" r="46" fill="var(--noite)"/><circle cx="78" cy="72" r="38" fill="none" stroke="var(--tinta-suave)" stroke-width="2"/><circle cx="78" cy="72" r="29" fill="none" stroke="var(--tinta-suave)" stroke-width="2"/><circle cx="78" cy="72" r="17" fill="var(--teia)"/><path fill="var(--papel)" d="M78 58h4v10h-4z"/><circle cx="78" cy="72" r="3" fill="var(--papel)"/></g><path fill="var(--rosa-fundo)" d="M4 20h62v130H4z"/><path fill="none" stroke="var(--papel)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M14 86h8l6-22 9 44 7-30 5 8h8"/>`,
  morcegos: `<rect x="8" y="10" width="104" height="140" rx="5" fill="var(--noite)"/><rect x="8" y="10" width="104" height="18" rx="5" fill="var(--flor-1)"/><circle cx="60" cy="76" r="33" fill="var(--dourado)"/><path fill="var(--noite)" d="M60 66l3-8 4 7c9-6 18-5 25 2-7 1-9 5-10 11-5-3-9-2-12 2-3 3-7 5-10 11-3-6-7-8-10-11-3-4-7-5-12-2-1-6-3-10-10-11 7-7 16-8 25-2l4-7Z"/><path fill="var(--tinta-suave)" d="M8 150v-28h14v-10h12v16h14v-22h14v18h12v-12h14v20h12v-10h12v28Z"/>`,
  feitico: `<path fill="var(--verme)" d="M48 138h24v12H48z"/><rect x="2" y="44" width="116" height="90" rx="6" fill="var(--noite)"/><rect x="9" y="51" width="102" height="76" fill="var(--salao)"/><circle cx="90" cy="68" r="8" fill="var(--papel)"/><g id="castelo"><path fill="var(--flor-1)" d="M22 127V98l8-14 8 14v8h10V86l11-22 11 22v20h10V94l8-13 8 13v33Z"/><path fill="var(--dourado)" d="M27 102h5v8h-5zM56 92h6v9h-6zM56 110h6v9h-6zM85 99h5v8h-5zM42 113h4v7h-4zM73 113h4v7h-4z"/></g>`,
  globo: `<defs><clipPath id="recorte-globo"><circle cx="60" cy="88" r="50"/></clipPath></defs><path stroke="var(--tinta)" stroke-width="4" d="M60 10v30"/><circle cx="60" cy="88" r="50" fill="var(--flor-2)"/><g clip-path="url(#recorte-globo)"><g id="globo-luz" fill="var(--papel)"><path d="M-14 62h16v16h-16zM10 62h16v16H10zM34 86h16v16H34zM58 62h16v16H58zM82 86h16v16H82zM-14 110h16v16h-16zM34 110h16v16H34zM58 110h16v16H58z"/></g><path fill="none" stroke="var(--tinta)" stroke-width="2" d="M10 64h100M10 88h100M10 112h100M60 38v100M60 38C28 60 28 116 60 138M60 38c32 22 32 78 0 100"/></g><path fill="var(--tinta)" d="M44 140h32l6 10H38z"/>`,
};

function porNaEstante(onde, itens, desenhar) {
  $(onde).append(...itens.map((coisa) => {
    const item = document.createElement("li");
    const botao = document.createElement("button");
    botao.type = "button";
    desenhar(botao, coisa);
    botao.addEventListener("click", () => {
      const extra = EFEITOS[coisa.efeito]();
      legendar(extra ? `${coisa.fala} ${extra}.` : coisa.fala, 5);
      if (!calmo && coisa.efeito !== "levitar") gsap.fromTo(item, { y: -34, rotation: -7 }, { y: 0, rotation: 0, duration: 0.9, ease: "bounce.out", overwrite: true });
    });
    item.append(botao);
    return item;
  }));
}
porNaEstante("livros", LIVROS, (botao, livro) => {
  botao.className = "item livro";
  botao.style.cssText = `--altura:${livro.altura}rem;--capa-livro:var(${livro.capa});--detalhe:var(${livro.detalhe})`;
  const titulo = document.createElement("span");
  titulo.textContent = livro.nome;
  botao.append(titulo);
});
porNaEstante("objetos", OBJETOS, (botao, objeto) => {
  botao.className = "item objeto";
  botao.setAttribute("aria-label", objeto.nome);
  botao.innerHTML = `<svg viewBox="0 0 124 150" aria-hidden="true">${DESENHOS_ESTANTE[objeto.efeito]}</svg>`;
});

/* ---------- Como cada cena entra. Chamada pelo montarCenas, no script.js ---------- */

function montarFilmes() {
  // Favoritos: cada tela sobe por cima da anterior, que recua como uma carta no baralho.
  gsap.from("#t-favoritos", { yPercent: 70, rotation: 6, opacity: 0, transformOrigin: "0% 100%", scrollTrigger: { trigger: "#t-favoritos", start: "top 98%", end: "top 55%", scrub: 0.5 } });
  const favoritos = todos(".favorito");
  favoritos.forEach((favorito, i) => {
    gsap.from(favorito.querySelector(".arte"), { scale: 0.55, rotation: i % 2 ? 16 : -16, duration: 1.1, ease: "elastic.out(1, 0.6)", scrollTrigger: { trigger: favorito, start: "top 55%" } });
    const titulo3 = SplitText.create(favorito.querySelector("h3"), { type: "words, chars" });
    gsap.from(titulo3.chars, { yPercent: 120, opacity: 0, rotation: () => entre(-30, 30), duration: 0.7, stagger: 0.018, ease: "back.out(2)", scrollTrigger: { trigger: favorito, start: "top 40%" } });
    if (i) {
      gsap.to(favoritos[i - 1].querySelector(".favorito-dentro"), {
        scale: 0.8, rotation: i % 2 ? -5 : 5, ease: "none", scrollTrigger: { trigger: favorito, start: "top bottom", end: "top top", scrub: true },
      });
    }
  });

  // Multiverso: o título balança preso por um fio e os quadros chegam de todos os lados.
  ScrollTrigger.create({ trigger: herois, start: "top 60%", once: true, onEnter: teias.crescer });
  gsap.from(".herois-texto", { xPercent: -120, rotation: -20, duration: 0.8, ease: "back.out(1.4)", scrollTrigger: { trigger: ".herois-texto", start: "top 85%" } });
  gsap.from(quadros, {
    opacity: 0, x: (i) => (i % 2 ? 1 : -1) * innerWidth * 0.6, y: (i) => (i < 2 ? -120 : 160), rotation: (i) => (i % 2 ? 40 : -40), duration: 0.9, stagger: 0.12, ease: "back.out(1.3)",
    scrollTrigger: { trigger: "#quadrinhos", start: "top 78%" },
  });
  letrasHerois = [
    ...SplitText.create("#t-herois", { type: "words, chars" }).chars,
    ...todos(".quadro-nome, .quadro-legenda").flatMap((el) => SplitText.create(el, { type: "words", aria: "none" }).words),
  ];
  gsap.from("#t-herois > *", { y: -260, opacity: 0, rotation: (i) => (i % 2 ? 35 : -35), duration: 1.4, stagger: 0.12, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: "#t-herois", start: "top 80%" } });

  // Arrakis: o sol nasce e as dunas passam em velocidades diferentes.
  const passeio = { trigger: "#arrakis", start: "top bottom", end: "bottom top", scrub: 0.4 };
  gsap.timeline({ scrollTrigger: passeio, defaults: { ease: "none" } })
    .fromTo(".sol", { y: "42vh" }, { y: "-22vh" }, 0)
    .fromTo(".duna-longe", { xPercent: 3 }, { xPercent: -3 }, 0)
    .fromTo(".duna-perto", { xPercent: -3.4, yPercent: 26 }, { xPercent: 3.4, yPercent: -4 }, 0);
  gsap.from(SplitText.create("#t-arrakis", { type: "chars" }).chars, { yPercent: 160, opacity: 0, duration: 1, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: "#t-arrakis", start: "top 85%" } });

  // Estante: os livros tombam no lugar e os objetos caem na prateleira.
  gsap.from("#t-estante", { xPercent: -60, rotation: -8, opacity: 0, duration: 0.9, ease: "back.out(1.6)", scrollTrigger: { trigger: "#t-estante", start: "top 85%" } });
  gsap.from("#livros li", { rotation: 75, x: 90, opacity: 0, transformOrigin: "100% 100%", duration: 1, stagger: 0.1, ease: "bounce.out", scrollTrigger: { trigger: "#livros", start: "top 75%" } });
  gsap.from("#objetos li", { y: -240, rotation: () => entre(-30, 30), opacity: 0, duration: 1, stagger: 0.12, ease: "bounce.out", scrollTrigger: { trigger: "#objetos", start: "top 88%" } });

  // Efeitos: os ingressos saem da bilheteria, um de cada vez.
  gsap.from("#bilhetes li", { y: -70, rotationX: -90, opacity: 0, transformOrigin: "50% 0%", duration: 0.7, stagger: 0.07, ease: "back.out(1.6)", scrollTrigger: { trigger: "#bilhetes", start: "top 82%" } });
  gsap.from("#t-efeitos", { scale: 0.3, rotation: -12, opacity: 0, transformOrigin: "0% 50%", duration: 1, ease: "elastic.out(1, 0.55)", scrollTrigger: { trigger: "#t-efeitos", start: "top 82%" } });
}
