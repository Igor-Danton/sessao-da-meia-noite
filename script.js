/* =====================================================================
   EDITE AQUI
   ===================================================================== */

// A carta. Deixe uma linha em branco entre os parágrafos.
const CARTA = `
Feliz aniversário, Mih! Dezessete anos, quem diria. Se a sua vida fosse um filme, eu dava cinco estrelas sem pensar e ainda escrevia a review em caps: SOU SUA FÃ OK.

Obrigado por cada intervalo, por cada sessão de Duna e por cada conversa sobre filme, livro ou série que vira um debate de uma hora. Você é daquelas pessoas que deixam tudo mais leve, principalmente de calça do Patolino.

Que esse ano seja a definição de absolute cinema pro max. Parabéns, Dona moça. 🌸
`;

const ASSINATURA = "— Igor";

// As legendas das polaroids, na ordem das fotos (foto-1 a foto-5).
const LEGENDAS = [
  "pose de protagonista",
  "enquadramento: nota zero. companhia: nota dez",
  "elenco de apoio: Ballerina Cappuccina e Tung Tung Tung Sahur",
  "a foto séria que durou dois segundos",
  "absolute cinema pro max",
];

/* =====================================================================
   FOTOS E MÚSICAS
   ===================================================================== */

// proporcao: largura / altura da foto na polaroid. foco: parte que aparece no corte.
const FOTOS = [
  { arquivo: "foto-1.jpg", largura: 400, altura: 910, proporcao: 0.68, foco: "50% 4%", giro: -3,
    alt: "Millena sorrindo na quadra, com as mãos na cintura" },
  { arquivo: "foto-2.jpg", largura: 900, altura: 1600, proporcao: 0.74, foco: "50% 82%", giro: 2.2,
    alt: "Selfie tirada de baixo: Igor no canto e Millena mostrando a língua e fazendo paz e amor" },
  { arquivo: "foto-3.jpg", largura: 1280, altura: 960, proporcao: 0.92, foco: "55% 50%", giro: -1.6,
    alt: "Duas mãos segurando os bonecos Ballerina Cappuccina e Tung Tung Tung Sahur na loja" },
  { arquivo: "foto-4.jpg", largura: 960, altura: 1280, proporcao: 0.75, foco: "50% 60%", giro: 2.8,
    alt: "Igor e Millena no espelho; ela tira a foto e mostra a língua" },
  { arquivo: "foto-5.jpg", largura: 899, altura: 1599, proporcao: 0.5625, foco: "50% 50%", giro: -2.2,
    alt: "Montagem: duas cenas de Duna na tela do cinema e, no meio, Millena e Igor no espelho de uma loja" },
];

const MUSICAS = [
  { arquivo: "01-disritmia.mp3", titulo: "Disritmia", artista: "Casuarina", segundos: 184 },
  { arquivo: "02-this-i-love.mp3", titulo: "This I Love", artista: "Guns N' Roses", segundos: 334 },
  { arquivo: "03-505.mp3", titulo: "505", artista: "Arctic Monkeys", segundos: 254 },
  { arquivo: "04-purple-rain.mp3", titulo: "Purple Rain", artista: "Prince", segundos: 522 },
  { arquivo: "05-carolina-carol-bela.mp3", titulo: "Carolina, Carol Bela", artista: "Toquinho e Jorge Ben Jor", segundos: 188 },
  { arquivo: "06-carta-ao-tempo.mp3", titulo: "Carta ao Tempo", artista: "TakaB e Anny", segundos: 177 },
  { arquivo: "07-i-wanna-be-yours.mp3", titulo: "I Wanna Be Yours", artista: "Arctic Monkeys", segundos: 184 },
  { arquivo: "08-love-me.mp3", titulo: "Love Me", artista: "Elvis Presley", segundos: 164 },
  { arquivo: "09-my-kind-of-woman.mp3", titulo: "My Kind of Woman", artista: "Mac DeMarco", segundos: 191 },
  { arquivo: "10-no-1-party-anthem.mp3", titulo: "No. 1 Party Anthem", artista: "Arctic Monkeys", segundos: 243 },
  { arquivo: "11-sign-of-the-times.mp3", titulo: "Sign of the Times", artista: "Harry Styles", segundos: 341 },
  { arquivo: "12-this-is-what-slow-dancing-feels-like.mp3", titulo: "this is what slow dancing feels like", artista: "JVKE", segundos: 147 },
];

