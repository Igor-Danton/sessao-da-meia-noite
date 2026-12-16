/* As cenas inspiradas nos filmes dela. Usa as funções do script.js, que carrega antes. */

/* =====================================================================
   EDITE AQUI
   ===================================================================== */

// O que aparece na legenda de filme quando ela toca em cada favorito.
const FALAS = {
  carro: ["Aquela música. Você sabe qual.", "Canta mais alto, o carro aguenta.", "Eu também finjo que sei a letra."],
  turma: "Oh captain, my captain.",
  anel: "O anel é de mentirinha. O carinho é de verdade.",
  carta: ["Srta. Millena,", "no mundo bruxo, 17 anos", "é maioridade.", "Sua varinha está liberada."], // quatro linhas, escritas na carta
  deserto: ["O chão tremeu.", "Ele está vindo.", "Corre, Paul. Corre, Chani."],
  estalo: "Metade do multiverso virou pó.",
  volta: "Voltou todo mundo.",
};

// O vídeo de cada favorito. espera: segundos entre o toque e o começo do vídeo.
const CLIPES = {
  "fav-carro": { arquivo: "branquelas", largura: 800, altura: 480, espera: 0, descricao: "Cena de As Branquelas: a música no carro" },
  "fav-turma": { arquivo: "poetas", largura: 854, altura: 462, espera: 1.8, descricao: "Cena de Sociedade dos Poetas Mortos: os alunos sobem nas mesas" },
  "fav-anel": { arquivo: "esposa", largura: 854, altura: 480, espera: 1.5, descricao: "Cena de Esposa de Mentirinha" },
  "fav-carta": { arquivo: "potter", largura: 854, altura: 356, espera: 8.5, descricao: "Cena de Harry Potter e a Pedra Filosofal: o trem para Hogwarts" },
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
  { nome: "A Morte de Ivan Ilitch", efeito: "cortina", altura: 13, capa: "--papel", detalhe: "--teia", fala: "Tudo começou com uma cortina. Cuidado na hora de decorar a casa." },
  { nome: "A Hora da Estrela", efeito: "cadente", altura: 14, capa: "--rosa", detalhe: "--tinta", fala: "A hora da estrela é agora." },
  { nome: "What If… Wanda", efeito: "levitar", altura: 16, capa: "--teia", detalhe: "--papel", fala: "E se a Mih tivesse poderes? Ué, ela tem." },
  { nome: "Mangá", efeito: "avesso", altura: 11.5, capa: "--papel-sombra", detalhe: "--noite", fala: "Mangá se lê ao contrário." },
];
const OBJETOS = [
  { nome: "Disco do Arctic Monkeys", efeito: "vinil", fala: "Saindo um Arctic Monkeys no capricho. Tocando:" },
  { nome: "Batman: Arkham Knight", efeito: "morcegos", fala: "Ninguém nunca viu a Mih e o Batman juntos. Óbvio: ela é o Batman." },
  { nome: "Hogwarts Legacy", efeito: "feitico", fala: "Só mais uma missão e eu desligo." },
  { nome: "Dancing Queen", efeito: "globo", fala: "A rainha da pista tem 17. Bem na sua vez." },
];

/* =====================================================================
   A partir daqui é o funcionamento
   ===================================================================== */

