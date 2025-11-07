function carregarCarrinho() {
  const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  const container = document.getElementById('carrinho-itens');
  const vazio = document.getElementById('carrinho-vazio');

  if (!container || !vazio) return;

  container.innerHTML = '';

  if (carrinho.length === 0) {
    vazio.style.display = 'block';
    return;
  }

  vazio.style.display = 'none';

  carrinho.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('item-carrinho');
    div.innerHTML = `
      <img src="${item.img}" alt="${item.titulo}">
      <h4>${item.titulo}</h4>
      <p>${item.preco}</p>
      <button onclick="removerItem(${index})">Remover</button>
    `;
    container.appendChild(div);
  });
}

function removerItem(index) {
  const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  carrinho.splice(index, 1);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  carregarCarrinho();
  atualizarContadorCarrinho();
}

const limparBtn = document.getElementById('limparCarrinho');
if (limparBtn) {
  limparBtn.addEventListener('click', () => {
    localStorage.removeItem('carrinho');
    carregarCarrinho();
    atualizarContadorCarrinho();
  });
}


function atualizarContadorCarrinho() {
  const contador = document.getElementById('contador-carrinho');
  if (!contador) return;

  const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  contador.textContent = carrinho.length;
}

function adicionarAoCarrinho(produto) {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  carrinho.push(produto);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  atualizarContadorCarrinho();
  mostrarAvisoAdicionado(); 
  animarCarrinho(); 
}


function mostrarAvisoAdicionado() {
  const aviso = document.createElement('div');
  aviso.classList.add('aviso-carrinho');
  aviso.textContent = '✅ Produto adicionado ao carrinho!';

  document.body.appendChild(aviso);
  setTimeout(() => {
    aviso.classList.add('visivel');
  }, 100);

  setTimeout(() => {
    aviso.classList.remove('visivel');
    setTimeout(() => aviso.remove(), 500);
  }, 2500);
}

function animarCarrinho() {
  const contador = document.getElementById('contador-carrinho');
  if (!contador) return;

  contador.classList.add('animar');
  setTimeout(() => contador.classList.remove('animar'), 500);
}

const botaoComprar = document.querySelector('.buy-button');
if (botaoComprar) {
  botaoComprar.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    const produto = {
      titulo: document.querySelector('.product-info h1')?.innerText || 'Produto sem nome',
      preco: document.querySelector('.price')?.innerText || 'R$ 0,00',
      img: document.querySelector('.main-image')?.src || 'img/padrao.jpg'
    };

    adicionarAoCarrinho(produto);
  });
}


carregarCarrinho();
atualizarContadorCarrinho();