/* =====================================================================
   A partir daqui é o funcionamento do site
   ===================================================================== */

const $ = (id) => document.getElementById(id);
const raiz = document.documentElement;
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const limitar = (v, min, max) => Math.min(max, Math.max(min, v));
const entre = (min, max) => min + Math.random() * (max - min);
const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];
const cor = (nome) => getComputedStyle(raiz).getPropertyValue(nome).trim();

/* ---------- Hortênsias ---------- */

const CORES_FLOR = ["--lilas", "--lilas-claro", "--lilas-fundo", "--azul", "--azul-claro"].map(cor);
const CORES_OURO = ["--ouro", "--ouro-claro", "--areia"].map(cor);
const COR_MIOLO = cor("--papel");
const COR_VEIO = cor("--veio");
const COR_SOMBRA = cor("--sombra-flor");
const COR_FUNDO = cor("--veludo");

// Uma flor de hortênsia: quatro pétalas largas que se encostam, com um miolo pequeno.
function desenharFlor(ctx, raio, preenchimento, petalas = 4) {
  ctx.fillStyle = preenchimento;
  ctx.strokeStyle = COR_VEIO;
  ctx.lineWidth = Math.max(0.5, raio * 0.028);
  for (let i = 0; i < petalas; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-raio * 0.72, -raio * 0.22, -raio * 0.62, -raio * 0.98, -raio * 0.06, -raio * 0.97);
    ctx.bezierCurveTo(raio * 0.62, -raio * 1.02, raio * 0.72, -raio * 0.24, 0, 0);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -raio * 0.16);
    ctx.quadraticCurveTo(raio * 0.05, -raio * 0.45, 0, -raio * 0.72);
    ctx.stroke();
    ctx.restore();
  }
  if (petalas === 4) {
    ctx.beginPath();
    ctx.arc(0, 0, raio * 0.1, 0, Math.PI * 2);
    ctx.fillStyle = COR_MIOLO;
    ctx.fill();
  }
}

// Gerador com semente: o buquê fica igual a cada visita e a cada redimensionamento.
function sorteioFixo(semente) {
  let s = semente;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function desenharHortensia(canvas) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;
  const escala = Math.min(devicePixelRatio || 1, 2);
  canvas.width = w * escala;
  canvas.height = h * escala;
  const ctx = canvas.getContext("2d");
  ctx.scale(escala, escala);

  const total = Number(canvas.dataset.hortensia);
  const sorteio = sorteioFixo(total * 97 + 16);
  const raioBuque = Math.min(w, h) * 0.42;
  const raioFlor = (raioBuque / Math.sqrt(total)) * 1.75;

  // Distribuição em espiral, de fora para dentro, para o centro ficar por cima.
  for (let i = total - 1; i >= 0; i--) {
    const distancia = Math.sqrt((i + 0.5) / total);
    const angulo = i * 2.39996;
    const x = w / 2 + Math.cos(angulo) * distancia * raioBuque + (sorteio() - 0.5) * raioFlor * 0.5;
    const y = h / 2 + Math.sin(angulo) * distancia * raioBuque * 0.94 + (sorteio() - 0.5) * raioFlor * 0.5;
    const tamanho = raioFlor * (1.06 - distancia * 0.24) * (0.9 + sorteio() * 0.2);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(sorteio() * Math.PI);
    ctx.shadowColor = COR_SOMBRA;
    ctx.shadowBlur = raioFlor * 0.35 * escala;
    ctx.shadowOffsetY = raioFlor * 0.12 * escala;
    desenharFlor(ctx, tamanho, CORES_FLOR[Math.floor(sorteio() * CORES_FLOR.length)]);
    // As flores da borda ficam na sombra, o que dá volume ao buquê.
    ctx.shadowColor = "transparent";
    ctx.globalAlpha = Math.max(0, distancia - 0.45) * 0.75;
    desenharFlor(ctx, tamanho, COR_FUNDO);
    ctx.restore();
  }
}

