/* =====================================================================
   EDITE AQUI
   ===================================================================== */

// A carta. Deixe uma linha em branco entre os parágrafos.
const CARTA = `
Feliz aniversário, Mih! Dezessete anos, quem diria. Se a sua vida fosse um filme, eu dava cinco estrelas sem pensar 2x e ainda escrevia a review em caps: SOU SUA FÃ OK? kkkkkk

Obrigado por cada momento que passou junto comigo e a Debs, por cada sessão de cinema, cada risada incrível que você tem, e por cada conversa que sempre leva a um enchendo o saco do outro, por ter aprendido a jogar Minecraft comigo. Você é daquelas pessoas que deixam tudo mais leve e de longe minha cara metade, gosto muito de você, e cada dia fico mais feliz de ter encontrado uma nerd tão nerd como eu. Vista mais suas calças de shopping, tire mais fotos sorrindo pois ele é lindo! ria mais, se divirta mais e viva mais com Deus pois a sua caminhada é muito abençoada.

Que esse ano que está por vir seja a definição de Absolute cinema pro max, Parabéns, Dona moça. 🌸
`;

const ASSINATURA = "— Igor";

// O trecho da carta que ganha marca-texto (precisa estar escrito igual na carta).
const GRITO = "SOU SUA FÃ OK?";

// As frases das duas fitas que correm na tela.
const FITA_AMARELA = ["Mih", "Lena", "Guria", "Dona moça", "Millena"];
const FITA_LARANJA = ["calça do Patolino", "qualquer chocolate, menos o amargo", "sessão de Duna", "oh captain, my captain", "nos vemos no intervalo"];

// Volume da primeira música, de 0 a 100.
const VOLUME_INICIAL = 40;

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
  { arquivo: "foto-6.jpg", largura: 1600, altura: 1200, proporcao: 1.12, foco: "78% 50%", giro: 1.8,
    alt: "Silhueta de cabelo comprido na sala de cinema, com os créditos subindo e o letreiro IMAX aceso" },
  { arquivo: "foto-7.jpg", largura: 1458, altura: 1079, proporcao: 0.9, foco: "58% 50%", giro: -2.6,
    alt: "Cachorro azul dentro do carro, de boca aberta e língua para fora" },
  { arquivo: "foto-8.jpg", largura: 995, altura: 960, proporcao: 0.96, foco: "60% 50%", giro: 2.4,
    alt: "Millena sorrindo e fazendo paz e amor ao lado do Papai Noel" },
];

// capa: arquivo em assets/capas. cor: fundo da cena e da caixinha enquanto a música toca.
const MUSICAS = [
  { arquivo: "01-disritmia.mp3", capa: "01.jpg", cor: "#7A2409", titulo: "Disritmia", artista: "Casuarina", segundos: 184 },
  { arquivo: "02-this-i-love.mp3", capa: "02.jpg", cor: "#3B3325", titulo: "This I Love", artista: "Guns N' Roses", segundos: 334 },
  { arquivo: "03-505.mp3", capa: "03.jpg", cor: "#22262B", titulo: "505", artista: "Arctic Monkeys", segundos: 254 },
  { arquivo: "04-purple-rain.mp3", capa: "04.jpg", cor: "#3A1268", titulo: "Purple Rain", artista: "Prince", segundos: 522 },
  { arquivo: "05-carolina-carol-bela.mp3", capa: "05.jpg", cor: "#3F6B1E", titulo: "Carolina, Carol Bela", artista: "Toquinho e Jorge Ben Jor", segundos: 188 },
  { arquivo: "06-carta-ao-tempo.mp3", capa: "06.jpg", cor: "#0A2A85", titulo: "Carta ao Tempo", artista: "TakaB e Anny", segundos: 177 },
  { arquivo: "07-i-wanna-be-yours.mp3", capa: "07.jpg", cor: "#0C1519", titulo: "I Wanna Be Yours", artista: "Arctic Monkeys", segundos: 184 },
  { arquivo: "08-love-me.mp3", capa: "08.jpg", cor: "#7C3A1E", titulo: "Love Me", artista: "Elvis Presley", segundos: 164 },
  { arquivo: "09-my-kind-of-woman.mp3", capa: "09.jpg", cor: "#1F2A2A", titulo: "My Kind of Woman", artista: "Mac DeMarco", segundos: 191 },
  { arquivo: "10-no-1-party-anthem.mp3", capa: "10.jpg", cor: "#1A1B2E", titulo: "No. 1 Party Anthem", artista: "Arctic Monkeys", segundos: 243 },
  { arquivo: "11-sign-of-the-times.mp3", capa: "11.jpg", cor: "#8A474C", titulo: "Sign of the Times", artista: "Harry Styles", segundos: 341 },
  { arquivo: "12-this-is-what-slow-dancing-feels-like.mp3", capa: "12.jpg", cor: "#5A1237", titulo: "this is what slow dancing feels like", artista: "JVKE", segundos: 147 },
];

/* =====================================================================
   A partir daqui é o funcionamento do site
   ===================================================================== */

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (id) => document.getElementById(id);
const todos = (seletor, onde = document) => [...onde.querySelectorAll(seletor)];
const raiz = document.documentElement;
const calmo = raiz.classList.contains("calmo"); // decidido no <head>
const limitar = gsap.utils.clamp;
const entre = gsap.utils.random;
const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];
const cor = (nome) => getComputedStyle(raiz).getPropertyValue(nome).trim();

// Liga uma função a cada quadro só enquanto o elemento está na tela.
// quadros: limite por segundo, para os desenhos pesados não esquentarem o celular.
function enquantoVisivel(elemento, desenhar, quadros = 60) {
  let ligada = false;
  let juntou = 0;
  const funcao = (tempo, delta) => {
    juntou += delta;
    if (quadros < 60 && juntou < 1000 / quadros - 6) return;
    desenhar(tempo, juntou);
    juntou = 0;
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === ligada) return;
    ligada = e.isIntersecting;
    if (ligada) gsap.ticker.add(funcao);
    else gsap.ticker.remove(funcao);
  }).observe(elemento);
}

// Velocidade da rolagem da página, suavizada. Usada pelas fitas e pelo varal.
let velocidade = 0;
let rolagemAnterior = 0;
gsap.ticker.add((_, dt) => {
  const bruta = ((scrollY - rolagemAnterior) / Math.max(dt, 1)) * 1000;
  rolagemAnterior = scrollY;
  velocidade += (bruta - velocidade) * 0.15;
});

/* ---------- Animações: ligar e desligar ---------- */

$("troca-rodape").textContent = calmo ? "Ligar animações" : "Desligar animações";
todos(".troca-animacao").forEach((botao) => botao.addEventListener("click", () => {
  try {
    localStorage.setItem("animacoes", calmo ? "ligadas" : "desligadas");
  } catch (erro) {
    console.error("O navegador não deixou guardar a escolha de animações", erro);
  }
  location.reload();
}));

/* ---------- Hortênsias ---------- */

const CORES_FLOR = [1, 2, 3, 4, 5].map((n) => cor(`--flor-${n}`));
const CORES_OURO = ["--amarelo", "--arrakis", "--papel"].map(cor);

// Uma sépala de hortênsia: larga, arredondada, com uma pontinha. O centro da flor fica em 0,0.
function tracarSepala(ctx, r) {
  ctx.beginPath();
  ctx.moveTo(0, r * 0.06);
  ctx.bezierCurveTo(-r * 0.52, -r * 0.04, -r * 0.94, -r * 0.5, -r * 0.54, -r * 0.84);
  ctx.quadraticCurveTo(-r * 0.24, -r * 1.02, 0, -r * 1.05);
  ctx.quadraticCurveTo(r * 0.24, -r * 1.02, r * 0.54, -r * 0.84);
  ctx.bezierCurveTo(r * 0.94, -r * 0.5, r * 0.52, -r * 0.04, 0, r * 0.06);
}

