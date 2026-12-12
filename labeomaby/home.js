//notas caindo 
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

document.body.appendChild(canvas);

// Configuração do canvas
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "9999";

// Ajustando a tela
let largura = window.innerWidth;
let altura = window.innerHeight;

function ajustarTela() {
    const dpr = window.devicePixelRatio || 1;

    largura = window.innerWidth;
    altura = window.innerHeight;

    canvas.width = largura * dpr;
    canvas.height = altura * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

ajustarTela();

window.addEventListener("resize", ajustarTela);

// Quantidade de notas
const quantidade = 35;

// Símbolos musicais
const simbolos = ["♪", "♫", "♬"];

// Criando as notas
const notas = [];

for (let i = 0; i < quantidade; i++) {

    notas.push({
        x: Math.random() * largura,
        y: Math.random() * altura,
        tamanho: Math.random() * 16 + 12,
        velocidade: Math.random() * 15 + 8,
        transparencia: Math.random() * 0.5 + 0.3,
        simbolo: simbolos[
            Math.floor(Math.random() * simbolos.length)
        ]
    });

}

// Desenhando as notas
function desenharNota(nota) {

    ctx.save();

    ctx.globalAlpha = nota.transparencia;
    ctx.fillStyle = "#72B9F0";
    ctx.font = `${nota.tamanho}px serif`;
    ctx.fillText(nota.simbolo, nota.x, nota.y);

    ctx.restore();
}

// Animação
let ultimoTempo = 0;

function animar(tempo) {

    const delta = Math.min((tempo - ultimoTempo) / 1000, 0.05);
    ultimoTempo = tempo;

    ctx.clearRect(0, 0, largura, altura);

    notas.forEach(nota => {

        // Movimentação vertical
        nota.y += nota.velocidade * delta;

        // Desenhando a nota
        desenharNota(nota);

        // Reiniciando quando sair da tela
        if (nota.y > altura + nota.tamanho) {

            nota.y = -nota.tamanho;
            nota.x = Math.random() * largura;

        }

    });

    requestAnimationFrame(animar);
}

// Iniciando a animação
requestAnimationFrame(animar);

const cursor = document.querySelector(".custom-cursor");

document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
});


const $ = s => document.querySelector(s);

// cursor de estrela (só com mouse)
if (matchMedia('(pointer: fine)').matches) {
  document.documentElement.classList.add('com-cursor');
  addEventListener('mousemove', e => {
    $('.cursor').style.left = e.clientX + 'px';
    $('.cursor').style.top = e.clientY + 'px';
  });
}

// busca nos posts
$('#busca').addEventListener('input', e => {
  const termo = e.target.value.toLowerCase();
  document.querySelectorAll('.post').forEach(p =>
    p.hidden = !p.textContent.toLowerCase().includes(termo));
});

// biscoito da sorte
const frases = ['Hoje o código roda de primeira ✨', 'Um bom livro está te esperando 📚',
  'Salve o jogo antes do chefe 🎮', 'Beba água, viajante ☁'];
$('#biscoito').onclick = () =>
  $('#sorte').textContent = frases[Math.floor(Math.random() * frases.length)];

// enquete e recados ficam salvos apenas no navegador de quem visita
const ler = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const salvar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const mostrarVoto = v => { if (v) $('#voto').textContent = 'Seu voto: ' + v + ' ♡'; };
document.querySelectorAll('.enquete button').forEach(b =>
  b.onclick = () => { salvar('voto', b.textContent); mostrarVoto(b.textContent); });
mostrarVoto(ler('voto'));

const recados = ler('recados') || [];
const desenhar = () => $('#recados').replaceChildren(...recados.map(r => {
  const li = document.createElement('li');
  li.textContent = r;
  return li;
}));
$('#form-recado').onsubmit = e => {
  e.preventDefault();
  recados.unshift($('#nome').value + ': ' + $('#recado').value);
  salvar('recados', recados);
  desenhar();
  e.target.reset();
};
desenhar();