const desenharTodas = () => document.querySelectorAll("[data-hortensia]").forEach(desenharHortensia);
let larguraAnterior = innerWidth;
addEventListener("resize", () => {
  // No celular a barra de endereço muda só a altura: não precisa redesenhar.
  if (innerWidth === larguraAnterior) return;
  larguraAnterior = innerWidth;
  desenharTodas();
  recortarIngresso();
});

/* ---------- Chuva de pétalas ---------- */

const chuva = (() => {
  const canvas = $("petalas");
  const ctx = canvas.getContext("2d");
  let particulas = [];
  let quadro = 0;
  let anterior = 0;

  // Cada cor vira dois moldes: a flor inteira e uma pétala solta.
  const fazerMoldes = (cores) => cores.flatMap((c) => [4, 1].map((petalas) => {
    const molde = document.createElement("canvas");
    molde.width = molde.height = 96;
    const m = molde.getContext("2d");
    m.translate(48, petalas === 1 ? 84 : 48);
    desenharFlor(m, petalas === 1 ? 70 : 44, c, petalas);
    return molde;
  }));
  const moldes = { flor: fazerMoldes(CORES_FLOR), ouro: fazerMoldes(CORES_OURO) };

  function ajustar() {
    const escala = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * escala;
    canvas.height = innerHeight * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
  }

  function passo(agora) {
    const dt = Math.min((agora - anterior) / 1000, 0.1);
    anterior = agora;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    particulas = particulas.filter((p) => p.y < innerHeight + 60);
    for (const p of particulas) {
      if (p.espera > 0) {
        p.espera -= dt;
        continue;
      }
      p.tempo += dt;
      p.vy += (p.queda - p.vy) * 1.9 * dt;
      p.vx *= 1 - 1.3 * dt;
      p.x += (p.vx + Math.sin(p.tempo * p.balanco + p.fase) * 34) * dt;
      p.y += p.vy * dt;
      p.giro += p.rotacao * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      ctx.scale(0.35 + 0.65 * Math.abs(Math.cos(p.tempo * p.virada + p.fase)), 1);
      ctx.drawImage(p.molde, -p.tamanho / 2, -p.tamanho / 2, p.tamanho, p.tamanho);
      ctx.restore();
    }
    quadro = particulas.length ? requestAnimationFrame(passo) : 0;
  }

  function soltar(novas) {
    if (menosMovimento.matches) return;
    particulas.push(...novas);
    if (quadro) return;
    ajustar();
    anterior = performance.now();
    quadro = requestAnimationFrame(passo);
  }

  const nova = (tipo) => ({
    molde: sortear(moldes[tipo]), tamanho: entre(16, 40), giro: entre(0, 6), rotacao: entre(-1.6, 1.6),
    tempo: 0, fase: entre(0, 6), balanco: entre(1, 2.4), virada: entre(0.8, 2.2), queda: entre(120, 230), espera: 0,
  });

  addEventListener("resize", () => quadro && ajustar());

  return {
    explosao(x, y, quantidade) {
      soltar(Array.from({ length: quantidade }, () => {
        const angulo = entre(-Math.PI * 0.95, -Math.PI * 0.05);
        const forca = entre(220, 1050);
        return { ...nova("flor"), x: x + entre(-90, 90), y, vx: Math.cos(angulo) * forca, vy: Math.sin(angulo) * forca };
      }));
    },
    queda(quantidade, duracao, tipo = "flor") {
      soltar(Array.from({ length: quantidade }, () => (
        { ...nova(tipo), x: entre(-20, innerWidth + 20), y: -50, vx: 0, vy: 60, espera: entre(0, duracao) }
      )));
    },
    dourar(ligado) {
      for (const p of particulas) p.molde = sortear(moldes[ligado ? "ouro" : "flor"]);
    },
  };
})();

