function adicionarAoCarrinho(produto) {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  carrinho.push(produto);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  atualizarContadorCarrinho(); 
  animarCarrinho(); 
  alert('✅ Produto adicionado ao carrinho!');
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
