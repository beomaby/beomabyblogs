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


// Pesquisa de conteúdo
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const pesquisa = searchInput.value
        .toLowerCase()
        .trim();

    const conteudos = document.querySelectorAll(
        "main h1, main h2, main p"
    );

    let encontrado = false;

    conteudos.forEach(function(conteudo) {
        const texto = conteudo.textContent.toLowerCase();

        if (pesquisa && texto.includes(pesquisa)) {
            conteudo.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            encontrado = true;
        }
    });

    if (!encontrado) {
        alert("Nenhum resultado encontrado!");
    }
});