/* ---------- Ingresso ---------- */

const porta = $("porta");
const corpo = $("ingresso-corpo");
const canhoto = $("canhoto");
const DENTE = 9; // metade da sobreposição entre as duas partes, igual a --dente no CSS

// Corta as duas metades com a mesma borda irregular: juntas, elas se encaixam.
function recortarIngresso() {
  const w = corpo.offsetWidth;
  if (!w) return;
  const furo = 11;
  const sorteio = sorteioFixo(1612);
  const rasgo = [];
  for (let x = furo + 6; x < w - furo - 4; x += 5 + sorteio() * 5) rasgo.push([x, (sorteio() - 0.5) * DENTE]);

  // sentido -1: meio furo para cima (corpo). sentido 1: meio furo para baixo (canhoto).
  const borda = (sentido, yCostura) => {
    const arco = [0, 15, 30, 45, 60, 75, 90].map((graus) => {
      const a = (graus * Math.PI) / 180;
      return [furo * Math.sin(a), sentido * furo * Math.cos(a)];
    });
    const direita = arco.map(([x, y]) => [w - x, y]).reverse();
    return [...arco, ...rasgo, ...direita].map(([x, y]) => `${x.toFixed(1)}px ${(yCostura + y).toFixed(1)}px`);
  };

  corpo.style.clipPath = `polygon(0 0, 100% 0, ${borda(-1, corpo.offsetHeight - DENTE).reverse().join(", ")})`;
  canhoto.style.clipPath = `polygon(${borda(1, DENTE).join(", ")}, 100% 100%, 0 100%)`;
}

let rasgado = false;
let arrasto = null;
let ignorarClique = false;

canhoto.addEventListener("pointerdown", (e) => {
  if (rasgado || (e.pointerType === "mouse" && e.button !== 0)) return;
  arrasto = { x: e.clientX, y: e.clientY, forca: 0 };
  ignorarClique = false;
  canhoto.setPointerCapture(e.pointerId);
  canhoto.classList.add("puxando");
});

canhoto.addEventListener("pointermove", (e) => {
  if (!arrasto || rasgado) return;
  const dx = e.clientX - arrasto.x;
  const dy = e.clientY - arrasto.y;
  if (Math.hypot(dx, dy) > 8) ignorarClique = true;
  const forca = limitar(Math.hypot(dx, Math.max(0, dy)) / 130, 0, 1.4);
  arrasto.forca = forca;
  // Primeiro ele abre pelo lado puxado, ainda preso no outro canto; depois solta.
  const lado = dx < 0 ? -1 : 1;
  const solto = Math.max(0, forca - 0.45);
  canhoto.style.transformOrigin = lado > 0 ? "0% 0%" : "100% 0%";
  canhoto.style.transform = `translate(${dx * solto * 0.7}px, ${Math.max(0, dy) * solto * 0.7}px) rotate(${lado * forca * 11}deg)`;
});

function devolverCanhoto() {
  arrasto = null;
  canhoto.classList.remove("puxando");
  canhoto.style.transform = "";
}
canhoto.addEventListener("pointerup", () => {
  if (!arrasto || rasgado) return;
  if (ignorarClique && arrasto.forca > 0.5) {
    arrasto = null;
    rasgar();
  } else {
    devolverCanhoto();
  }
});
canhoto.addEventListener("pointercancel", () => !rasgado && devolverCanhoto());
canhoto.addEventListener("click", () => {
  if (ignorarClique) {
    ignorarClique = false;
    return;
  }
  rasgar();
});
$("entrar").addEventListener("click", rasgar);