const TINTAS = Object.fromEntries([
  "noite", "tinta", "ciano", "papel", "papel-sombra", "brasa", "amarelo", "dourado", "arrakis", "arrakis-claro", "azul", "rosa", "rosa-fundo", "folha",
  "mar", "flor-1", "flor-2", "flor-5", "areia-1", "areia-2", "areia-3", "teia", "cobalto", "heroi", "verme", "verme-claro", "verme-luz", "garganta", "pele-morta", "pele-sombra",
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

/* ---------- O telão: cada favorito tem o seu vídeo ---------- */

function criarTelao(id) {
  const botao = $(id);
  const dentro = botao.parentNode;
  const painel = dentro.parentNode;
  const { arquivo, largura, altura, espera, descricao } = CLIPES[id];
  const telao = document.createElement("div");
  telao.className = "telao";
  telao.hidden = true;
  telao.style.setProperty("--proporcao", largura / altura);
  telao.innerHTML = `<video controls playsinline preload="none" width="${largura}" height="${altura}" src="assets/video/filmes/${arquivo}.mp4"></video>
    <button type="button" class="telao-fechar" aria-label="Fechar o vídeo"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="traco" d="m6 6 12 12M18 6 6 18"/></svg></button>`;
  botao.after(telao);
  const clipe = telao.querySelector("video");
  clipe.setAttribute("aria-label", descricao);
  ligarVideo(clipe);
  let agendado = null;
  let retomar = false; // a música volta se estava tocando antes

  // Fora da tela, ou já coberto pela tela seguinte, o vídeo não fica tocando sozinho.
  function naTela() {
    const meio = innerHeight / 2;
    const { top, bottom } = painel.getBoundingClientRect();
    const seguinte = painel.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
    return top < meio && bottom > meio && seguinte > meio;
  }

  function abrir() {
    if (!telao.hidden || !naTela()) return;
    retomar = !audio.paused;
    telao.hidden = false;
    dentro.classList.add("assistindo");
    clipe.currentTime = 0;
    clipe.volume = limitar(0.25, 1, volume * 1.5);
    clipe.muted = mudo || volume === 0;
    // Se o celular recusar, o vídeo fica na tela com o botão de tocar.
    clipe.play().catch((erro) => erro.name !== "AbortError" && erro.name !== "NotAllowedError" && console.error("O vídeo não tocou", arquivo, erro));
    if (!calmo) gsap.fromTo(telao, { scale: 0.12, rotation: -9, yPercent: 90, opacity: 0 }, { scale: 1, rotation: 0, yPercent: 0, opacity: 1, duration: 0.9, ease: "back.out(1.5)", overwrite: true });
  }
  function fechar() {
    agendado?.kill();
    if (telao.hidden) return;
    clipe.pause();
    telao.hidden = true;
    dentro.classList.remove("assistindo");
    if (retomar) tocar();
  }
  // Chamado dentro do toque: já libera o vídeo no iPhone e começa a baixar.
  function passar() {
    if (clipe.preload === "none") {
      clipe.poster = `assets/video/filmes/${arquivo}.jpg`;
      clipe.preload = "auto";
      clipe.load();
    }
    agendado?.kill();
    if (espera && !calmo) agendado = gsap.delayedCall(espera, abrir);
    else abrir();
  }

  clipe.addEventListener("ended", fechar);
  telao.querySelector(".telao-fechar").addEventListener("click", () => {
    fechar();
    botao.focus({ preventScroll: true });
  });
  addEventListener("scroll", () => !telao.hidden && !document.fullscreenElement && !naTela() && fechar(), { passive: true });
  return { passar, fechar };
}
const teloes = Object.fromEntries(Object.keys(CLIPES).map((id) => [id, criarTelao(id)]));

/* ---------- Favorito 1: As Branquelas ---------- */

let vezesCarro = 0;
$("fav-carro").addEventListener("click", () => {
  legendar(FALAS.carro[vezesCarro % FALAS.carro.length]);
  vezesCarro += 1;
  teloes["fav-carro"].passar();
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
let turmaDePe = -Infinity; // quando o último subiu
$("fav-turma").addEventListener("click", (e) => {
  if (alunos.every((a) => a.dePe)) {
    if (gsap.ticker.time - turmaDePe < 3) return; // um toque a mais não derruba a turma antes do vídeo
    alunos.forEach((a, i) => moverAluno(a, false, i * 0.05));
    gsap.to("#luz-janela", { opacity: 0, duration: 0.4 });
    teloes["fav-turma"].fechar();
    return;
  }
  const tocado = alunos.find((a) => a.el.parentNode.contains(e.target) && !a.dePe);
  moverAluno(tocado ?? alunos.find((a) => !a.dePe), true);
  const faltam = alunos.filter((a) => !a.dePe).length;
  if (faltam) {
    legendar(faltam === 1 ? "Falta um." : `Faltam ${faltam}.`, 1.8);
    return;
  }
  turmaDePe = gsap.ticker.time;
  legendar(FALAS.turma, 3.5);
  teloes["fav-turma"].passar();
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
  teloes["fav-anel"].passar();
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
const cartaBruxa = $("carta-bruxa");
cartaBruxa.insertAdjacentHTML("beforeend", FALAS.carta.map((_, i) => `<text x="200" y="${187 + i * 23 + (i === 3 ? 7 : 0)}" text-anchor="middle" font-size="${i ? 18 : 21}" font-weight="700" fill="var(--folha)" class="letra-mao"></text>`).join(""));
todos("text", cartaBruxa).forEach((linha, i) => { linha.textContent = FALAS.carta[i]; });

// A carta sai por cima do envelope, passa para a frente e cresce até dar para ler.
function abrirCarta() {
  const linha = gsap.timeline()
    .to("#lacre", { scale: 1.5, rotation: 30, opacity: 0, svgOrigin: "200 232", duration: 0.35, ease: "power2.in" })
    .to("#aba", { scaleY: -1, svgOrigin: "200 150", duration: 0.45, ease: "power2.inOut" }, 0.2)
    .add(() => cartaBruxa.before($("aba")), 0.66) // aberta, a aba fica atrás da carta
    .to(cartaBruxa, { y: -150, duration: 0.6, ease: "power2.out" }, 0.68)
    .add(() => botaoCarta.querySelector("svg").append(cartaBruxa), 1.3)
    .to("#envelope", { y: 96, scale: 0.82, svgOrigin: "200 220", duration: 0.7, ease: "back.out(1.4)" }, 1.32)
    .to(cartaBruxa, { y: -74, scale: 1.82, svgOrigin: "200 223", duration: 0.8, ease: "back.out(1.3)" }, 1.32);
  if (calmo) linha.progress(1);
}

botaoCarta.addEventListener("click", () => {
  if (botaoCarta.getAttribute("aria-expanded") !== "true") {
    botaoCarta.setAttribute("aria-expanded", "true");
    botaoCarta.setAttribute("aria-label", `Carta aberta: ${FALAS.carta.join(" ")}`);
    botaoCarta.parentNode.querySelector(".favorito-texto p").textContent = "Leia com calma. A cena vem logo depois.";
    abrirCarta();
  }
  teloes["fav-carta"].passar();
  // As cartas invadem a tela por todos os lados, sem cobrir a que ela está lendo
  palco.soltar(46, () => {
    const lado = Math.random() < 0.5 ? -1 : 1;
    return {
      desenho: DESENHOS.carta, tamanho: entre(38, 84), x: innerWidth / 2 - lado * (innerWidth / 2 + 60), y: entre(0, innerHeight * 0.8),
      vx: lado * entre(260, 760), vy: entre(-260, 60), peso: entre(90, 220), atrito: 0.35, rotacao: entre(-2.4, 2.4), balanco: 70, vida: entre(2.2, 3.2), idade: -entre(0, 1.2),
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

/* O escalador: visto de costas, andando de lado pela parede. Corpo em unidades; tam é o tamanho em pixels. */
const ARANHA = { passada: 0.46, ciclo: 0.68, maoDaTeia: [0.77, -0.39] };
ARANHA.velocidade = ARANHA.passada / (0.6 * ARANHA.ciclo); // unidades por segundo, para a mão não escorregar na parede
ARANHA.gingado = (s) => Math.sin((s / ARANHA.ciclo) * 6.283) * 0.045;
function desenharEscalador(ctx, tam, s) {
  // Cada membro gruda na parede, o corpo passa por ele, e ele pula para a frente.
  const alvo = (fase) => {
    const f = (((s / ARANHA.ciclo + fase) % 1) + 1) % 1;
    if (f < 0.6) return { dx: ARANHA.passada * (0.5 - f / 0.6), solto: 0 };
    const q = (f - 0.6) / 0.4;
    return { dx: ARANHA.passada * (q * q * (3 - 2 * q) - 0.5), solto: Math.sin(q * Math.PI) };
  };
  const dobrar = ([ax, ay], [tx, ty], osso, escolher) => {
    const longe = Math.min(Math.hypot(tx - ax, ty - ay), osso * 2 - 0.01);
    const base = Math.atan2(ty - ay, tx - ax);
    const abre = Math.acos(longe / (osso * 2));
    const juntas = [1, -1].map((lado) => [ax + Math.cos(base + abre * lado) * osso, ay + Math.sin(base + abre * lado) * osso]);
    return { junta: juntas.sort(escolher)[0], ponta: [ax + Math.cos(base) * longe, ay + Math.sin(base) * longe] };
  };
  const membros = [[-1, 0, 0.5], [1, 0.5, 0]].flatMap(([lado, faseMao, fasePe]) => {
    const mao = alvo(faseMao);
    const pe = alvo(fasePe);
    const ombro = [0.15, lado * 0.19];
    const quadril = [-0.48, lado * 0.1];
    // Uma das mãos fica esticada para a frente, segurando a teia; a outra escala.
    const braco = dobrar(ombro, lado < 0 ? ARANHA.maoDaTeia : [0.5 + mao.dx, 0.46 - mao.solto * 0.08], 0.34, (a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    const perna = dobrar(quadril, [-0.64 + pe.dx, lado * (0.56 - pe.solto * 0.1)], 0.37, (a, b) => b[0] - a[0]);
    return [
      { inicio: quadril, ...perna, grossura: [0.2, 0.15], tintas: [TINTAS.cobalto, TINTAS.heroi], mao: 0.1 },
      { inicio: ombro, ...braco, grossura: [0.16, 0.13], tintas: [TINTAS.cobalto, TINTAS.heroi], mao: 0.085 },
    ];
  });
  const tronco = () => {
    ctx.beginPath();
    ctx.moveTo(0.27, 0);
    ctx.bezierCurveTo(0.27, -0.16, 0.2, -0.27, 0.08, -0.25);
    ctx.bezierCurveTo(-0.1, -0.21, -0.28, -0.12, -0.4, -0.13);
    ctx.quadraticCurveTo(-0.62, -0.16, -0.62, 0);
    ctx.quadraticCurveTo(-0.62, 0.16, -0.4, 0.13);
    ctx.bezierCurveTo(-0.28, 0.12, -0.1, 0.21, 0.08, 0.25);
    ctx.bezierCurveTo(0.2, 0.27, 0.27, 0.16, 0.27, 0);
  };
  const cabeca = () => {
    ctx.beginPath();
    ctx.ellipse(0.43, 0, 0.21, 0.165, 0, 0, 6.3);
  };
  const riscar = (pontos, tinta, grossura) => {
    ctx.strokeStyle = tinta;
    ctx.lineWidth = grossura;
    ctx.beginPath();
    pontos.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.stroke();
  };

  ctx.save();
  ctx.scale(tam, tam);
  ctx.rotate(ARANHA.gingado(s));
  ctx.lineCap = ctx.lineJoin = "round";
  // Três passadas: sombra na parede, contorno de quadrinho e cor.
  for (const [tinta, sobra, dx, dy, opaco] of [[TINTAS.noite, 0.05, 0.05, 0.09, 0.35], [TINTAS.papel, 0.1, 0, 0, 1], [TINTAS.noite, 0.04, 0, 0, 1]]) {
    ctx.save();
    ctx.translate(dx, dy);
    ctx.globalAlpha = opaco;
    for (const m of membros) {
      riscar([m.inicio, m.junta], tinta, m.grossura[0] + sobra);
      riscar([m.junta, m.ponta], tinta, m.grossura[1] + sobra);
      riscar([m.ponta, m.ponta], tinta, m.mao * 2 + sobra);
    }
    ctx.fillStyle = ctx.strokeStyle = tinta;
    ctx.lineWidth = sobra;
    for (const forma of [tronco, cabeca]) {
      forma();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
  for (const m of membros) {
    riscar([m.inicio, m.junta], m.tintas[0], m.grossura[0]);
    riscar([m.junta, m.ponta], m.tintas[1], m.grossura[1]);
    riscar([m.ponta, m.ponta], m.tintas[1], m.mao * 2);
    // Os fios do uniforme
    const [jx, jy] = m.junta;
    const [px, py] = m.ponta;
    const angulo = Math.atan2(py - jy, px - jx) + Math.PI / 2;
    const meio = m.grossura[1] * 0.46;
    for (const parte of [0.25, 0.5, 0.75, 1]) {
      const x = jx + (px - jx) * parte;
      const y = jy + (py - jy) * parte;
      riscar([[x - Math.cos(angulo) * meio, y - Math.sin(angulo) * meio], [x + Math.cos(angulo) * meio, y + Math.sin(angulo) * meio]], TINTAS.noite, 0.012);
    }
  }
  tronco();
  ctx.fillStyle = TINTAS.cobalto;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = TINTAS.heroi;
  ctx.beginPath();
  ctx.moveTo(0.3, -0.3);
  ctx.quadraticCurveTo(0.02, -0.16, -0.36, -0.07);
  ctx.lineTo(-0.36, -0.2);
  ctx.lineTo(-0.47, -0.2);
  ctx.lineTo(-0.47, 0.2);
  ctx.lineTo(-0.36, 0.2);
  ctx.lineTo(-0.36, 0.07);
  ctx.quadraticCurveTo(0.02, 0.16, 0.3, 0.3);
  ctx.fill();
  for (const y of [-0.15, -0.05, 0.05, 0.15]) riscar([[0.3, y * 1.6], [-0.34, y * 0.5]], TINTAS.noite, 0.011);
  for (const x of [0.2, 0.1, -0.16, -0.26]) {
    ctx.beginPath();
    ctx.moveTo(x, -0.2);
    ctx.quadraticCurveTo(x - 0.06, 0, x, 0.2);
    ctx.stroke();
  }
  ctx.restore();
  // A aranha das costas
  ctx.fillStyle = TINTAS.noite;
  ctx.beginPath();
  ctx.ellipse(-0.05, 0, 0.06, 0.036, 0, 0, 6.3);
  ctx.fill();
  for (const lado of [-1, 1]) for (const [x1, x2] of [[0.05, 0.1], [0.02, 0.03], [-0.02, -0.03], [-0.05, -0.1]]) riscar([[-0.05, 0], [-0.05 + x1, lado * 0.07], [-0.05 + x2, lado * 0.13]], TINTAS.noite, 0.014);
  cabeca();
  ctx.fillStyle = TINTAS.heroi;
  ctx.fill();
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 10; i++) riscar([[0.55, 0], [0.55 + Math.cos(i * 0.628) * 0.4, Math.sin(i * 0.628) * 0.4]], TINTAS.noite, 0.01);
  for (const raio of [0.07, 0.15, 0.24]) {
    ctx.beginPath();
    ctx.arc(0.55, 0, raio, 0, 6.3);
    ctx.stroke();
  }
  ctx.restore();
  for (const lado of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0.555, lado * 0.02);
    ctx.quadraticCurveTo(0.56, lado * 0.12, 0.43, lado * 0.135);
    ctx.quadraticCurveTo(0.4, lado * 0.05, 0.555, lado * 0.02);
    ctx.fillStyle = TINTAS.papel;
    ctx.fill();
    ctx.strokeStyle = TINTAS.noite;
    ctx.lineWidth = 0.024;
    ctx.stroke();
  }
  ctx.restore();
}

const teias = (() => {
  const canvas = $("teias");
  const ctx = canvas.getContext("2d");
  const VIDA = 6;
  let largura = 0;
  let altura = 0;
  let lancadas = [];
  let cantos = calmo ? 1 : 0; // 0 a 1: as teias dos cantos crescem ao chegar
  let escalada = null; // { inicio, y }: o escalador atravessando a parede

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
    ctx.globalAlpha = 1;
    const tam = limitar(112, 176, largura * 0.3);
    if (calmo) {
      ctx.translate(largura / 2, altura - 78);
      desenharEscalador(ctx, 84, 0.2);
      return;
    }
    if (!escalada) return;
    const s = tempo - escalada.inicio;
    const x = s * ARANHA.velocidade * tam - tam;
    if (x > largura + tam * 1.1) {
      escalada = null;
      return;
    }
    // A teia sai da mão dele, gruda na parede lá na frente e ele vai se puxando por ela.
    const [mx, my] = ARANHA.maoDaTeia;
    const giro = ARANHA.gingado(s);
    const maoX = x + (mx * Math.cos(giro) - my * Math.sin(giro)) * tam;
    const maoY = escalada.y + (mx * Math.sin(giro) + my * Math.cos(giro)) * tam;
    const alvoX = largura - 6;
    const alvoY = escalada.y - tam * 0.95;
    const disparo = limitar(0, 1, (s - 0.5) / 0.22);
    if (disparo > 0 && maoX < alvoX) {
      const pontaX = maoX + (alvoX - maoX) * disparo;
      const pontaY = maoY + (alvoY - maoY) * disparo;
      const treme = Math.sin(s * 26) * 16 * Math.exp(-(s - 0.5) * 3);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(maoX, maoY);
      ctx.quadraticCurveTo((maoX + pontaX) / 2, (maoY + pontaY) / 2 + treme, pontaX, pontaY);
      ctx.stroke();
    }
    const grudou = limitar(0, 1, (s - 0.7) / 0.25) * limitar(0, 1, 1 - (maoX - alvoX) / (tam * 1.2)); // encolhe quando ele passa
    if (grudou > 0) {
      ctx.lineWidth = 2.2;
      desenharTeia(alvoX, alvoY, tam * 0.36 * grudou, escalada.raios, true, 4);
    }
    ctx.translate(x, escalada.y);
    desenharEscalador(ctx, tam, s);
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
    // Atravessa da esquerda para a direita, na altura que ela está vendo.
    escalar() {
      if (escalada) return;
      const folga = innerHeight * 0.42;
      escalada = { inicio: gsap.ticker.time, raios: novosRaios(9), y: limitar(folga, altura - folga * 0.6, innerHeight * 0.5 - herois.getBoundingClientRect().top) };
    },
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

const deserto = $("deserto");

// Altura da duna do meio em cada ponto da largura (0 a 1), em relação à altura do deserto.
const crista = (() => {
  const linha = $("crista");
  const pontos = [];
  for (let i = 0; ; i += 12) {
    const { x, y } = linha.getPointAtLength(i);
    if (pontos.length && x <= pontos.at(-1)[0]) break;
    pontos.push([x, y]);
  }
  return (parte) => {
    const x = ((parte + 0.04) / 1.08) * 1200;
    const achado = pontos.findIndex((p) => p[0] >= x);
    const i = achado < 0 ? pontos.length - 1 : Math.max(1, achado);
    const [[x1, y1], [x2, y2]] = [pontos[i - 1], pontos[i]];
    return 0.52 * (1 - (y1 + ((y2 - y1) * (x - x1)) / (x2 - x1)) / 400);
  };
})();

// Um canvas que acompanha o tamanho do lugar dele e só desenha quando está na tela.
function telaViva(canvas, desenhar) {
  const ctx = canvas.getContext("2d");
  const medida = { w: 0, h: 0 };
  const pintar = (tempo, delta) => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, medida.w, medida.h);
    desenhar(ctx, medida.w, medida.h, tempo, Math.min(delta / 1000, 0.05));
  };
  new ResizeObserver(() => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    medida.w = canvas.clientWidth;
    medida.h = canvas.clientHeight;
    canvas.width = medida.w * escala;
    canvas.height = medida.h * escala;
    pintar(gsap.ticker.time, 0);
  }).observe(canvas);
  if (!calmo) enquantoVisivel(canvas, pintar);
  return () => pintar(gsap.ticker.time, 0);
}

/* O verme: anéis empilhados numa espinha que balança, e uma boca redonda cheia de dentes finos. */
const VERME_X = 0.68; // onde ele sai, em parte da largura
const verme = { sobe: 0, boca: 0.2, poeira: 0, rastro: 0, rastroAltura: 0, cabeca: { x: 0, y: 0 } };
const pintarVerme = telaViva($("verme"), (ctx, w, h, tempo) => {
  const chao = h - deserto.clientHeight * crista(VERME_X);

  // O rastro que vem por baixo da areia
  if (verme.rastroAltura > 0.02) {
    const x = w * verme.rastro;
    const base = h - deserto.clientHeight * crista(limitar(0, 1, verme.rastro)) + 12;
    const alto = verme.rastroAltura * limitar(26, 60, h * 0.07);
    for (const [tinta, dx, parte] of [[TINTAS["areia-3"], 10, 1], [TINTAS["areia-2"], 0, 0.86]]) {
      ctx.fillStyle = tinta;
      ctx.beginPath();
      ctx.moveTo(x - alto * 5 + dx, base);
      ctx.bezierCurveTo(x - alto * 2, base - alto * 0.2, x - alto, base - alto * parte * 1.2, x + dx, base - alto * parte);
      ctx.bezierCurveTo(x + alto * 0.7, base - alto * 0.8, x + alto * 1.1, base, x + alto * 1.6 + dx, base);
      ctx.fill();
    }
  }
  if (verme.sobe < 0.01) return;

  const R = limitar(72, 165, Math.min(w * 0.23, h * 0.18));
  const deitado = w < 832; // no celular ele fica mais baixo, para não cobrir o título
  const comprido = deserto.clientHeight * (deitado ? 0.86 : 1.16) - (h - chao) + R * 0.4;
  const ANEIS = 25;
  const espinha = (u) => {
    const solto = u * u;
    const balanco = Math.sin(tempo * 1.25 + u * 2.4) * 0.3 + Math.sin(tempo * 0.7) * 0.16;
    return [ // sai da areia, faz uma curva e se debruça para a frente
      w * VERME_X + R * (Math.sin(u * 2.9) * 1.05 - solto * 0.95 + balanco * solto),
      chao + R * 0.9 + (1 - verme.sobe) * (comprido + R * 2.2) - (Math.sin(u * 1.36) / Math.sin(1.36)) * comprido,
    ];
  };
  const pele = ctx.createLinearGradient(-1, 0, 1, 0);
  [[0, "garganta"], [0.16, "verme"], [0.5, "verme-claro"], [0.74, "verme-luz"], [0.9, "verme-claro"], [1, "verme"]].forEach(([p, nome]) => pele.addColorStop(p, TINTAS[nome]));
  const passo = (comprido * 1.16) / ANEIS;
  for (let i = 0; i <= ANEIS; i++) {
    const u = i / ANEIS;
    const [x, y] = espinha(u);
    if (y - R > chao + R) continue;
    const [x2, y2] = espinha(u + 0.02);
    const meia = R * (1.08 - u * 0.2 + suave(0.82, 1, u) * 0.16) * (1 + Math.sin(tempo * 4 - u * 13) * 0.028);
    const alto = passo * 0.92;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(y2 - y, x2 - x) + Math.PI / 2);
    // A sombra que cada placa faz na de baixo
    ctx.fillStyle = TINTAS.garganta;
    ctx.beginPath();
    ctx.ellipse(0, alto * 0.62, meia * 0.985, alto * 0.95, 0, 0, 6.3);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-meia, 0);
    ctx.bezierCurveTo(-meia * 1.04, alto * 0.75, -meia * 0.6, alto * 1.25, 0, alto * 1.3);
    ctx.bezierCurveTo(meia * 0.6, alto * 1.25, meia * 1.04, alto * 0.75, meia, 0);
    ctx.lineTo(meia * 0.97, -alto * 1.2);
    ctx.lineTo(-meia * 0.97, -alto * 1.2);
    ctx.save();
    ctx.scale(meia, 1);
    ctx.fillStyle = pele;
    ctx.fill();
    ctx.restore();
    // Rugas da casca
    ctx.strokeStyle = TINTAS.garganta;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let r = -4; r <= 4; r++) {
      const rx = Math.sin(r * 0.34 + i * 0.05) * meia;
      ctx.moveTo(rx, -alto * 0.1);
      ctx.quadraticCurveTo(rx * 1.02, alto * 0.5, rx * 0.97, alto * (1.1 - Math.abs(r) * 0.07));
    }
    ctx.stroke();
    ctx.restore();
  }

  // A cabeça, virada para ela
  const [cx, cy] = espinha(1);
  const abre = limitar(0, 1, verme.boca + Math.sin(tempo * 3.1) * 0.05);
  verme.cabeca = { x: cx, y: cy };
  const rx = R * 1.06;
  const ry = R * (0.66 + abre * 0.3);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(tempo * 1.25 + 2.4) * 0.12 - 0.08);
  // O beiço: a mesma casca do corpo, grossa e franzida, com três lóbulos quase imperceptíveis
  const beico = (r) => {
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const torto = r * (1 + Math.cos(a * 3 + 1.6) * 0.035 + Math.sin(a * 11 + tempo * 2) * 0.008);
      ctx.lineTo(Math.cos(a) * rx * torto, Math.sin(a) * ry * torto);
    }
  };
  const casca = ctx.createLinearGradient(-rx * 0.5, -ry * 1.2, rx * 0.4, ry * 1.2);
  casca.addColorStop(0, TINTAS["verme-claro"]);
  casca.addColorStop(0.35, TINTAS["verme-luz"]);
  casca.addColorStop(1, TINTAS.verme);
  for (const [r, tinta] of [[1.26, TINTAS.garganta], [1.23, casca], [1.1, TINTAS.garganta], [1.08, casca]]) {
    beico(r);
    ctx.fillStyle = tinta;
    ctx.fill();
  }
  ctx.strokeStyle = TINTAS.garganta;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i < 58; i++) {
    const a = (i / 58) * Math.PI * 2;
    const fora = 1.14 + ((i * 7) % 5) * 0.018;
    ctx.moveTo(Math.cos(a) * rx * 0.96, Math.sin(a) * ry * 0.96);
    ctx.lineTo(Math.cos(a + 0.03) * rx * fora, Math.sin(a + 0.03) * ry * fora);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  beico(0.96);
  const fundo = ctx.createRadialGradient(0, 0, R * 0.05, 0, 0, rx);
  fundo.addColorStop(0, TINTAS.noite);
  fundo.addColorStop(0.5, TINTAS.garganta);
  fundo.addColorStop(0.85, TINTAS.verme);
  fundo.addColorStop(1, TINTAS.garganta);
  ctx.fillStyle = fundo;
  ctx.fill();
  // Quatro voltas de dentes finos, cada uma mais funda e mais escura
  [[0.95, 62, 0.4], [0.76, 50, 0.32], [0.57, 38, 0.24], [0.4, 26, 0.17]].forEach(([r, quantos, dente], volta) => {
    ctx.globalAlpha = 0.95 - volta * 0.2;
    ctx.fillStyle = TINTAS[volta % 2 ? "areia-2" : "areia-1"];
    ctx.beginPath();
    for (let i = 0; i < quantos; i++) {
      const a = (i / quantos) * Math.PI * 2 + volta * 0.11;
      const ponta = r - dente * (1.15 - abre * 0.4 + Math.sin(tempo * 4 + i * 0.6 + volta) * 0.09);
      const largo = (Math.PI / quantos) * 0.5;
      ctx.moveTo(Math.cos(a - largo) * rx * r, Math.sin(a - largo) * ry * r);
      ctx.quadraticCurveTo(Math.cos(a - largo * 0.2) * rx * (r - dente * 0.5), Math.sin(a - largo * 0.2) * ry * (r - dente * 0.5), Math.cos(a + 0.05) * rx * ponta, Math.sin(a + 0.05) * ry * ponta);
      ctx.quadraticCurveTo(Math.cos(a + largo) * rx * (r - dente * 0.4), Math.sin(a + largo) * ry * (r - dente * 0.4), Math.cos(a + largo) * rx * r, Math.sin(a + largo) * ry * r);
    }
    ctx.fill();
  });
  ctx.restore();

  // A poeira que sobe onde a areia abriu
  for (let i = 0; i < 16; i++) {
    const vira = (tempo * 0.35 + i * 0.381) % 1;
    const lado = ((i * 0.618) % 1) * 2 - 1;
    ctx.globalAlpha = verme.poeira * (1 - vira) * 0.55;
    ctx.fillStyle = TINTAS[i % 3 ? "areia-1" : "areia-2"];
    ctx.beginPath();
    ctx.arc(w * VERME_X + lado * R * (1.3 + vira * 1.4), chao + R * 0.1 - vira * R * 0.9, R * (0.26 + vira * 0.5), 0, 6.3);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
});

/* Paul e Chani, de palito, atravessando a duna. Param para olhar quando o verme aparece. */
const andarilhos = { x: 0.1, passo: 0, andando: 1 };
function desenharPalito(ctx, quem, passo, andando, tempo, susto) {
  const paul = quem === "Paul";
  const perna = Math.sin(passo) * 17 * andando;
  const vento = Math.sin(tempo * 4 + (paul ? 0 : 1.3));
  const traco = (pontos, grossura = 6) => {
    ctx.lineWidth = grossura;
    ctx.beginPath();
    pontos.forEach((p) => ctx.lineTo(...p));
    ctx.stroke();
  };
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = TINTAS.noite;
  // A capa voa para trás
  ctx.fillStyle = TINTAS[paul ? "verme" : "folha"];
  ctx.beginPath();
  ctx.moveTo(3, -76);
  ctx.quadraticCurveTo(-18, -60, -30 - vento * 5, -24 + vento * 4);
  ctx.quadraticCurveTo(-18, -30 - vento * 3, -5, -22);
  ctx.closePath();
  ctx.fill();
  traco([[0, -42], [perna * 0.55 + 5 * andando, -21], [perna, -Math.max(0, Math.cos(passo)) * 8 * andando]]);
  traco([[0, -42], [-perna * 0.55 + 5 * andando, -21], [-perna, -Math.max(0, -Math.cos(passo)) * 8 * andando]]);
  traco([[0, -42], [2, -74]]);
  if (susto) {
    traco([[2, -68], [17, -80], [24, -99]]);
    traco([[2, -68], [-13, -78], [-19, -96]]);
  } else {
    traco([[2, -68], [10, -55], [19 - perna * 0.35, -56]]);
    traco([[2, -68], [-7, -56], [2 + perna * 0.4, -47]]);
  }
  if (paul && !susto) { // o bastão com gancho
    ctx.strokeStyle = TINTAS.verme;
    traco([[19 - perna * 0.35, -2], [19 - perna * 0.35, -104], [30 - perna * 0.35, -108], [32 - perna * 0.35, -98]], 4);
    ctx.strokeStyle = TINTAS.noite;
  }
  ctx.fillStyle = TINTAS.papel;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(4, -89, 13, 0, 6.3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = TINTAS.noite;
  if (paul) { // cabelo bagunçado
    for (const [x, y, r] of [[-8, -94, 7], [-4, -101, 8], [5, -104, 8], [13, -100, 6], [-9, -86, 5]]) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.3);
      ctx.fill();
    }
  } else { // lenço com a ponta solta
    ctx.fillStyle = TINTAS.brasa;
    ctx.beginPath();
    ctx.arc(2, -90, 17, 2.3, 5.6);
    ctx.quadraticCurveTo(4, -97, -6, -78);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-9, -80);
    ctx.quadraticCurveTo(-24, -80 + vento * 6, -38, -86 - vento * 7);
    ctx.quadraticCurveTo(-24, -70 + vento * 5, -5, -72);
    ctx.fill();
  }
  // Os olhos azuis de quem vive de especiaria
  ctx.fillStyle = TINTAS["flor-1"];
  ctx.beginPath();
  ctx.arc(10, -90, 3.6, 0, 6.3);
  ctx.fill();
  ctx.font = `700 25px ${cor("--mao")}`;
  ctx.textAlign = "center";
  ctx.fillStyle = TINTAS.tinta;
  ctx.fillText(quem, 2, susto ? -124 : -120);
}
const pintarAndarilhos = telaViva($("andarilhos"), (ctx, w, h, tempo, dt) => {
  const perigo = verme.sobe > 0.05 || verme.rastroAltura > 0.6;
  andarilhos.andando += ((perigo ? 0 : 1) - andarilhos.andando) * Math.min(1, dt * 6);
  andarilhos.passo += dt * 5.2 * andarilhos.andando;
  const tam = limitar(50, 82, h * 0.13) / 100;
  // O passo é quebrado, sem ritmo, para não chamar o verme
  andarilhos.x += (dt * 15 * andarilhos.andando * (0.55 + Math.abs(Math.sin(tempo * 1.7)) * 0.8)) / Math.max(w, 1);
  if (andarilhos.x * w > w + 120) andarilhos.x = -60 / w;
  [["Chani", 0.9], ["Paul", 0]].forEach(([quem, atras], i) => {
    const x = andarilhos.x * w - atras * tam * 100;
    const parte = limitar(0, 1, x / w);
    ctx.save();
    ctx.translate(x, h * (1 - crista(parte)) + 3);
    // Pegadas
    ctx.fillStyle = TINTAS["areia-3"];
    ctx.globalAlpha = 0.5;
    for (let n = 1; n < 9; n++) {
      const px = -n * 13 - ((andarilhos.x * w) % 13);
      const py = (crista(parte) - crista(limitar(0, 1, (x + px) / w))) * h;
      ctx.beginPath();
      ctx.ellipse(px, py + 5 + (n % 2) * 4, 3.6, 1.8, 0, 0, 6.3);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.scale(tam, tam);
    desenharPalito(ctx, quem, andarilhos.passo + i * 2.2, andarilhos.andando, tempo, verme.sobe > 0.3);
    ctx.restore();
  });
});

let batidas = 0;
let vermeSolto = false;
const areiaVoa = (x, y, quantidade, forca) => palco.soltar(quantidade, () => ({
  desenho: DESENHOS.bolha, cor: sortear([TINTAS["areia-1"], TINTAS["areia-2"], TINTAS["areia-3"]]), tamanho: entre(4, 17),
  x: x + entre(-70, 70), y, vx: entre(-forca, forca) * 0.6, vy: entre(-forca, -forca * 0.2), peso: 900, atrito: 0.4, vida: entre(0.9, 2),
}));

function sairVerme() {
  legendar(FALAS.deserto[2], 5);
  if (calmo) {
    const fora = verme.sobe < 1;
    Object.assign(verme, { sobe: fora ? 1 : 0, boca: 0.8, poeira: fora ? 1 : 0 });
    pintarVerme();
    pintarAndarilhos();
    return;
  }
  vermeSolto = true;
  const { x, y } = saida();
  tremer(12, 1.4);
  areiaVoa(x, y, 130, 1000);
  // Areia escorrendo da boca enquanto ele sobe
  for (let i = 0; i < 9; i++) {
    gsap.delayedCall(0.5 + i * 0.16, () => {
      const caixa = $("verme").getBoundingClientRect();
      palco.soltar(14, () => ({
        desenho: DESENHOS.bolha, cor: sortear([TINTAS["areia-1"], TINTAS["areia-2"]]), tamanho: entre(3, 11),
        x: caixa.left + verme.cabeca.x + entre(-95, 95), y: caixa.top + verme.cabeca.y + entre(0, 60), vx: entre(-70, 70), vy: entre(-60, 80), peso: 760, vida: entre(0.7, 1.3),
      }));
    });
  }
  gsap.timeline({ onComplete: () => { vermeSolto = false; } })
    .to(verme, { rastroAltura: 0, duration: 0.3 }, 0)
    .to(verme, { poeira: 1, duration: 0.4 }, 0)
    .to(verme, { sobe: 1, duration: 1.7, ease: "back.out(1.15)" }, 0.05)
    .to(verme, { boca: 1, duration: 0.5, ease: "back.out(2)" }, 1.1) // o rugido
    .add(() => tremer(15, 1.1), 1.15)
    .to(verme, { boca: 0.25, duration: 0.8, ease: "sine.inOut" }, 2.6)
    .to(verme, { boca: 0.95, duration: 0.45, ease: "back.out(2)" }, 3.6)
    .add(() => tremer(9, 0.8), 3.65)
    .to(verme, { boca: 0.1, duration: 0.7 }, 5)
    .to(verme, { sobe: 0, duration: 1.5, ease: "power2.in" }, 5.1)
    .add(() => areiaVoa(x, y, 80, 760), 6.1)
    .to(verme, { poeira: 0, duration: 1 }, 6.3);
}

// O ponto da tela onde a areia abre
function saida(parte = VERME_X) {
  const { left, bottom, width, height } = deserto.getBoundingClientRect();
  return { x: left + width * parte, y: bottom - height * crista(parte) + 10 };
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
  const { x, y } = saida();
  areiaVoa(x, y, 22 * batidas, 340 * batidas);
  gsap.fromTo(".duna-meio", { scaleY: 1 }, { keyframes: { scaleY: [1, 1 + batidas * 0.05, 0.98, 1] }, transformOrigin: "50% 100%", duration: 0.7, overwrite: "auto" });
  // A cada batida, o rastro chega mais perto
  gsap.timeline()
    .set(verme, { rastro: batidas === 1 ? -0.15 : verme.rastro })
    .to(verme, { rastroAltura: batidas * 0.5, duration: 0.5 }, 0.1)
    .to(verme, { rastro: batidas === 1 ? 0.3 : VERME_X, duration: 1.8, ease: "power1.inOut" }, 0.1);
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

// A cara da criatura: retalhos costurados, cabelo escorrido, um olho de cada cor. Uns 260 por 340, com o centro em 0,0.
function desenharCriatura(ctx, boca, s) {
  const traco = (d, tinta, grossura) => {
    ctx.strokeStyle = tinta;
    ctx.lineWidth = grossura;
    ctx.stroke(new Path2D(d));
  };
  const mancha = (d, tinta) => {
    ctx.fillStyle = tinta;
    ctx.fill(new Path2D(d));
  };
  // Pontos de costura atravessando uma linha de pontos
  const costurar = (pontos) => {
    ctx.strokeStyle = TINTAS.garganta;
    ctx.lineWidth = 3;
    ctx.beginPath();
    pontos.forEach((p) => ctx.lineTo(...p));
    ctx.stroke();
    ctx.lineWidth = 2.6;
    for (let i = 1; i < pontos.length; i++) {
      const [[x1, y1], [x2, y2]] = [pontos[i - 1], pontos[i]];
      const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
      for (const parte of [0.25, 0.75]) {
        const x = x1 + (x2 - x1) * parte;
        const y = y1 + (y2 - y1) * parte;
        ctx.beginPath();
        ctx.moveTo(x - Math.cos(a) * 8, y - Math.sin(a) * 8);
        ctx.lineTo(x + Math.cos(a + 0.2) * 8, y + Math.sin(a + 0.2) * 8);
        ctx.stroke();
      }
    }
  };
  ctx.lineCap = ctx.lineJoin = "round";
  const queixo = boca * 34;
  mancha("M-112-60C-150-190-60-205 0-200 70-205 150-180 116-50 128 30 140 110 118 190L86 120 92-40H-92L-84 124-122 196C-142 110-126 20-112-60Z", TINTAS.noite);
  const rosto = `M-92-92C-92-168-44-184 0-184S92-168 92-92C98-30 88 34 74 78 62 ${128 + queixo} 34 ${158 + queixo} 0 ${160 + queixo}S-62 ${128 + queixo}-74 78C-88 34-98-30-92-92Z`;
  const pele = ctx.createLinearGradient(-90, -150, 80, 150);
  pele.addColorStop(0, TINTAS["pele-morta"]);
  pele.addColorStop(0.55, TINTAS["pele-morta"]);
  pele.addColorStop(1, TINTAS["pele-sombra"]);
  mancha(rosto, pele);
  ctx.save();
  ctx.clip(new Path2D(rosto));
  ctx.globalAlpha *= 0.5;
  mancha("M-100-190H-18C-34-140-30-90-46-52L-100-40Z", TINTAS.azul); // retalho de outra cor
  mancha("M100 20C70 22 50 40 44 74L60 170H110Z", TINTAS["verme-luz"]);
  ctx.globalAlpha *= 1.2;
  mancha("M-92-30Q-46 0-40 60T-70 130L-110 90Z M92-30Q50 4 44 66T70 130L110 90Z", TINTAS["pele-sombra"]); // bochechas fundas
  ctx.restore();
  traco(rosto, TINTAS.noite, 5);
  // Olheiras, olhos e sobrancelhas
  mancha("M-80-54C-70-88-24-86-14-50-22-14-70-12-80-54ZM80-54C70-88 24-86 14-50 22-14 70-12 80-54Z", TINTAS["pele-sombra"]);
  mancha("M-76-52C-64-82-28-78-18-50-30-22-66-22-76-52ZM76-52C64-82 28-78 18-50 30-22 66-22 76-52Z", TINTAS.noite);
  const olhar = Math.sin(s * 45) * 1.6 * Math.max(0, 1 - s);
  for (const [x, iris] of [[-46, TINTAS.papel], [46, TINTAS.amarelo]]) {
    ctx.beginPath();
    ctx.ellipse(x, -50, 21, 17, 0, 0, 6.3);
    ctx.fillStyle = TINTAS["papel-sombra"];
    ctx.fill();
    traco(`M${x - 19}-50l9 3M${x + 19}-47l-10-2M${x - 12}-40l5-5`, TINTAS.teia, 1.6);
    ctx.beginPath();
    ctx.arc(x + olhar, -49, 9.5, 0, 6.3);
    ctx.fillStyle = iris;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = TINTAS.noite;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + olhar, -49, 3, 0, 6.3);
    ctx.fillStyle = TINTAS.noite;
    ctx.fill();
  }
  traco("M-88-74Q-50-102-12-72M88-74Q50-102 12-72", TINTAS.noite, 11);
  traco("M-8-62C-12-20-20 8-16 22Q0 36 16 22C20 8 12-20 8-62", TINTAS["pele-sombra"], 5);
  mancha("M-13 22q5 8 10 1zM13 22q-5 8-10 1z", TINTAS.noite);
  // A boca abre no grito
  const b = 12 + boca * 74;
  mancha(`M-50 58C-30 44 30 44 50 58C54 ${58 + b * 0.7} 30 ${62 + b} 0 ${62 + b}S-54 ${58 + b * 0.7}-50 58Z`, TINTAS.garganta);
  ctx.save();
  ctx.clip(new Path2D(`M-50 58C-30 44 30 44 50 58C54 ${58 + b * 0.7} 30 ${62 + b} 0 ${62 + b}S-54 ${58 + b * 0.7}-50 58Z`));
  mancha(`M-30 ${60 + b}Q0 ${26 + b} 30 ${60 + b}Z`, TINTAS.teia);
  for (let i = -4; i <= 4; i++) {
    mancha(`M${i * 11 - 5} 44h10l-1 ${19 - Math.abs(i)}q-4 4-8 0Z`, TINTAS["papel-sombra"]);
    if (boca > 0.3) mancha(`M${i * 10 - 4} ${70 + b}h8l-1-${20 - Math.abs(i) * 2}q-3-3-6 0Z`, TINTAS["areia-1"]);
  }
  ctx.restore();
  traco(`M-50 58C-30 44 30 44 50 58C54 ${58 + b * 0.7} 30 ${62 + b} 0 ${62 + b}S-54 ${58 + b * 0.7}-50 58Z`, TINTAS["pele-sombra"], 5);
  costurar([[-16, -184], [-30, -150], [-27, -112], [-40, -88]]);
  costurar([[92, -110], [60, -122], [26, -116], [4, -134], [6, -184]]);
  costurar([[-90, 4], [-66, 12], [-52, 34], [-60, 70]]);
  costurar([[54, 62], [66, 34], [92, 24]]);
  costurar([[10, 72 + b], [16, 110 + queixo], [8, 158 + queixo]]);
  // Fios de cabelo na frente do rosto
  for (const d of ["M-20-198C-60-170-84-120-88-30-92 20-96 70-110 130", "M6-200C-30-180-56-150-62-96", "M20-198C70-176 92-120 94-40 96 30 104 80 112 140", "M30-198C60-180 72-150 74-104", "M-4-200C10-176 24-160 26-128"]) traco(d, TINTAS.noite, 8);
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
    const SUSTO = 2.1; // tempo de ela achar que acabou
    const descargas = [{ quando: 0.6, raios: criar(innerWidth * 0.3) }, { quando: SUSTO, raios: criar(innerWidth * 0.8) }];
    gsap.delayedCall(0.6, tremer, [9, 0.5]);
    gsap.delayedCall(SUSTO, () => {
      tremer(22, 0.9);
      navigator.vibrate?.([120, 40, 220]);
    });
    palco.encenar((ctx, s, w, h) => {
      cobrir(ctx, w, h, TINTAS.noite, envelope(s, 4.6, 0.45) * 0.97);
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
      const pulo = s - SUSTO;
      if (pulo < 0) return;
      const chega = limitar(0, 1, pulo / 0.16);
      const treme = Math.max(0, 1 - pulo / 1.1);
      ctx.globalAlpha = 1 - suave(1.9, 2.4, pulo);
      ctx.translate(w / 2 + Math.sin(pulo * 71) * 9 * treme, h * 0.47 + Math.cos(pulo * 83) * 9 * treme);
      ctx.rotate(Math.sin(pulo * 37) * 0.035 * treme);
      ctx.scale(...Array(2).fill((Math.min(w / 300, h / 400) * 1.12) * (0.25 + 0.75 * chega + Math.sin(Math.min(1, pulo / 0.4) * Math.PI) * 0.14 + pulo * 0.035)));
      desenharCriatura(ctx, limitar(0, 1, pulo / 0.22) * (1 - suave(1.4, 1.9, pulo) * 0.7), pulo);
    }, 4.6);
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

function desenharMorcego(ctx, t, batida) {
  const asa = batida * t;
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
}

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

  // No livro, tudo começa quando ele cai pendurando uma cortina. No fim, em vez do escuro, havia luz.
  cortina() {
    const QUEDA = 2;
    const DURA = 4.8;
    const pano = (ctx, x, largura, altura, s, sentido) => {
      const DOBRAS = 7;
      for (let i = 0; i < DOBRAS; i++) {
        const passo = largura / DOBRAS;
        const px = x + i * passo;
        const balanco = Math.sin(s * 2.4 + i * 0.9) * 5 * sentido;
        const luz = ctx.createLinearGradient(px, 0, px + passo, 0);
        luz.addColorStop(0, TINTAS.garganta);
        luz.addColorStop(0.45, TINTAS.teia);
        luz.addColorStop(0.6, TINTAS.teia);
        luz.addColorStop(1, TINTAS.garganta);
        ctx.fillStyle = luz;
        ctx.beginPath();
        ctx.moveTo(px - 0.5, 0);
        ctx.lineTo(px + passo + 0.5, 0);
        ctx.quadraticCurveTo(px + passo + balanco, altura * 0.6, px + passo + balanco + 0.5, altura);
        ctx.quadraticCurveTo(px + passo / 2 + balanco, altura + 20, px + balanco - 0.5, altura);
        ctx.quadraticCurveTo(px + balanco, altura * 0.6, px - 0.5, 0);
        ctx.fill();
      }
      ctx.fillStyle = TINTAS.dourado;
      ctx.fillRect(x, altura - 26, largura, 7);
    };
    gsap.delayedCall(QUEDA, tremer, [13, 0.7]);
    palco.encenar((ctx, s, w, h) => {
      const fecha = suave(0, 0.95, s);
      const cai = Math.max(0, s - QUEDA);
      // A luz que estava atrás do pano
      const luz = suave(0.7, 1.2, s) * (1 - suave(DURA - 1.1, DURA, s));
      ctx.globalAlpha = luz;
      const clarao = ctx.createRadialGradient(w / 2, h * 0.44, 10, w / 2, h * 0.44, Math.hypot(w, h) * 0.62);
      clarao.addColorStop(0, TINTAS.papel);
      clarao.addColorStop(0.3, TINTAS.dourado);
      clarao.addColorStop(1, TINTAS.arrakis);
      ctx.fillStyle = clarao;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      // O varão solta de um lado e leva tudo junto
      ctx.translate(w * 0.04, 26);
      ctx.rotate(Math.min(1.15, cai * cai * 1.5));
      ctx.translate(0, cai * cai * h * 0.85);
      pano(ctx, -w * 0.04 - (1 - fecha) * w * 0.6, w * 0.53, h * 1.02, s, 1);
      pano(ctx, w * 0.47 + (1 - fecha) * w * 0.6, w * 0.53, h * 1.02, s, -1);
      ctx.globalAlpha = suave(0, 0.3, s);
      ctx.fillStyle = TINTAS.dourado;
      ctx.beginPath();
      ctx.roundRect(-w * 0.06, -12, w * 1.04, 16, 8);
      ctx.fill();
      for (const x of [-w * 0.05, w * 0.97]) {
        ctx.beginPath();
        ctx.arc(x, -4, 15, 0, 6.3);
        ctx.fill();
      }
    }, DURA);
    palco.soltar(46, () => ({ // a poeira dourada na luz
      desenho: DESENHOS.bolha, cor: sortear([TINTAS.papel, TINTAS.arrakis]), tamanho: entre(3, 9), x: entre(0, innerWidth), y: entre(innerHeight * 0.2, innerHeight),
      vy: entre(-70, -20), balanco: 50, vida: entre(1.4, 2.2), idade: -entre(2.2, 2.7),
    }));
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
      ctx.arc(w * 0.66, h * 0.28, Math.min(w, h) * 0.25, 0, 6.3);
      ctx.fill();
      ctx.fillStyle = TINTAS.tinta;
      // O sinal no céu chama por ela
      ctx.save();
      ctx.translate(w * 0.66, h * 0.265);
      desenharMorcego(ctx, Math.min(w, h) * 0.36, 0.1);
      ctx.font = `900 ${Math.min(w, h) * 0.12}px ${cor("--serifa")}`;
      ctx.textAlign = "center";
      ctx.fillText("Mih", 0, Math.min(w, h) * 0.16);
      ctx.restore();
      for (let i = 0; i * 64 < w; i++) ctx.fillRect(i * 64, h * (0.86 - ((i * 37) % 23) / 100), 58, h);
    }, 4.2);
    palco.soltar(34, () => ({
      desenho: (ctx, t, p) => desenharMorcego(ctx, t, Math.sin(p.idade * 17 + p.fase) * 0.22), cor: TINTAS.tinta, tamanho: entre(34, 100), x: -60, y: innerHeight * entre(0.4, 0.95),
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
  ScrollTrigger.create({ trigger: herois, start: "top 25%", end: "bottom 60%", onEnter: teias.escalar, onEnterBack: teias.escalar });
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
