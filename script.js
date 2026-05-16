function calcularPorcentagem(total, coladas) {
  let porcentagem = (coladas / total) * 100;
  return porcentagem;
}

function calcularFaltantes(total, coladas) {
  let faltantes = total - coladas;
  return faltantes;
}

function gerarStatusMensagem(porcentagem) {
  if (porcentagem < 50) {
    return "O álbum está no início, bora trocar!";
  } else if (porcentagem >= 50 && porcentagem < 100) {
    return "Falta pouco! Mais da metade já foi!";
  } else {
    return "ÁLBUM COMPLETO! Você é um mestre colecionador!";
  }
}

function calcularCustoEstimado(figurinhasFaltantes) {
  let pacotesNecessarios = Math.ceil(figurinhasFaltantes / 5);
  let custoTotal = pacotesNecessarios * 5;
  return custoTotal;
}

function atualizarPainel() {
  let total = Number(document.getElementById("totalFigurinhas").value);
  let coladas = Number(document.getElementById("figurinhasColadas").value);
  let repetidas = Number(document.getElementById("figurinhasRepetidas").value);

  let resultado = document.getElementById("resultado");

  if (total <= 0 || coladas < 0 || repetidas < 0 || coladas > total) {
    resultado.innerHTML = "Preencha os dados corretamente.";
    return;
  }

  let porcentagem = calcularPorcentagem(total, coladas);
  let faltantes = calcularFaltantes(total, coladas);
  let mensagem = gerarStatusMensagem(porcentagem);
  let custoEstimado = calcularCustoEstimado(faltantes);

  resultado.innerHTML = `
    <strong>Progresso do álbum:</strong> ${porcentagem.toFixed(2)}%<br>
    <strong>Figurinhas faltantes:</strong> ${faltantes}<br>
    <strong>Figurinhas repetidas:</strong> ${repetidas}<br>
    <strong>Custo estimado:</strong> R$ ${custoEstimado.toFixed(2)}<br>
    <strong>Status:</strong> ${mensagem}
  `;
}