function rasgar() {
  if (rasgado) return;
  rasgado = true;
  tocarFaixa(0); // precisa acontecer dentro do gesto dela

  const calmo = menosMovimento.matches;
  if (!calmo) {
    const caixa = canhoto.getBoundingClientRect();
    const lado = canhoto.style.transformOrigin.startsWith("100%") ? -1 : 1;
    canhoto.animate(
      [
        { transform: canhoto.style.transform || "none" },
        { transform: `translate(${lado * 70}px, 110vh) rotate(${lado * 48}deg)` },
      ],
      { duration: 1100, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)", fill: "forwards" },
    );
    chuva.explosao(caixa.left + caixa.width / 2, caixa.top, 80);
    chuva.queda(45, 2.5);
  }

  porta.classList.add("aberta");
  raiz.classList.remove("na-porta");
  $("sessao").inert = false;
  $("rodape").inert = false;
  scrollTo(0, 0);
  setTimeout(() => {
    porta.remove();
    $("titulo").focus({ preventScroll: true });
    som.hidden = false;
    vigiaSom.observe($("toca"));
    vigiaSom.observe(video);
    if (!calmo) iniciarCreditos();
  }, calmo ? 300 : 2200);
}

/* ---------- Carta ---------- */

for (const paragrafo of CARTA.trim().split(/\n\s*\n/)) {
  const p = document.createElement("p");
  p.textContent = paragrafo.trim();
  $("carta").append(p);
}
$("assinatura").textContent = ASSINATURA;

/* ---------- Varal de fotos ---------- */

const varal = $("varal");
let varalArrastou = false;
let pegada = null;

FOTOS.forEach((foto, i) => {
  const item = document.createElement("li");
  item.innerHTML = `
    <svg class="corda" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6Q50 40 100 6"/></svg>
    <button type="button" class="polaroid">
      <span class="pregador" aria-hidden="true"></span>
      <img loading="lazy" decoding="async" draggable="false">
      <span class="legenda"></span>
    </button>`;
  const botao = item.querySelector("button");
  const img = item.querySelector("img");
  botao.style.setProperty("--giro", `${foto.giro}deg`);
  botao.style.setProperty("--proporcao", foto.proporcao);
  img.width = foto.largura;
  img.height = foto.altura;
  img.style.objectPosition = foto.foco;
  img.alt = foto.alt;
  img.src = `assets/fotos/${foto.arquivo}`;
  item.querySelector(".legenda").textContent = LEGENDAS[i] ?? "";
  botao.addEventListener("click", () => !varalArrastou && abrirFoto(i));
  varal.append(item);
});

// No toque a rolagem é nativa; com o mouse, o varal também pode ser arrastado.
varal.addEventListener("pointerdown", (e) => {
  varalArrastou = false;
  if (e.pointerType === "mouse" && e.button === 0) pegada = { x: e.clientX, rolagem: varal.scrollLeft };
});
addEventListener("pointermove", (e) => {
  if (!pegada) return;
  const dx = e.clientX - pegada.x;
  if (Math.abs(dx) > 6) {
    varalArrastou = true;
    varal.classList.add("arrastando");
  }
  if (varalArrastou) varal.scrollLeft = pegada.rolagem - dx;
});
addEventListener("pointerup", () => {
  pegada = null;
  varal.classList.remove("arrastando");
});

const ampliada = $("ampliada");
let fotoAberta = 0;
function mostrarFoto(i) {
  fotoAberta = (i + FOTOS.length) % FOTOS.length;
  const foto = FOTOS[fotoAberta];
  const img = $("ampliada-img");
  img.width = foto.largura;
  img.height = foto.altura;
  img.src = `assets/fotos/${foto.arquivo}`;
  img.alt = foto.alt;
  $("ampliada-legenda").textContent = LEGENDAS[fotoAberta] ?? "";
}
function abrirFoto(i) {
  mostrarFoto(i);
  ampliada.showModal();
}
$("foto-anterior").addEventListener("click", () => mostrarFoto(fotoAberta - 1));
$("foto-proxima").addEventListener("click", () => mostrarFoto(fotoAberta + 1));
$("foto-fechar").addEventListener("click", () => ampliada.close());
ampliada.addEventListener("click", (e) => e.target === ampliada && ampliada.close());
ampliada.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mostrarFoto(fotoAberta - 1);
  if (e.key === "ArrowRight") mostrarFoto(fotoAberta + 1);
});

/* ---------- Trilha sonora ---------- */

