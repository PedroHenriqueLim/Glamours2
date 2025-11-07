
const searchInput = document.getElementById("searchInput");
const filtros = document.querySelectorAll(".filtro");
const cards = document.querySelectorAll(".card");

function filtrarProdutos() {
  const termo = searchInput.value.toLowerCase();
  const filtrosAtivos = Array.from(filtros)
    .filter(f => f.checked)
    .map(f => f.value);

  cards.forEach(card => {
    const nome = card.querySelector("h4").textContent.toLowerCase();
    const marca = card.dataset.marca;
    const genero = card.dataset.genero;
    const tipo = card.dataset.tipo;

    const combinaPesquisa = nome.includes(termo);
    const combinaFiltros =
      filtrosAtivos.length === 0 ||
      filtrosAtivos.includes(marca) ||
      filtrosAtivos.includes(genero) ||
      filtrosAtivos.includes(tipo);

    if (combinaPesquisa && combinaFiltros) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

searchInput.addEventListener("input", filtrarProdutos);
filtros.forEach(f => f.addEventListener("change", filtrarProdutos));