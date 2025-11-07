document.addEventListener("DOMContentLoaded", () => {
  const totalSpan = document.getElementById("totalCompra");
  const areaPagamento = document.getElementById("areaPagamento");
  const radios = document.querySelectorAll('input[name="metodo"]');


  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let total = 0;

  carrinho.forEach(item => {
    const preco = parseFloat(item.preco.replace("R$", "").replace(",", ".").trim());
    if (!isNaN(preco)) total += preco;
  });

  totalSpan.textContent = "R$ " + total.toFixed(2).replace(".", ",");

  
  radios.forEach(radio => {
    radio.addEventListener("change", () => {
      areaPagamento.innerHTML = ""; 

      if (radio.value === "pix") {
        areaPagamento.innerHTML = `
          <h4>Pagamento via Pix</h4>
          <p>Escaneie o QR Code abaixo para finalizar sua compra:</p>
          <img src="Icons/QRCODE.jpeg" alt="QR Code Pix" class="qrcode">
          <button class="botao-finalizar" onclick="finalizarCompra()">Finalizar Compra</button>
        `;
      }

      if (radio.value === "cartao") {
        areaPagamento.innerHTML = `
          <h4>Pagamento com Cartão</h4>
          <div class="inputs-cartao">
            <input type="text" placeholder="Número do cartão" maxlength="19">
            <input type="text" placeholder="Nome no cartão">
            <input type="text" placeholder="Validade (MM/AA)" maxlength="5">
            <input type="text" placeholder="CVV" maxlength="3">
          </div>
          <button class="botao-finalizar" onclick="finalizarCompra()">Finalizar Compra</button>
        `;
      }

      if (radio.value === "boleto") {
        areaPagamento.innerHTML = `
          <h4>Pagamento via Boleto</h4>
          <p>Um boleto será gerado com vencimento em até 3 dias úteis.</p>
          <button class="botao-finalizar" onclick="finalizarCompra()">Gerar Boleto</button>
        `;
      }
    });
  });
});

function finalizarCompra() {
  alert("🎉 Compra finalizada com sucesso! Obrigado por comprar com a gente 💖");
  localStorage.removeItem("carrinho"); 
  window.location.href = "index.html"; 
}