const audio = $("audio");
const video = $("video");
const progresso = $("progresso");
const som = $("som");
let faixa = 0;
let arrastandoTempo = false;

const relogio = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const botoesFaixa = MUSICAS.map((musica, i) => {
  const item = document.createElement("li");
  item.innerHTML = `<button type="button"><span class="faixa-titulo"></span><span class="faixa-artista"></span><span class="faixa-tempo"></span></button>`;
  item.querySelector(".faixa-titulo").textContent = musica.titulo;
  item.querySelector(".faixa-artista").textContent = musica.artista;
  item.querySelector(".faixa-tempo").textContent = relogio(musica.segundos);
  const botao = item.querySelector("button");
  botao.addEventListener("click", () => (i === faixa ? alternarMusica() : tocarFaixa(i)));
  $("faixas").append(item);
  return botao;
});

function carregarFaixa(i) {
  faixa = (i + MUSICAS.length) % MUSICAS.length;
  const musica = MUSICAS[faixa];
  const endereco = `assets/musicas/${musica.arquivo}`;
  if (audio.getAttribute("src") !== endereco) audio.src = endereco;
  else audio.currentTime = 0;
  $("agora-titulo").textContent = musica.titulo;
  $("agora-artista").textContent = musica.artista;
  mostrarTempo(0);
  botoesFaixa.forEach((b, n) => (n === faixa ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: musica.titulo, artist: musica.artista, album: "Sessão especial: Millena, 17" });
  }
}

function tocar() {
  audio.play().catch((erro) => {
    // Trocar de faixa no meio do carregamento interrompe a anterior: é esperado.
    if (erro.name === "AbortError") return;
    // Se o navegador recusar o gesto de arrastar, a música começa no próximo toque.
    if (erro.name === "NotAllowedError") {
      addEventListener("click", (e) => {
        if (audio.paused && !e.target.closest(".som, .trilha, video")) tocar();
      }, { once: true });
      return;
    }
    $("agora-artista").textContent = "Não consegui carregar esta música. Tente a próxima.";
    console.error("Falha ao tocar", MUSICAS[faixa].arquivo, erro);
  });
}

function tocarFaixa(i) {
  carregarFaixa(i);
  tocar();
}
const alternarMusica = () => (audio.paused ? tocar() : audio.pause());

const duracao = () => (Number.isFinite(audio.duration) ? audio.duration : MUSICAS[faixa].segundos);
function mostrarTempo(atual) {
  const total = duracao();
  const parte = limitar((atual / total) * 100, 0, 100);
  progresso.value = parte;
  progresso.style.setProperty("--parte", `${parte}%`);
  progresso.setAttribute("aria-valuetext", `${relogio(atual)} de ${relogio(total)}`);
  $("tempo-atual").textContent = relogio(atual);
  $("tempo-total").textContent = relogio(Math.round(total));
}

function refletirEstado() {
  const tocando = !audio.paused;
  raiz.classList.toggle("tocando", tocando);
  $("tocar").setAttribute("aria-label", tocando ? "Pausar" : "Tocar");
  som.setAttribute("aria-label", tocando ? "Pausar música" : "Tocar música");
}

audio.addEventListener("play", () => {
  video.pause();
  refletirEstado();
});
audio.addEventListener("pause", refletirEstado);
audio.addEventListener("ended", () => tocarFaixa(faixa + 1));
audio.addEventListener("loadedmetadata", () => mostrarTempo(audio.currentTime));
audio.addEventListener("timeupdate", () => !arrastandoTempo && mostrarTempo(audio.currentTime));
video.addEventListener("play", () => audio.pause());

progresso.addEventListener("input", () => {
  arrastandoTempo = true;
  mostrarTempo((progresso.value / 100) * duracao());
});
progresso.addEventListener("change", () => {
  audio.currentTime = (progresso.value / 100) * duracao();
  arrastandoTempo = false;
});
$("tocar").addEventListener("click", alternarMusica);
som.addEventListener("click", alternarMusica);
$("anterior").addEventListener("click", () => tocarFaixa(faixa - 1));
$("proxima").addEventListener("click", () => tocarFaixa(faixa + 1));
if ("mediaSession" in navigator) {
  navigator.mediaSession.setActionHandler("previoustrack", () => tocarFaixa(faixa - 1));
  navigator.mediaSession.setActionHandler("nexttrack", () => tocarFaixa(faixa + 1));
}

