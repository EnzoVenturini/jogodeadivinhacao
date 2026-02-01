document.addEventListener("DOMContentLoaded", function () {

  // Gera um número aleatório entre 1 e 100
  let numeroSecreto = Math.floor(Math.random() * 100) + 1;

  // Define o número máximo de tentativas
  let maxTentativas = 10;
  let tentativas = 0;

  // Seleciona os elementos da página
  const inputPalpite = document.getElementById("palpite");
  const botaoChutar = document.getElementById("btnChutar");
  const mensagem = document.getElementById("mensagem");
  const tentativasRestantes = document.getElementById("tentativasRestantes");

  // Exibe tentativas iniciais
  tentativasRestantes.textContent = `Tentativas restantes: ${maxTentativas - tentativas}`;

  botaoChutar.addEventListener("click", function () {
      let palpite = parseInt(inputPalpite.value);

      // Validação do palpite
      if (isNaN(palpite) || palpite < 1 || palpite > 100) {
          mensagem.textContent = "❌ Digite um número válido entre 1 e 100.";
          return;
      }

      tentativas++;

      // Verifica o palpite
      if (palpite === numeroSecreto) {
          mensagem.textContent = "🎉 Você acertou!";
          botaoChutar.disabled = true;
      } else if (palpite < numeroSecreto) {
          mensagem.textContent = "📈 O número secreto é maior.";
      } else {
          mensagem.textContent = "📉 O número secreto é menor.";
      }

      // Atualiza tentativas restantes
      tentativasRestantes.textContent = `Tentativas restantes: ${maxTentativas - tentativas}`;

      // Verifica se acabou o jogo
      if (tentativas === maxTentativas && palpite !== numeroSecreto) {
          mensagem.textContent = `💥 Você perdeu! O número secreto era ${numeroSecreto}.`;
          botaoChutar.disabled = true;
      }

      // Limpa o campo
      inputPalpite.value = "";
  });
});