const mensagemPadrao = "Olá, gostaria de uma encomenda de crochê";

const pecas = [
  {
    nome: "Cropped Vermelho Estampado",
    categoria: "Blusas e Croppets",
    preco: "R$ 70,00",
    imagens: ["croppet-vermelho.jpeg", "top-vermelho-floral.jpeg"]
  },
  {
    nome: "Conjunto Vinho",
    categoria: "Conjuntos",
    preco: "R$ 160,00",
    imagens: [
      "conjunto-vermelho.jpeg",
      "vestido-vermelho.jpeg",
      "conjunto-vermelho-top.jpeg",
      "conjunto-vermelho-detalhe.jpeg"
    ]
  },
  {
    nome: "Bolero Cinza",
    categoria: "Casacos",
    preco: "R$ 80,00",
    imagens: ["bolero-cinza.jpeg", "croche-gris.jpeg"]
  },
  { nome: "Casaco Vinho", categoria: "Casacos", preco: "R$ 65,00", imagens: ["casaco-vinho.jpeg"] },
  {
    nome: "Casaco Girassol",
    categoria: "Casacos",
    preco: "R$ 135,00",
    imagens: ["casaco-girassol-1.jfif", "casaco-girassol-2.jfif"]
  },
  { nome: "Croppet Flores", categoria: "Blusas e Croppets", preco: "R$ 130,00", imagens: ["croppet-flores.jfif"] },
  { nome: "Calça Squares", categoria: "Calças", preco: "R$ 350,00", imagens: ["calca-squares-marrom.jfif"] },
  { nome: "Saia Renda", categoria: "Saias", preco: "R$ 160,00", imagens: ["saia-renda.jfif"] },
  { nome: "Biquíni Orion", categoria: "Biquínis", preco: "R$ 75,00", imagens: ["biquini-orion.jfif"] },
  { nome: "Bolsa Coração", categoria: "Bolsas", preco: "R$ 160,00", imagens: ["bolsa-coracao-vermelha.jpeg"] },
  { nome: "Chaveiro Cereja", categoria: "Chaveiros", preco: "R$ 25,00", imagens: ["chaveiro-cereja.jpeg"] },
  { nome: "Moranguinho e Amigas", categoria: "Amigurumi", preco: "R$ 120,00" },
  { nome: "Coleção Aruanda", categoria: "Amigurumi", preco: "R$ 120,00" }
];

function linkWhats(numero, texto) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

function filtrar(categoria) {
  const area = document.getElementById("catalogo");
  const lista = categoria === "Tudo"
    ? pecas
    : pecas.filter(item => item.categoria === categoria);

  document.querySelectorAll(".menu button").forEach(botao => {
    const categoriaBotao = {
      "Tudo": "Tudo",
      "Casacos": "Casacos",
      "Conjuntos": "Conjuntos",
      "Blusas": "Blusas e Croppets",
      "Calças": "Calças",
      "Saias": "Saias",
      "Biquínis": "Biquínis",
      "Bolsas": "Bolsas",
      "Chaveiros": "Chaveiros",
      "Amigurumi": "Amigurumi"
    }[botao.textContent];

    botao.classList.toggle("ativo", categoriaBotao === categoria);
  });

  area.innerHTML = lista.map(item => `
    <div class="card">
      ${item.imagens
        ? `<div class="card-galeria" data-indice="0">
            ${item.imagens.map((imagem, indice) =>
              `<img class="card-imagem ${indice === 0 ? "ativo" : ""}" src="${imagem}" alt="${item.nome} - imagem ${indice + 1}">`
            ).join("")}
            ${item.imagens.length > 1 ? `
              <button class="card-seta anterior" type="button" aria-label="Imagem anterior" onclick="mudarImagemCard(this, -1)">&#10094;</button>
              <button class="card-seta proximo" type="button" aria-label="Próxima imagem" onclick="mudarImagemCard(this, 1)">&#10095;</button>
              <div class="card-imagens-contador">${item.imagens.map((_, indice) =>
                `<span class="${indice === 0 ? "ativo" : ""}"></span>`
              ).join("")}</div>
            ` : ""}
          </div>`
        : item.imagem
          ? `<img class="card-imagem" src="${item.imagem}" alt="${item.nome}">`
          : ""}
      <small>${item.categoria}</small>
      <h3>${item.nome}</h3>
      <p>${item.preco}</p>
      <a href="${linkWhats("5511913058944", `${mensagemPadrao}: ${item.nome}`)}" target="_blank">
        Encomendar no WhatsApp
      </a>
    </div>
  `).join("");
}

function mudarImagemCard(botao, direcao) {
  const galeria = botao.closest(".card-galeria");
  const imagens = Array.from(galeria.querySelectorAll(".card-imagem"));
  const pontos = Array.from(galeria.querySelectorAll(".card-imagens-contador span"));
  let indiceAtual = Number(galeria.dataset.indice);

  indiceAtual = (indiceAtual + direcao + imagens.length) % imagens.length;
  galeria.dataset.indice = String(indiceAtual);

  imagens.forEach((imagem, indice) => {
    imagem.classList.toggle("ativo", indice === indiceAtual);
  });
  pontos.forEach((ponto, indice) => {
    ponto.classList.toggle("ativo", indice === indiceAtual);
  });
}

document.getElementById("whats1").href = linkWhats("5511913058944", mensagemPadrao);
document.getElementById("whats2").href = linkWhats("5511930816339", mensagemPadrao);

filtrar("Tudo");

const slides = Array.from(document.querySelectorAll(".slide"));
const indicadores = document.getElementById("indicadores");
let slideAtual = 0;
let intervaloCarrossel;

function mostrarSlide(index) {
  slideAtual = (index + slides.length) % slides.length;

  slides.forEach((slide, indice) => {
    slide.classList.toggle("ativo", indice === slideAtual);
  });

  Array.from(indicadores.children).forEach((indicador, indice) => {
    indicador.classList.toggle("ativo", indice === slideAtual);
  });
}

function mudarSlide(direcao) {
  mostrarSlide(slideAtual + direcao);
  reiniciarCarrossel();
}

function reiniciarCarrossel() {
  window.clearInterval(intervaloCarrossel);
  intervaloCarrossel = window.setInterval(() => {
    mostrarSlide(slideAtual + 1);
  }, 5000);
}

if (slides.length) {
  slides.forEach((_, indice) => {
    const indicador = document.createElement("button");
    indicador.type = "button";
    indicador.className = `indicador${indice === 0 ? " ativo" : ""}`;
    indicador.setAttribute("aria-label", `Mostrar slide ${indice + 1}`);
    indicador.onclick = () => {
      mostrarSlide(indice);
      reiniciarCarrossel();
    };
    indicadores.appendChild(indicador);
  });

  reiniciarCarrossel();
}