function desenharSepala(ctx, r, tinta) {
  ctx.save();
  ctx.shadowColor = cor("--flor-sombra");
  ctx.shadowBlur = r * 0.12;
  tracarSepala(ctx, r);
  ctx.fillStyle = tinta;
  ctx.fill();
  ctx.restore();

  ctx.save();
  tracarSepala(ctx, r);
  ctx.clip();
  // Clara no centro e na beirada, mais forte no meio, como a flor de verdade.
  const luz = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.05);
  luz.addColorStop(0, cor("--flor-luz"));
  luz.addColorStop(0.42, cor("--flor-nada"));
  luz.addColorStop(0.84, cor("--flor-nada"));
  luz.addColorStop(1, cor("--flor-luz"));
  ctx.fillStyle = luz;
  ctx.fillRect(-r, -r * 1.1, r * 2, r * 1.3);
  ctx.strokeStyle = cor("--flor-veio");
  ctx.lineWidth = Math.max(0.6, r * 0.026);
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.1);
  ctx.lineTo(0, -r * 0.94);
  for (const lado of [-1, 1]) {
    for (const [sai, abre, chega] of [[0.16, 0.46, 0.52], [0.32, 0.4, 0.78], [0.52, 0.24, 0.92]]) {
      ctx.moveTo(0, -r * sai);
      ctx.quadraticCurveTo(lado * r * abre * 0.5, -r * (sai + 0.08), lado * r * abre, -r * chega);
    }
  }
  ctx.stroke();
  ctx.restore();

  tracarSepala(ctx, r);
  ctx.strokeStyle = cor("--flor-veio");
  ctx.lineWidth = Math.max(0.6, r * 0.022);
  ctx.stroke();
}

function desenharFlor(ctx, raio, tinta, petalas = 4) {
  for (let i = 0; i < petalas; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2 + (i % 2 ? 0.07 : -0.05));
    desenharSepala(ctx, raio * (i % 2 ? 0.94 : 1), tinta);
    ctx.restore();
  }
  if (petalas === 1) return;
  // O miolo: um botãozinho fechado.
  for (const [tamanho, pintura, dx] of [[0.15, "--flor-sombra", 0], [0.125, "--flor-miolo", 0], [0.05, "--flor-5", -0.04]]) {
    ctx.beginPath();
    ctx.arc(dx * raio, dx * raio, raio * tamanho, 0, Math.PI * 2);
    ctx.fillStyle = cor(pintura);
    ctx.fill();
  }
}

// Cada flor é desenhada uma vez só, num molde; depois o molde é carimbado na tela.
// sombra vai de 0 (iluminada) a 1 (do lado escuro da hortênsia).
function fazerMolde(tinta, { petalas = 4, sombra = 0 } = {}) {
  const molde = document.createElement("canvas");
  molde.width = molde.height = 144;
  const ctx = molde.getContext("2d");
  ctx.translate(72, petalas === 1 ? 128 : 72);
  desenharFlor(ctx, petalas === 1 ? 108 : 64, tinta, petalas);
  if (sombra) {
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalAlpha = sombra;
    ctx.fillStyle = cor("--flor-tinta");
    ctx.fillRect(-80, -140, 160, 280);
  }
  return molde;
}

// Do azul ao rosa, em ordem, cada cor em quatro luzes.
const MOLDES_BUQUE = [1, 2, 3, 4, 5].map((n) => [0, 0.35, 0.7, 1].map((sombra) => fazerMolde(cor(`--flor-${n}`), { sombra })));

// A folha da hortênsia: grande, oval, com a beirada serrilhada.
const MOLDE_FOLHA = (() => {
  const molde = document.createElement("canvas");
  molde.width = 260;
  molde.height = 380;
  const ctx = molde.getContext("2d");
  ctx.translate(130, 372);
  const largura = (u) => 118 * Math.sin(Math.PI * u ** 0.72) ** 0.85;
  const DENTES = 22;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (const lado of [-1, 1]) {
    for (let i = 1; i <= DENTES; i++) {
      const u = (lado < 0 ? i : DENTES - i) / DENTES;
      ctx.lineTo(lado * (largura(u) + (u > 0.04 && u < 0.96 ? 7 : 0)), -u * 350 - 5);
      ctx.lineTo(lado * largura(limitar(0, 1, u + 0.012)), -u * 350 - 9);
    }
  }
  ctx.closePath();
  const verde = ctx.createLinearGradient(-110, 0, 110, -60);
  verde.addColorStop(0, cor("--folha"));
  verde.addColorStop(0.5, cor("--folha-clara"));
  verde.addColorStop(1, cor("--folha"));
  ctx.fillStyle = verde;
  ctx.fill();
  ctx.clip();
  ctx.strokeStyle = cor("--folha-veio");
  ctx.lineCap = "round";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -345);
  ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 1; i < 8; i++) {
    for (const lado of [-1, 1]) {
      ctx.moveTo(0, -i * 40);
      ctx.quadraticCurveTo(lado * 56, -i * 40 - 18, lado * 112, -i * 40 - 70);
    }
  }
  ctx.stroke();
  return molde;
})();

