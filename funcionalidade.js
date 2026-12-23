const mensagemPadrao = "OLA GOSTARIA DE ENCOMENDAR UMA PEÇA DO CATALOGO!";

const pecas = [
  { nome: "Casaco Vinho", categoria: "Casacos", preco: "R$ 65,00" },
  { nome: "Casaco Girassol", categoria: "Casacos", preco: "R$ 135,00" },
  { nome: "Conjunto Crochê", categoria: "Conjuntos", preco: "R$ 120,00" },
  { nome: "Croppet Flores", categoria: "Blusas e Croppets", preco: "R$ 130,00" },
  { nome: "Calça Squares", categoria: "Calças", preco: "R$ 350,00" },
  { nome: "Saia Renda", categoria: "Saias", preco: "R$ 160,00" },
  { nome: "Biquíni Estrela", categoria: "Biquínis", preco: "R$ 75,00" },
  { nome: "Bolsa Coração", categoria: "Bolsas", preco: "R$ 160,00" },
  { nome: "Chaveiro Cereja", categoria: "Chaveiros", preco: "R$ 25,00" },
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

  area.innerHTML = lista.map(item => `
    <div class="card">
      <small>${item.categoria}</small>
      <h3>${item.nome}</h3>
      <p>${item.preco}</p>
      <a href="${linkWhats("5511913058944", `${mensagemPadrao} Peça: ${item.nome}`)}" target="_blank">
        Encomendar no WhatsApp
      </a>
    </div>
  `).join("");
}

document.getElementById("whats1").href = linkWhats("5511913058944", mensagemPadrao);
document.getElementById("whats2").href = linkWhats("5511930816339", mensagemPadrao);

filtrar("Tudo");