// O botão flutuante some quando o player ou o vídeo já estão na tela.
const aVista = new Set();
const vigiaSom = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    if (e.isIntersecting) aVista.add(e.target);
    else aVista.delete(e.target);
  }
  som.hidden = aVista.size > 0;
}, { threshold: 0.3 });

/* ---------- Créditos ---------- */

function iniciarCreditos() {
  const tela = $("creditos-tela");
  const rolo = $("creditos-rolo");
  const botao = $("creditos-botao");
  const VELOCIDADE = 38; // pixels por segundo
  let posicao = 0;
  let pausado = false;
  let visivel = false;
  let anterior = 0;
  let quadro = 0;

  tela.classList.add("rolando");
  botao.hidden = false;

  const inicio = () => tela.clientHeight * 0.5;
  const fim = () => {
    const ultimo = rolo.lastElementChild;
    return tela.clientHeight / 2 - (ultimo.offsetTop + ultimo.offsetHeight / 2);
  };
  const acabou = () => inicio() - posicao <= fim();
  const pintar = () => {
    rolo.style.transform = `translate3d(0, ${Math.max(fim(), inicio() - posicao)}px, 0)`;
  };

  function passo(agora) {
    posicao += Math.min((agora - anterior) / 1000, 0.25) * VELOCIDADE;
    anterior = agora;
    pintar();
    if (acabou()) {
      quadro = 0;
      botao.textContent = "Rolar de novo";
    } else {
      quadro = requestAnimationFrame(passo);
    }
  }
  function atualizar() {
    const deveRolar = visivel && !pausado && !acabou();
    if (deveRolar && !quadro) {
      anterior = performance.now();
      quadro = requestAnimationFrame(passo);
    } else if (!deveRolar && quadro) {
      cancelAnimationFrame(quadro);
      quadro = 0;
    }
  }

  botao.addEventListener("click", () => {
    if (acabou()) {
      posicao = 0;
      pausado = false;
    } else {
      pausado = !pausado;
    }
    botao.textContent = pausado ? "Continuar créditos" : "Pausar créditos";
    atualizar();
  });
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    atualizar();
  }, { threshold: 0.35 }).observe(tela);
  pintar();
}

/* ---------- Lumos / Nox ---------- */

let apagar = 0;
function lumos() {
  clearTimeout(apagar);
  raiz.classList.add("lumos");
  $("feitico").textContent = "Lumos! O site acendeu.";
  chuva.dourar(true);
  chuva.queda(70, 3.5, "ouro");
  apagar = setTimeout(nox, 9000);
}
function nox() {
  clearTimeout(apagar);
  if (!raiz.classList.contains("lumos")) return;
  raiz.classList.remove("lumos");
  $("feitico").textContent = "Nox. Tudo voltou ao normal.";
  chuva.dourar(false);
}

let digitado = "";
addEventListener("keydown", (e) => {
  if (e.key.length !== 1 || !rasgado) return;
  digitado = (digitado + e.key.toLowerCase()).slice(-5);
  if (digitado === "lumos") lumos();
  if (digitado.endsWith("nox")) nox();
});

let toques = [];
$("varinha").addEventListener("click", () => {
  const agora = performance.now();
  toques = [...toques.filter((t) => agora - t < 1500), agora];
  if (toques.length < 3) return;
  toques = [];
  if (raiz.classList.contains("lumos")) nox();
  else lumos();
});

/* ---------- Abertura ---------- */

history.scrollRestoration = "manual";
$("sessao").inert = true;
$("rodape").inert = true;
audio.preload = "auto"; // só a música 1 carrega antes; as outras, quando ela escolher
carregarFaixa(0);
recortarIngresso();
desenharTodas();
document.fonts?.ready.then(recortarIngresso);