// Gerador com semente: o buquê fica igual a cada visita.
function sorteioFixo(semente) {
  let s = semente;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

// Um buquê que floresce, balança no vento, foge do dedo e se desmancha.
// lugar(largura, altura) devolve o centro e o raio dentro do canvas, e as folhas:
// para que lado aponta cada uma, em graus (0 é para a direita, 90 é para baixo).
function criarBuque(canvas, { total, lugar, vivo = false }) {
  const ctx = canvas.getContext("2d");
  const sorteio = sorteioFixo(total * 97 + 16);
  const buque = { espalhar: 0, dedo: null };
  let largura = 0;
  let altura = 0;
  let inicio = vivo ? Infinity : -Infinity;

  // De fora para dentro, para o centro ficar por cima.
  const flores = Array.from({ length: total }, (_, n) => {
    const i = total - 1 - n;
    const distancia = Math.sqrt((i + 0.5) / total);
    const angulo = i * 2.39996;
    const x = Math.cos(angulo) * distancia;
    const y = Math.sin(angulo) * distancia;
    // A cor passa do azul ao rosa aos poucos, e uma flor ou outra nasce branca.
    const tom = sorteio() < 0.07 ? 4 : Math.round(limitar(0, 3, (x * 0.75 + y * 0.6 + 0.85) * 1.55 + (sorteio() - 0.5) * 1.3));
    // A cabeça é uma bola: recebe luz de cima e da esquerda, e escurece do outro lado.
    const luz = -x * 0.38 - y * 0.62 + Math.sqrt(1 - Math.min(1, distancia ** 2)) * 0.72;
    return {
      x: x + (sorteio() - 0.5) * 0.06,
      y: y * 0.94 + (sorteio() - 0.5) * 0.06,
      tamanho: (1.08 - distancia * 0.2) * (0.9 + sorteio() * 0.2),
      molde: MOLDES_BUQUE[tom][Math.round(limitar(0, 3, (0.72 - luz) * 3.1))],
      achatar: 1 - distancia ** 3 * 0.42,
      angulo,
      giro: sorteio() * Math.PI,
      fase: sorteio() * 6.28,
      espera: distancia * 0.9 + sorteio() * 0.35,
      voo: { x: Math.cos(angulo) * (0.5 + sorteio()) - 0.25, y: -0.15 - sorteio() * 1.1, giro: (sorteio() - 0.5) * 9, forca: 0.5 + sorteio() * 0.9 },
      dx: 0, dy: 0, vx: 0, vy: 0,
    };
  });

  function desenhar(tempo, dt) {
    const escala = Math.min(devicePixelRatio || 1, 2);
    const { x: cx, y: topo, raio, folhas = [] } = lugar(largura, altura);
    const cy = topo + buque.espalhar * altura * 0.55; // desce junto com a rolagem, para dar tempo de ver as flores voando
    const raioFlor = (raio / Math.sqrt(total)) * 1.75;
    const passo = Math.min(dt / 1000, 0.05);
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, largura, altura);

    const aberta = limitar(0, 1, (tempo - inicio) / 1.1);
    const inteira = aberta * (1 - limitar(0, 1, buque.espalhar * 3));
    folhas.forEach((graus, i) => {
      const comprida = raio * (1.28 - (i % 2) * 0.14) * (1 - (1 - aberta) ** 3);
      if (comprida < 2) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((graus + 90) * (Math.PI / 180) + (vivo ? Math.sin(tempo * 0.9 + i * 1.7) * 0.035 : 0));
      ctx.translate(0, -raio * 0.42);
      ctx.drawImage(MOLDE_FOLHA, -comprida * 0.36, -comprida, comprida * 0.72, comprida);
      ctx.restore();
    });
    if (inteira > 0.5) { // o fundo escuro entre uma flor e outra
      ctx.globalAlpha = (inteira - 0.5) * 2;
      ctx.fillStyle = cor("--flor-fundo");
      ctx.beginPath();
      ctx.ellipse(cx, cy, raio * 0.93, raio * 0.88, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    for (const f of flores) {
      const abrir = limitar(0, 1, (tempo - inicio - f.espera) / 0.75);
      if (abrir <= 0) continue;
      const cresceu = abrir === 1 ? 1 : 1 + 2.7 * (abrir - 1) ** 3 + 1.7 * (abrir - 1) ** 2;
      const solta = limitar(0, 1, buque.espalhar * (1.1 + f.voo.forca) - 0.08) ** 1.4;
      const vento = vivo ? Math.sin(tempo * 1.4 + f.fase + f.x * 2) : 0;
      let x = cx + f.x * raio + vento * raio * 0.012 + f.voo.x * solta * largura * 0.8;
      let y = cy + f.y * raio + vento * raio * 0.008 + f.voo.y * solta * altura * 0.5 + solta * solta * altura * 0.25;

      if (vivo) {
        if (buque.dedo) {
          const longeX = x - buque.dedo.x;
          const longeY = y - buque.dedo.y;
          const longe = Math.hypot(longeX, longeY) || 1;
          const alcance = raio * 0.55;
          if (longe < alcance) {
            const empurrao = (1 - longe / alcance) * 2600 * passo;
            f.vx += (longeX / longe) * empurrao;
            f.vy += (longeY / longe) * empurrao;
          }
        }
        f.vx += (-f.dx * 70 - f.vx * 7) * passo;
        f.vy += (-f.dy * 70 - f.vy * 7) * passo;
        f.dx += f.vx * passo;
        f.dy += f.vy * passo;
        x += f.dx;
        y += f.dy;
      }

      const lado = raioFlor * f.tamanho * cresceu * 2.4;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(f.angulo);
      ctx.scale(f.achatar + (1 - f.achatar) * solta, 1);
      ctx.rotate(f.giro - f.angulo + vento * 0.09 + f.dx * 0.02 + f.voo.giro * solta + (1 - abrir) * 2);
      ctx.drawImage(f.molde, -lado / 2, -lado / 2, lado, lado);
      ctx.restore();
    }
  }

  new ResizeObserver(() => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    largura = canvas.clientWidth;
    altura = canvas.clientHeight;
    if (!largura || !altura) return;
    canvas.width = largura * escala;
    canvas.height = altura * escala;
    desenhar(gsap.ticker.time, 0);
  }).observe(canvas);

  if (vivo) enquantoVisivel(canvas, desenhar, 30);
  buque.florescer = (espera = 0) => { if (vivo) inicio = gsap.ticker.time + espera; };
  return buque;
}

const noCentro = (w, h) => ({ x: w / 2, y: h / 2, raio: Math.min(w, h) * 0.42 });
const buqueIngresso = criarBuque($("flor-ingresso"), { total: 92, lugar: noCentro, vivo: !calmo });
criarBuque($("flor-review"), { total: 54, lugar: noCentro });
const buqueCartaz = criarBuque($("flor-cartaz"), {
  total: 250,
  vivo: !calmo,
  lugar: (w, h) => (w >= 832
    ? { x: w * 0.72, y: h * 0.47, raio: Math.min(w * 0.27, h * 0.42), folhas: [112, 152, 188, 64, 18] }
    : { x: w * 0.74, y: h * 0.15, raio: Math.min(w * 0.52, h * 0.22), folhas: [218, 190, 164] }),
});

/* ---------- Chuva de pétalas ---------- */

const chuva = (() => {
  const canvas = $("petalas");
  const ctx = canvas.getContext("2d");
  let particulas = [];
  let ligada = false;

  const moldesDe = (cores) => cores.flatMap((c) => [4, 1].map((petalas) => fazerMolde(c, { petalas })));
  const moldes = { flor: moldesDe(CORES_FLOR), ouro: moldesDe(CORES_OURO) };

  function ajustar() {
    const escala = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * escala;
    canvas.height = innerHeight * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
  }

  function passo(_, delta) {
    const dt = Math.min(delta / 1000, 0.1);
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
    if (!particulas.length) {
      ligada = false;
      gsap.ticker.remove(passo);
    }
  }

  function soltar(novas) {
    if (calmo) return;
    particulas.push(...novas);
    if (ligada) return;
    ligada = true;
    ajustar();
    gsap.ticker.add(passo);
  }

  const nova = (tipo) => ({
    molde: sortear(moldes[tipo]), tamanho: entre(20, 48), giro: entre(0, 6), rotacao: entre(-1.6, 1.6),
    tempo: 0, fase: entre(0, 6), balanco: entre(1, 2.4), virada: entre(0.8, 2.2), queda: entre(120, 230), espera: 0,
  });

  addEventListener("resize", () => ligada && ajustar());

  return {
    explosao(x, y, quantidade, alcance = 1050) {
      soltar(Array.from({ length: quantidade }, () => {
        const angulo = entre(-Math.PI * 0.95, -Math.PI * 0.05);
        const forca = entre(alcance * 0.2, alcance);
        return { ...nova("flor"), x: x + entre(-alcance, alcance) * 0.08, y, vx: Math.cos(angulo) * forca, vy: Math.sin(angulo) * forca };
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
const ingresso = $("ingresso");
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

const vigiaIngresso = new ResizeObserver(recortarIngresso);
vigiaIngresso.observe(corpo);
vigiaIngresso.observe(canhoto);

// O ingresso cai de cima, balança, flutua e acompanha o mouse.
if (!calmo) {
  gsap.from(ingresso, { y: () => -innerHeight, rotation: 22, duration: 1.5, ease: "elastic.out(1, 0.62)", delay: 0.15 });
  gsap.from("#porta-acoes", { y: 90, autoAlpha: 0, duration: 0.8, ease: "back.out(1.8)", delay: 1 });
  gsap.to("#porta-conteudo", { y: -10, rotation: 1.2, duration: 2.6, ease: "sine.inOut", repeat: -1, yoyo: true });
  buqueIngresso.florescer(0.7);
  const virarX = gsap.quickTo(ingresso, "rotationX", { duration: 0.6, ease: "power3" });
  const virarY = gsap.quickTo(ingresso, "rotationY", { duration: 0.6, ease: "power3" });
  porta.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || arrasto) return;
    virarY((e.clientX / innerWidth - 0.5) * 26);
    virarX((0.5 - e.clientY / innerHeight) * 18);
  });
}

let rasgado = false;
let arrasto = null;
let ladoRasgo = 1;
let ignorarClique = false;

canhoto.addEventListener("pointerdown", (e) => {
  if (rasgado || (e.pointerType === "mouse" && e.button !== 0)) return;
  arrasto = { x: e.clientX, y: e.clientY, forca: 0 };
  ignorarClique = false;
  canhoto.setPointerCapture(e.pointerId);
  canhoto.classList.add("puxando");
  gsap.killTweensOf(canhoto);
});

canhoto.addEventListener("pointermove", (e) => {
  if (!arrasto || rasgado) return;
  const dx = e.clientX - arrasto.x;
  const dy = Math.max(0, e.clientY - arrasto.y);
  if (Math.hypot(dx, dy) > 8) ignorarClique = true;
  arrasto.forca = limitar(0, 1.4, Math.hypot(dx, dy) / 130);
  // Primeiro ele abre pelo lado puxado, ainda preso no outro canto; depois solta.
  ladoRasgo = dx < 0 ? -1 : 1;
  const solto = Math.max(0, arrasto.forca - 0.45) * 0.7;
  gsap.set(canhoto, {
    transformOrigin: ladoRasgo > 0 ? "0% 0%" : "100% 0%",
    x: dx * solto, y: dy * solto, rotation: ladoRasgo * arrasto.forca * 11,
  });
});

function devolverCanhoto() {
  arrasto = null;
  canhoto.classList.remove("puxando");
  gsap.to(canhoto, { x: 0, y: 0, rotation: 0, duration: calmo ? 0.01 : 0.9, ease: "elastic.out(1, 0.4)" });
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

function liberarSessao() {
  raiz.classList.remove("na-porta");
  $("sessao").inert = false;
  $("rodape").inert = false;
  scrollTo(0, 0);
}

function terminarAbertura() {
  porta.remove();
  ScrollTrigger.refresh();
  $("titulo").focus({ preventScroll: true });
  mostrarMini();
}

function rasgar() {
  if (rasgado) return;
  rasgado = true;
  tocarFaixa(0); // precisa acontecer dentro do gesto dela

  if (calmo) {
    liberarSessao();
    terminarAbertura();
    return;
  }

  const caixa = canhoto.getBoundingClientRect();
  chuva.explosao(caixa.left + caixa.width / 2, caixa.top, 90);

  const sessao = $("sessao");
  const numero = $("contagem-numero");
  const meio = innerHeight / 2;
  const alcance = Math.hypot(innerWidth / 2, meio) + 20;
  const idade = { n: 0 };
  let mostrado = 0;

  const abertura = gsap.timeline();
  abertura
    .to(canhoto, { x: ladoRasgo * 110, y: innerHeight, rotation: ladoRasgo * 55, duration: 0.9, ease: "power2.in" }, 0)
    .to("#porta-acoes", { autoAlpha: 0, y: 40, duration: 0.25 }, 0)
    .to(corpo, { y: -innerHeight, rotation: -14, duration: 0.8, ease: "back.in(1.4)" }, 0.2)
    // A tela escura do rolo de filme fecha sobre o laranja
    .fromTo("#contagem", { autoAlpha: 1, clipPath: `circle(0px at 50% ${meio}px)` },
      { clipPath: `circle(${alcance}px at 50% ${meio}px)`, duration: 0.6, ease: "power2.inOut" }, 0.75)
    .add(montarCenas, 1.4)
    // De 0 a 17, de 2009 a 2026
    .to(idade, {
      n: 17,
      duration: 3,
      ease: "power1.inOut",
      onUpdate() {
        const n = Math.round(idade.n);
        if (n === mostrado) return;
        mostrado = n;
        numero.textContent = n;
        $("contagem-ano").textContent = 2009 + n;
        gsap.fromTo(numero, { scale: 1.22 }, { scale: 1, duration: 0.2, overwrite: true });
      },
    }, 1.45)
    .to(".contagem-alvo", { "--varre": "1080deg", duration: 3, ease: "power1.inOut", modifiers: { "--varre": (v) => `${parseFloat(v) % 360}deg` } }, 1.45)
    .to(numero, { scale: 1.35, color: cor("--amarelo"), duration: 0.35, ease: "back.out(3)" }, 4.5)
    .add(() => {
      liberarSessao();
      ScrollTrigger.refresh();
      gsap.set(sessao, { position: "relative", zIndex: Number(cor("--z-sessao")) });
      entrarNoCartaz();
      chuva.queda(50, 3);
    }, 4.9)
    .fromTo(sessao, { clipPath: `circle(0px at 50% ${meio}px)` },
      { clipPath: `circle(${alcance}px at 50% ${meio}px)`, duration: 1, ease: "power2.inOut" }, 4.9)
    .add(() => {
      gsap.set(sessao, { clearProps: "clipPath,position,zIndex" });
      terminarAbertura();
    });

  // Antes da hora, a sessão fica escondida atrás da porta. Um toque acelera a contagem.
  porta.addEventListener("pointerdown", () => abertura.time() > 1 && abertura.timeScale(4));
}

/* ---------- Textos: fitas, carta e assinatura ---------- */

const FLORZINHA = `<svg viewBox="-16 -16 32 32">${[0, 90, 180, 270].map((graus) => `<path transform="rotate(${graus})" d="M0-1.500C-7-2-13-7-8-12.500Q-4-15.500 0-15.800 4-15.500 8-12.500C13-7 7-2 0-1.500Z"/>`).join("")}</svg>`;
function montarFita(rolo, frases) {
  for (let n = 0; n < 4; n++) {
    for (const frase of frases) {
      const item = document.createElement("span");
      item.textContent = frase;
      item.insertAdjacentHTML("beforeend", FLORZINHA);
      rolo.append(item);
    }
  }
}
montarFita(document.querySelector(".fita-a .fita-rolo"), FITA_AMARELA);
montarFita(document.querySelector(".fita-b .fita-rolo"), FITA_LARANJA);

for (const paragrafo of CARTA.trim().split(/\n\s*\n/)) {
  const p = document.createElement("p");
  const [antes, ...depois] = paragrafo.trim().split(GRITO);
  p.append(antes);
  if (depois.length) {
    const grito = document.createElement("strong");
    grito.className = "grito";
    grito.textContent = GRITO;
    p.append(grito, depois.join(GRITO));
  }
  $("carta").append(p);
}
$("assinatura").textContent = ASSINATURA;

/* ---------- Varal de fotos ---------- */

const varal = $("varal");
let varalArrastou = false;
let pegada = null;

const polaroids = FOTOS.map((foto, i) => {
  const item = document.createElement("li");
  item.innerHTML = `
    <svg class="corda" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6Q50 40 100 6"/></svg>
    <button type="button" class="polaroid">
      <span class="pregador" aria-hidden="true"></span>
      <img loading="lazy" decoding="async" draggable="false">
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
  botao.addEventListener("click", () => !varalArrastou && abrirFoto(i));
  varal.append(item);
  return { botao, img, repouso: foto.giro, angulo: foto.giro, giro: 0, fase: i * 1.7 };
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

// Cada polaroid é um pêndulo: a rolagem empurra, a gravidade traz de volta.
function ligarPendulos() {
  let anterior = varal.scrollLeft;
  enquantoVisivel(varal, (tempo, delta) => {
    const dt = Math.min(delta / 1000, 0.04);
    const empurrao = ((varal.scrollLeft - anterior) / Math.max(dt, 0.001)) * 0.55 + velocidade * 0.09;
    anterior = varal.scrollLeft;
    for (const p of polaroids) {
      const vento = Math.sin(tempo * 1.1 + p.fase) * 1.1;
      p.giro += (limitar(-900, 900, empurrao) - (p.angulo - p.repouso - vento) * 38 - p.giro * 2.4) * dt;
      p.angulo = limitar(-26, 26, p.angulo + p.giro * dt);
      p.botao.style.transform = `rotate(${p.angulo.toFixed(2)}deg)`;
    }
  });
  polaroids.forEach((p) => p.botao.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") p.giro += e.movementX >= 0 ? 46 : -46;
  }));
}

const ampliada = $("ampliada");
const ampliadaImg = $("ampliada-img");
let fotoAberta = 0;
function mostrarFoto(i, sentido = 0) {
  fotoAberta = (i + FOTOS.length) % FOTOS.length;
  const foto = FOTOS[fotoAberta];
  ampliadaImg.width = foto.largura;
  ampliadaImg.height = foto.altura;
  ampliadaImg.src = `assets/fotos/${foto.arquivo}`;
  ampliadaImg.alt = foto.alt;
  if (sentido && !calmo) {
    gsap.fromTo(ampliadaImg, { x: sentido * innerWidth * 0.7, y: 0, scale: 1, rotation: sentido * 14 }, { x: 0, rotation: 0, duration: 0.6, ease: "back.out(1.3)", overwrite: true });
  }
}
function abrirFoto(i) {
  const origem = polaroids[i].img.getBoundingClientRect();
  mostrarFoto(i);
  ampliada.showModal();
  if (calmo) return;
  // A foto voa do varal até o lugar
  gsap.set(ampliadaImg, { clearProps: "transform" });
  const destino = ampliadaImg.getBoundingClientRect();
  gsap.from(ampliadaImg, {
    x: origem.left + origem.width / 2 - (destino.left + destino.width / 2),
    y: origem.top + origem.height / 2 - (destino.top + destino.height / 2),
    scale: origem.height / destino.height,
    rotation: polaroids[i].angulo,
    duration: 0.7,
    ease: "back.out(1.2)",
  });
  gsap.from(".ampliada-botoes", { y: 40, opacity: 0, duration: 0.5, delay: 0.25, ease: "back.out(1.8)" });
}
$("foto-anterior").addEventListener("click", () => mostrarFoto(fotoAberta - 1, -1));
$("foto-proxima").addEventListener("click", () => mostrarFoto(fotoAberta + 1, 1));
$("foto-fechar").addEventListener("click", () => ampliada.close());
ampliada.addEventListener("click", (e) => e.target === ampliada && ampliada.close());
ampliada.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mostrarFoto(fotoAberta - 1, -1);
  if (e.key === "ArrowRight") mostrarFoto(fotoAberta + 1, 1);
});

/* ---------- Trilha sonora ---------- */

const audio = $("audio");
const video = $("video");
const progresso = $("progresso");
const mini = $("mini");
const miniCartao = $("mini-cartao");
const miniSeguir = $("mini-seguir");
const barraMini = miniCartao.querySelector(".mini-progresso i");
const folha = $("folha");
let faixa = 0;
let arrastandoTempo = false;
let seguirVisivel = false;

const relogio = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const enderecoCapa = (musica) => `assets/capas/${musica.capa}`;
const escrever = (seletor, texto) => todos(seletor).forEach((el) => { el.textContent = texto; });
const proximaMusica = () => MUSICAS[(faixa + 1) % MUSICAS.length];

const botoesFaixa = MUSICAS.map((musica, i) => {
  const item = document.createElement("li");
  item.innerHTML = `<button type="button"><img alt="" loading="lazy" width="52" height="52"><span class="faixa-titulo"></span><span class="faixa-artista"></span><span class="faixa-fim"><span class="faixa-tempo"></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></span></button>`;
  item.querySelector("img").src = enderecoCapa(musica);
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
  const seguinte = proximaMusica();
  const endereco = `assets/musicas/${musica.arquivo}`;
  if (audio.getAttribute("src") !== endereco) audio.src = endereco;
  else audio.currentTime = 0;

  raiz.style.setProperty("--capa", musica.cor);
  miniCartao.style.setProperty("--cor-cartao", musica.cor);
  escrever("[data-titulo]", musica.titulo);
  escrever("[data-artista]", musica.artista);
  todos("[data-capa]").forEach((img) => { img.src = enderecoCapa(musica); });

  miniSeguir.style.setProperty("--cor-seguinte", seguinte.cor);
  miniSeguir.querySelector("img").src = enderecoCapa(seguinte);
  miniSeguir.querySelector("b").textContent = seguinte.titulo;
  $("seguir-capa").src = enderecoCapa(seguinte);
  $("seguir-titulo").textContent = seguinte.titulo;

  raiz.dispatchEvent(new Event("troca-de-faixa")); // o ambientes.js troca o cenário
  mostrarTempo(0);
  botoesFaixa.forEach((b, n) => (n === faixa ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: musica.titulo, artist: musica.artista, album: "Sessão especial: Millena, 17",
      artwork: [{ src: new URL(enderecoCapa(musica), location.href).href, sizes: "480x480", type: "image/jpeg" }],
    });
  }
}

// A troca no estilo Spotify: a caixinha nova sobe e empurra a antiga.
function tocarFaixa(i) {
  const trocar = !mini.hidden && !calmo;
  const sentido = i < faixa ? -1 : 1;
  let antiga = null;
  if (trocar) {
    mini.querySelector(".saindo")?.remove();
    antiga = miniCartao.cloneNode(true);
    antiga.classList.add("saindo");
    antiga.inert = true;
    antiga.removeAttribute("id");
    todos("[id]", antiga).forEach((el) => el.removeAttribute("id"));
    todos("[data-titulo], [data-artista], [data-capa], [data-volume]", antiga).forEach((el) => {
      ["data-titulo", "data-artista", "data-capa", "data-volume"].forEach((nome) => el.removeAttribute(nome));
    });
    miniCartao.before(antiga);
  }
  esconderSeguir();
  carregarFaixa(i);
  tocar();
  if (!trocar) return;

  gsap.to(antiga, { y: -46, scale: 0.9, autoAlpha: 0, duration: 0.6, ease: "power2.in", onComplete: () => antiga.remove() });
  gsap.fromTo(miniCartao, { y: 150, scale: 0.94, rotation: sentido * 2.5 }, { y: 0, scale: 1, rotation: 0, duration: 0.85, ease: "back.out(1.7)", overwrite: true });
  gsap.fromTo(".vitrola-capa", { xPercent: sentido * 45, rotation: sentido * 16, opacity: 0 }, { xPercent: 0, rotation: 0, opacity: 1, duration: 0.8, ease: "back.out(1.4)", overwrite: true });
  if (folha.open) {
    gsap.fromTo(".folha-capa", { x: sentido * innerWidth * 0.8, rotation: sentido * 12 }, { x: 0, rotation: 0, duration: 0.65, ease: "back.out(1.2)", overwrite: true });
    gsap.fromTo(".folha-nome > *", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out", overwrite: true });
  }
}

function mostrarMini() {
  mini.hidden = false;
  if (!calmo) gsap.from(miniCartao, { y: 160, duration: 0.9, ease: "back.out(1.6)" });
}

// Nos últimos segundos, a próxima música espia por cima da caixinha.
function mostrarSeguir() {
  if (seguirVisivel || mini.hidden) return;
  seguirVisivel = true;
  gsap.fromTo(miniSeguir, { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, duration: calmo ? 0.01 : 0.7, ease: "back.out(1.8)", overwrite: true });
}
function esconderSeguir() {
  if (!seguirVisivel) return;
  seguirVisivel = false;
  gsap.to(miniSeguir, { yPercent: 100, duration: calmo ? 0.01 : 0.3, ease: "power2.in", overwrite: true, onComplete: () => gsap.set(miniSeguir, { autoAlpha: 0 }) });
}

const duracao = () => (Number.isFinite(audio.duration) ? audio.duration : MUSICAS[faixa].segundos);
function mostrarTempo(atual) {
  const total = duracao();
  const parte = limitar(0, 100, (atual / total) * 100);
  progresso.value = parte;
  progresso.style.setProperty("--parte", `${parte}%`);
  progresso.setAttribute("aria-valuetext", `${relogio(atual)} de ${relogio(total)}`);
  barraMini.style.transform = `scaleX(${parte / 100})`;
  $("tempo-atual").textContent = relogio(atual);
  $("tempo-total").textContent = relogio(Math.round(total));
}

/* O volume. No iPhone, o site não consegue mudar audio.volume;
   lá o som passa por um controle de ganho (Web Audio). */
const ehIPhone = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const entrada = { valor: calmo ? 1 : 0 }; // sobe de 0 a 1 para a música entrar aos poucos
let volume = VOLUME_INICIAL / 100;
let mudo = false;
let contexto = null;
let ganho = null;

function aplicarVolume() {
  const nivel = mudo ? 0 : volume ** 1.6 * entrada.valor;
  if (ganho) ganho.gain.value = nivel;
  else audio.volume = nivel;
}
function mostrarVolume() {
  const valor = mudo ? 0 : Math.round(volume * 100);
  raiz.classList.toggle("sem-som", valor === 0);
  todos("[data-volume]").forEach((barra) => {
    barra.value = valor;
    barra.style.setProperty("--parte", `${valor}%`);
  });
  todos("[data-acao='mudo']").forEach((b) => b.setAttribute("aria-label", valor === 0 ? "Ligar o som" : "Tirar o som"));
}
function mudarVolume(novo) {
  volume = limitar(0, 1, novo);
  mudo = false;
  entrada.valor = 1;
  gsap.killTweensOf(entrada);
  aplicarVolume();
  mostrarVolume();
}
async function prepararGanho() {
  if (!ehIPhone || location.protocol === "file:") return;
  try {
    contexto ??= new AudioContext();
    if (contexto.state !== "running") await contexto.resume();
    if (contexto.state !== "running" || ganho) return;
    // Só desvia o som quando o controle já está funcionando, para nunca ficar mudo.
    ganho = contexto.createGain();
    contexto.createMediaElementSource(audio).connect(ganho).connect(contexto.destination);
    aplicarVolume();
  } catch (erro) {
    console.error("Controle de volume indisponível neste aparelho", erro);
  }
}
if (ehIPhone) addEventListener("click", () => !audio.paused && prepararGanho());

function tocar() {
  prepararGanho();
  audio.play().then(() => {
    if (entrada.valor < 1) gsap.to(entrada, { valor: 1, duration: 3, ease: "power1.in", overwrite: true, onUpdate: aplicarVolume });
  }).catch((erro) => {
    // Trocar de faixa no meio do carregamento interrompe a anterior: é esperado.
    if (erro.name === "AbortError") return;
    // Se o navegador recusar o gesto de arrastar, a música começa no próximo toque.
    if (erro.name === "NotAllowedError") {
      addEventListener("click", (e) => {
        if (audio.paused && !e.target.closest(".mini, .folha, .trilha, video")) tocar();
      }, { once: true });
      return;
    }
    escrever("[data-artista]", "Não carregou. Tente a próxima.");
    console.error("Falha ao tocar", MUSICAS[faixa].arquivo, erro);
  });
}
const alternarMusica = () => (audio.paused ? tocar() : audio.pause());

function refletirEstado() {
  const tocando = !audio.paused;
  raiz.classList.toggle("tocando", tocando);
  todos("[data-acao='tocar']").forEach((b) => b.setAttribute("aria-label", tocando ? "Pausar" : "Tocar"));
}

audio.addEventListener("play", () => {
  todos("video").forEach((v) => v.pause());
  refletirEstado();
});
audio.addEventListener("pause", refletirEstado);
audio.addEventListener("ended", () => tocarFaixa(faixa + 1));
audio.addEventListener("loadedmetadata", () => mostrarTempo(audio.currentTime));
audio.addEventListener("timeupdate", () => {
  if (!arrastandoTempo) mostrarTempo(audio.currentTime);
  const resta = duracao() - audio.currentTime;
  if (resta < 10 && resta > 0.3 && !audio.paused) mostrarSeguir();
  else if (resta >= 10) esconderSeguir();
});

// Enquanto um vídeo toca, a música para e a caixinha sai da frente.
function ligarVideo(v) {
  v.addEventListener("play", () => {
    audio.pause();
    todos("video").forEach((outro) => outro !== v && outro.pause());
    gsap.to(mini, { yPercent: 160, duration: calmo ? 0.01 : 0.5, ease: "power2.in", overwrite: true });
  });
  ["pause", "ended"].forEach((evento) => v.addEventListener(evento, () => {
    gsap.to(mini, { yPercent: 0, duration: calmo ? 0.01 : 0.7, ease: "back.out(1.6)", overwrite: true });
  }));
}
ligarVideo(video);

progresso.addEventListener("input", () => {
  arrastandoTempo = true;
  mostrarTempo((progresso.value / 100) * duracao());
});
progresso.addEventListener("change", () => {
  audio.currentTime = (progresso.value / 100) * duracao();
  arrastandoTempo = false;
});

const ACOES = {
  tocar: alternarMusica,
  anterior: () => tocarFaixa(faixa - 1),
  proxima: () => tocarFaixa(faixa + 1),
  mudo() {
    if (volume === 0) {
      mudarVolume(VOLUME_INICIAL / 100);
      return;
    }
    mudo = !mudo;
    aplicarVolume();
    mostrarVolume();
  },
};
todos("[data-acao]").forEach((b) => b.addEventListener("click", () => ACOES[b.dataset.acao]()));
todos("[data-volume]").forEach((barra) => barra.addEventListener("input", () => mudarVolume(barra.value / 100)));
if ("mediaSession" in navigator) {
  navigator.mediaSession.setActionHandler("previoustrack", ACOES.anterior);
  navigator.mediaSession.setActionHandler("nexttrack", ACOES.proxima);
}

// O volume da caixinha abre num toque e se recolhe sozinho.
const caixaVolume = $("mini-volume");
let recolher = 0;
function abrirVolume(aberto) {
  clearTimeout(recolher);
  caixaVolume.classList.toggle("aberto", aberto);
  $("mini-som").setAttribute("aria-expanded", aberto);
  if (aberto) recolher = setTimeout(abrirVolume, 5000, false);
}
$("mini-som").addEventListener("click", () => {
  const abrir = !caixaVolume.classList.contains("aberto");
  abrirVolume(abrir);
  if (abrir && !calmo) gsap.from(caixaVolume, { y: 24, opacity: 0, duration: 0.4, ease: "back.out(2)" });
});
["input", "click", "focusin"].forEach((evento) => caixaVolume.addEventListener(evento, () => {
  if (caixaVolume.classList.contains("aberto")) abrirVolume(true);
}));

/* ---------- Player em tela cheia ---------- */

const folhaDentro = $("folha-dentro");
$("mini-abrir").addEventListener("click", () => {
  folha.showModal();
  if (calmo) return;
  gsap.fromTo(folhaDentro, { yPercent: 100, y: 0 }, { yPercent: 0, duration: 0.6, ease: "power3.out", overwrite: true });
  gsap.fromTo(".folha-capa", { scale: 0.5, x: 0, rotation: -10 }, { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.5)", overwrite: true });
});
function fecharFolha() {
  if (calmo) {
    folha.close();
    return;
  }
  gsap.to(folhaDentro, { yPercent: 100, duration: 0.4, ease: "power2.in", overwrite: true, onComplete: () => {
    folha.close();
    gsap.set(folhaDentro, { y: 0, yPercent: 0 });
  } });
}
$("folha-fechar").addEventListener("click", fecharFolha);
folha.addEventListener("cancel", (e) => {
  e.preventDefault();
  fecharFolha();
});

// Arrastar a capa para baixo fecha; para os lados, troca de música.
let gesto = null;
$("folha-topo").addEventListener("pointerdown", (e) => {
  if (!e.target.closest("button")) gesto = { x: e.clientX, y: e.clientY };
});
folha.addEventListener("pointermove", (e) => {
  if (gesto && !calmo) gsap.set(folhaDentro, { y: Math.max(0, e.clientY - gesto.y) });
});
["pointerup", "pointercancel"].forEach((evento) => folha.addEventListener(evento, (e) => {
  if (!gesto) return;
  const dx = e.clientX - gesto.x;
  const dy = e.clientY - gesto.y;
  gesto = null;
  if (dy > 110 && dy > Math.abs(dx)) {
    fecharFolha();
    return;
  }
  gsap.to(folhaDentro, { y: 0, duration: 0.35, ease: "power3.out" });
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy)) tocarFaixa(faixa + (dx < 0 ? 1 : -1));
}));

/* ---------- Velas ---------- */

const bolo = $("bolo");
const CORES_VELA = ["--arrakis", "--flor-1", "--rosa-fundo", "--folha"].map(cor);
const velas = Array.from({ length: 17 }, (_, i) => {
  const vela = document.createElement("div");
  vela.className = "vela";
  vela.style.setProperty("--h", 52 + ((i * 37) % 30));
  vela.style.setProperty("--cor", CORES_VELA[i % CORES_VELA.length]);
  vela.style.setProperty("--ritmo", `${0.45 + ((i * 7) % 5) * 0.08}s`);
  vela.innerHTML = `<span class="chama"></span><span class="fumaca"></span>`;
  $("velas").append(vela);
  return vela;
});
const acesas = () => velas.filter((v) => !v.classList.contains("apagada"));

const AVISO_VELAS = "Pedido enviado. Agora passe o dedo nas 17 velas para apagar.";
const formPedido = $("desejo");
const campoPedido = $("desejo-texto");
const papelPedido = $("desejo-papel");
let pedidoEnviado = false;
const buquesFesta = ["flor-festa-e", "flor-festa-d"].map((id, i) => criarBuque($(id), {
  total: 130, vivo: !calmo,
  lugar: (w, h) => ({ x: w * (i ? 0.56 : 0.44), y: h * 0.56, raio: w * 0.35, folhas: i ? [200, 250, 300] : [240, 290, 340] }),
}));

// No lugar onde estava o pedido nasce uma hortênsia inteira.
const buquePedido = criarBuque($("flor-pedido"), {
  total: 150, vivo: !calmo,
  lugar: (w, h) => ({ x: w / 2, y: h * 0.5, raio: h * 0.36, folhas: [35, 145, 200, 340] }),
});

// O papel com o pedido fica na mesa até a última vela apagar.
function enviarPedido(texto) {
  pedidoEnviado = true;
  formPedido.hidden = true;
  papelPedido.hidden = false;
  papelPedido.textContent = texto || "Esse só você sabe.";
  $("soprar").hidden = false;
  $("pedido-texto").textContent = AVISO_VELAS;
  $("soprar").focus({ preventScroll: true });
  if (calmo) return;
  gsap.fromTo(papelPedido, { y: 0, scale: 1.25, rotation: 7 }, { y: 0, scale: 1, rotation: -2, duration: 0.9, ease: "elastic.out(1, 0.5)", overwrite: true });
  gsap.fromTo(".chama", { scale: 1 }, { scale: 1.6, duration: 0.25, yoyo: true, repeat: 1, stagger: 0.025, clearProps: "transform" });
}
formPedido.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = campoPedido.value.trim();
  if (texto) enviarPedido(texto);
  else lembrarPedido();
});
campoPedido.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.shiftKey) return;
  e.preventDefault();
  formPedido.requestSubmit();
});
$("desejo-silencio").addEventListener("click", () => enviarPedido(""));

// Tentou apagar antes de pedir: o campo chama a atenção.
function lembrarPedido() {
  $("pedido-texto").textContent = "Primeiro o pedido, depois as velas.";
  if (!calmo) gsap.fromTo(formPedido, { x: 0 }, { keyframes: { x: [0, -12, 12, -8, 6, 0] }, duration: 0.5, overwrite: true });
}

function apagarVela(vela) {
  if (vela.classList.contains("apagada")) return;
  vela.classList.add("apagada");
  if (!calmo) {
    gsap.fromTo(vela.querySelector(".fumaca"), { y: 0, x: 0, scale: 0.6, opacity: 0.75 },
      { y: -80, x: entre(-18, 18), scale: 2.6, opacity: 0, duration: 1.3, ease: "power1.out" });
  }
  const restam = acesas().length;
  bolo.style.setProperty("--luz", restam / velas.length);
  if (restam === 0) pedidoFeito();
}

function pedidoFeito() {
  $("pedido-texto").textContent = "Pronto, pedido guardado. Feliz aniversário, Mih.";
  $("soprar").textContent = "Acender de novo";
  gsap.delayedCall(calmo ? 0 : 0.7, () => {
    raiz.classList.add("festa");
    if (calmo) return;
    buquesFesta.forEach((b, i) => b.florescer(0.2 + i * 0.35));
    buquePedido.florescer(0.9);
    gsap.to(papelPedido, { y: -innerHeight, rotation: 24, duration: 1.6, ease: "power2.in", overwrite: true }); // o pedido sobe
    const caixa = bolo.getBoundingClientRect();
    chuva.explosao(caixa.left + caixa.width / 2, caixa.top + 100, 120, 1250);
    chuva.queda(80, 4);
    gsap.fromTo(bolo, { scaleY: 0.82, scaleX: 1.1 }, { scaleY: 1, scaleX: 1, transformOrigin: "50% 100%", duration: 1.1, ease: "elastic.out(1, 0.35)" });
  });
}

function acenderVelas() {
  raiz.classList.remove("festa");
  velas.forEach((v) => v.classList.remove("apagada"));
  bolo.style.setProperty("--luz", 1);
  pedidoEnviado = false;
  campoPedido.value = "";
  formPedido.hidden = false;
  papelPedido.hidden = true;
  $("soprar").hidden = true;
  $("pedido-texto").textContent = "Vale pedir mais um. Escreve e envia.";
  $("soprar").textContent = "Soprar todas";
  if (!calmo) gsap.from(".chama", { scale: 0, duration: 0.5, stagger: 0.04, ease: "back.out(3)", clearProps: "transform" });
}

function passarDedo(e) {
  for (const vela of acesas()) {
    const chama = vela.firstElementChild.getBoundingClientRect();
    const perto = Math.abs(e.clientX - (chama.left + chama.width / 2)) < 15 && e.clientY > chama.top - 30 && e.clientY < chama.bottom + 45;
    if (perto) apagarVela(vela);
  }
}
bolo.addEventListener("pointerdown", (e) => (pedidoEnviado || !acesas().length ? passarDedo(e) : lembrarPedido()));
bolo.addEventListener("pointermove", (e) => pedidoEnviado && passarDedo(e));
$("soprar").addEventListener("click", () => {
  const lista = acesas();
  if (!lista.length) acenderVelas();
  else lista.forEach((vela, i) => gsap.delayedCall(calmo ? 0 : i * 0.06, apagarVela, [vela]));
});

/* ---------- As cenas: um movimento para cada uma ---------- */

let titulo = null;

function montarCenas() {
  // Cartaz: as letras esperam a abertura; ao rolar, a hortênsia se desmancha.
  titulo = {
    nome: SplitText.create(".titulo-nome", { type: "chars" }),
    idade: SplitText.create(".titulo-idade", { type: "chars" }),
  };
  const cartaz = document.querySelector(".cartaz");
  ScrollTrigger.create({ trigger: cartaz, start: "top top", end: "bottom 15%", scrub: true, onUpdate: (s) => { buqueCartaz.espalhar = s.progress; } });
  gsap.timeline({ scrollTrigger: { trigger: cartaz, start: "top top", end: "bottom top", scrub: 0.4 } })
    .to(".titulo-nome", { xPercent: -22, ease: "none" }, 0)
    .to(".titulo-idade", { xPercent: 45, rotation: 14, ease: "none" }, 0);
  const apontar = (e) => {
    const caixa = cartaz.getBoundingClientRect();
    buqueCartaz.dedo = { x: e.clientX - caixa.left, y: e.clientY - caixa.top };
  };
  cartaz.addEventListener("pointermove", apontar);
  cartaz.addEventListener("pointerdown", (e) => {
    apontar(e);
    chuva.explosao(e.clientX, e.clientY, 7, 420);
  });
  ["pointerleave", "pointerup", "pointercancel"].forEach((evento) => cartaz.addEventListener(evento, (e) => {
    if (evento !== "pointerup" || e.pointerType !== "mouse") buqueCartaz.dedo = null;
  }));

  // Fitas: correm sozinhas e aceleram com a rolagem.
  const fitas = todos(".fita-rolo").map((rolo, i) => ({ rolo, sentido: i ? -1 : 1, volta: rolo.scrollWidth / 4, x: 0 }));
  addEventListener("resize", () => fitas.forEach((f) => { f.volta = f.rolo.scrollWidth / 4; }));
  document.fonts.ready.then(() => fitas.forEach((f) => { f.volta = f.rolo.scrollWidth / 4; }));
  const roda = (_, dt) => {
    for (const f of fitas) {
      f.x += f.sentido * (70 + Math.min(Math.abs(velocidade) * 0.45, 1400)) * (Math.min(dt, 50) / 1000);
      f.rolo.style.transform = `translate3d(${gsap.utils.wrap(-f.volta, 0, f.x)}px, 0, 0)`;
    }
  };
  enquantoVisivel(document.querySelector(".fita-a"), roda);

  // Review: estrelas pulam, palavras acendem com a leitura.
  gsap.from("#t-review", { xPercent: -60, rotation: -8, opacity: 0, scrollTrigger: { trigger: "#t-review", start: "top 95%", end: "top 55%", scrub: 0.5 } });
  gsap.from(".review-topo .estrelas i", { scale: 0, rotation: -180, duration: 0.7, stagger: 0.12, ease: "back.out(3)", scrollTrigger: { trigger: ".review-topo", start: "top 75%" } });
  gsap.from(".review-capa", { rotation: 40, scale: 0.4, duration: 1, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: ".review-topo", start: "top 80%" } });
  for (const p of todos("#carta p")) {
    const palavras = SplitText.create(p, { type: "words", aria: "none" }).words;
    gsap.fromTo(palavras, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: p, start: "top 78%", end: "bottom 52%", scrub: 0.3 } });
  }
  const grito = document.querySelector(".grito");
  if (grito) {
    gsap.timeline({ scrollTrigger: { trigger: grito, start: "top 58%", toggleActions: "play none none reverse" } })
      .fromTo(grito, { "--risco": 0 }, { "--risco": 1, duration: 0.4, ease: "power2.out" })
      .fromTo(grito, { rotation: 0, scale: 1 }, { keyframes: { rotation: [0, -5, 5, -4, 4, -2, 0], scale: [1, 1.16, 1.16, 1.14, 1.1, 1.05, 1] }, duration: 0.7 }, 0.2);
  }
  gsap.from("#assinatura", { clipPath: "inset(-20% 100% -20% 0%)", duration: 0.9, ease: "power1.inOut", scrollTrigger: { trigger: "#assinatura", start: "top 80%" }, clearProps: "clipPath" });

  // Fotos: o título cai pendurado e as polaroids são pêndulos.
  const letrasFotos = SplitText.create("#t-fotos", { type: "words, chars" });
  gsap.from(letrasFotos.chars, { rotation: () => entre(-90, 90), y: -90, opacity: 0, transformOrigin: "50% 0%", duration: 1.3, stagger: 0.045, ease: "elastic.out(1, 0.45)", scrollTrigger: { trigger: "#t-fotos", start: "top 82%" } });
  ligarPendulos();
  gsap.from(todos(".varal li"), { y: -260, opacity: 0, duration: 1, stagger: 0.12, ease: "bounce.out", scrollTrigger: { trigger: varal, start: "top 78%" } });
  ScrollTrigger.create({ trigger: varal, start: "top 78%", once: true, onEnter: () => polaroids.forEach((p, i) => { p.giro = i % 2 ? 150 : -150; }) });

  // Trilha: o título pula como equalizador enquanto a música toca.
  const letrasTrilha = SplitText.create("#t-trilha", { type: "words, chars" }).chars;
  const tituloTrilha = $("t-trilha");
  gsap.set(letrasTrilha, { transformOrigin: "50% 85%" });
  enquantoVisivel(tituloTrilha, (tempo) => {
    const forca = audio.paused ? 0 : 1;
    letrasTrilha.forEach((letra, i) => {
      const onda = Math.abs(Math.sin(tempo * 3.6 + i * 0.75)) * Math.abs(Math.sin(tempo * 1.7 + i * 1.9));
      letra.style.transform = `scaleY(${(1 + onda * 0.38 * forca).toFixed(3)})`;
    });
  });
  gsap.from("#faixas li", { x: (i) => (i % 2 ? 130 : -130), opacity: 0, duration: 0.7, stagger: 0.05, ease: "back.out(1.5)", scrollTrigger: { trigger: "#faixas", start: "top 85%" } });

  // Vídeo: a tela cresce até o lugar e o facho do projetor varre a sala.
  gsap.from(".tela video", { scale: 0.45, rotation: -14, y: 80, ease: "none", scrollTrigger: { trigger: "#tela", start: "top 98%", end: "top 25%", scrub: 0.5 } });
  gsap.fromTo(".facho", { rotation: -5 }, { rotation: 5, duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true });

  // Velas: o bolo salta e as chamas acendem uma a uma.
  gsap.timeline({ scrollTrigger: { trigger: bolo, start: "top 85%" } })
    .from(".bolo-prato, .bolo-baixo, .bolo-cima", { y: 220, opacity: 0, duration: 0.8, stagger: 0.12, ease: "back.out(1.6)" })
    .from(".vela", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.45, stagger: 0.03, ease: "back.out(2.5)" }, 0.5)
    .from(".chama", { scale: 0, duration: 0.4, stagger: 0.05, ease: "back.out(3)", clearProps: "transform" }, 0.9);

  // A barra do navegador acompanha a cor da cena.
  const tema = document.querySelector("meta[name='theme-color']");
  todos(".cena").forEach((cena) => ScrollTrigger.create({
    trigger: cena, start: "top 10%", end: "bottom 10%",
    onToggle: (s) => { if (s.isActive) tema.content = getComputedStyle(cena).backgroundColor; },
  }));

  montarFilmes(); // as cenas dos filmes, no filmes.js
}

function entrarNoCartaz() {
  buqueCartaz.florescer(0.25);
  gsap.from(titulo.nome.chars, { yPercent: 130, rotation: () => entre(-50, 50), scale: 0.4, opacity: 0, duration: 1.1, stagger: 0.06, delay: 0.35, ease: "elastic.out(1, 0.55)" });
  gsap.from(titulo.idade.chars, { scale: 0, rotation: (i) => (i ? 60 : -60), duration: 1.4, stagger: 0.14, delay: 0.75, ease: "elastic.out(1, 0.42)" });
  gsap.from(".tagline", { y: 40, opacity: 0, duration: 0.7, delay: 1.3, ease: "power3.out" });
  gsap.from(".selo .estrelas i", { scale: 0, rotation: -180, duration: 0.6, stagger: 0.1, delay: 1.6, ease: "back.out(3)" });
  gsap.from(".selo-mao", { clipPath: "inset(-20% 100% -20% 0%)", duration: 0.8, delay: 2.1, ease: "power1.inOut", clearProps: "clipPath" });
}

/* ---------- Lumos / Nox ---------- */

let apagar = 0;
function lumos() {
  clearTimeout(apagar);
  raiz.classList.add("lumos");
  $("feitico").textContent = "Lumos! O site acendeu.";
  chuva.dourar(true);
  chuva.queda(90, 3.5, "ouro");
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
  if (e.key.length !== 1 || !rasgado || e.target.matches("textarea")) return;
  digitado = (digitado + e.key.toLowerCase()).slice(-5);
  if (digitado === "lumos") lumos();
  if (digitado.endsWith("nox")) nox();
});

let toques = [];
$("varinha").addEventListener("click", () => {
  const agora = performance.now();
  toques = [...toques.filter((t) => agora - t < 1500), agora];
  if (!calmo) {
    gsap.fromTo("#varinha svg", { rotation: -28, scale: 1.2 }, { rotation: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.35)", overwrite: true });
    const caixa = $("varinha").getBoundingClientRect();
    chuva.explosao(caixa.left + caixa.width * 0.7, caixa.top + 20, 5, 380);
  }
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
aplicarVolume();
mostrarVolume();
