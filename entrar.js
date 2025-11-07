
document.addEventListener("DOMContentLoaded", () => {
  const nomeEntrar = document.querySelector(".nome__entrar");
  const botaoCriar = document.getElementById("btnCriar");
  const inputUsuarioCriar = document.getElementById("usuario");
  const botaoAcessar = document.querySelector(".login .btn");
  const inputLogin = document.querySelector(".login input[type='text']");


  const usuarioSalvo = localStorage.getItem("usuarioLogado");
  if (usuarioSalvo) {
    nomeEntrar.textContent = usuarioSalvo;
  }

 
  if (botaoCriar) {
    botaoCriar.addEventListener("click", () => {
      const nomeUsuario = inputUsuarioCriar.value.trim();
      if (nomeUsuario === "") {
        alert("Por favor, digite um nome de usuário.");
        return;
      }

      
      localStorage.setItem("usuarioLogado", nomeUsuario);
      nomeEntrar.textContent = nomeUsuario;

      alert("Conta criada com sucesso!");
      window.location.href = "index.html"; 
    });
  }


  if (botaoAcessar) {
    botaoAcessar.addEventListener("click", () => {
      const nomeDigitado = inputLogin.value.trim();
      if (nomeDigitado === "") {
        alert("Digite seu usuário, email ou CPF para continuar.");
        return;
      }

  
      localStorage.setItem("usuarioLogado", nomeDigitado);
      nomeEntrar.textContent = nomeDigitado;

      alert("Login realizado com sucesso!");
      window.location.href = "index.html"; 
    });
  }

 
  nomeEntrar.addEventListener("dblclick", () => {
    if (localStorage.getItem("usuarioLogado")) {
      const confirmar = confirm("Deseja sair da sua conta?");
      if (confirmar) {
        localStorage.removeItem("usuarioLogado");
        nomeEntrar.textContent = "Entrar";
      }
    }
  });
});
