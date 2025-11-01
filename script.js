const historicoOperacoes = new Set();
const resultadosOperacoes = [];
const somSorteio = document.getElementById("somSorteio");

// Função para gerar inteiro entre min e max
function gerarNumero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Gerar operação sem repetição
function gerarOperacaoUnica() {
  let tentativas = 0;
  while (tentativas < 5000) {
    const tipo = Math.random() < 0.5 ? "×" : "÷";
    let num1, num2, resultado;

    if (tipo === "×") {
      num1 = gerarNumero(1, 100);
      num2 = gerarNumero(1, 100);
      resultado = num1 * num2;
    } else {
      num2 = gerarNumero(1, 100);
      const maxResultado = Math.floor(100 / num2);
      if (maxResultado < 1) {
        tentativas++;
        continue;
      }
      resultado = gerarNumero(1, maxResultado);
      num1 = num2 * resultado;

      if (num1 === num2) {
        if (maxResultado >= 2) {
          let novoRes;
          do {
            novoRes = gerarNumero(1, maxResultado);
          } while (novoRes === 1);
          resultado = novoRes;
          num1 = num2 * resultado;
        } else {
          tentativas++;
          continue;
        }
      }
    }

    const operacao = `${num1} ${tipo} ${num2}`;
    if (!historicoOperacoes.has(operacao)) {
      historicoOperacoes.add(operacao);
      return { operacao, resultado, tipo };
    }

    tentativas++;
  }
  return null;
}

// Mostrar no histórico
function adicionarAoHistoricoVisual(item) {
  const lista = document.getElementById("listaOps");
  const div = document.createElement("div");
  div.className = `operacao ${item.tipo === "×" ? "multiplicacao" : "divisao"}`;
  div.textContent = item.operacao;
  lista.appendChild(div);
  lista.scrollLeft = lista.scrollWidth;
}

// Atualiza operação em destaque
function atualizarDestaque(item) {
  const destaque = document.getElementById("operacaoDestaque");
  destaque.className = `destaque ${item.tipo === "×" ? "multiplicacao" : "divisao"}`;
  destaque.innerHTML = `<p>${item.operacao}</p>`;
}

// BOTÃO SORTEAR
function sortearOperacao() {
  const gerada = gerarOperacaoUnica();
  if (!gerada) {
    alert("Todas as combinações já foram sorteadas!");
    return;
  }
  somSorteio.currentTime = 0;
  somSorteio.play();
  resultadosOperacoes.push(gerada);
  adicionarAoHistoricoVisual(gerada);
  atualizarDestaque(gerada);
}

// RESETAR
function resetar() {
  if (!confirm("Deseja reiniciar o jogo?")) return;
  historicoOperacoes.clear();
  resultadosOperacoes.length = 0;
  document.getElementById("listaOps").innerHTML = "";
  const destaque = document.getElementById("operacaoDestaque");
  destaque.className = "destaque";
  destaque.innerHTML = "<p>Aguardando sorteio...</p>";
}

// RESULTADOS (tabela nova janela)
function abrirResultados() {
  if (resultadosOperacoes.length === 0) {
    alert("Nenhuma operação sorteada ainda!");
    return;
  }

  const novaJanela = window.open("", "_blank", "width=900,height=600");
  const html = `
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>Resultados - Corrida da Matemática</title>
      <style>
        body { font-family: Rubik, Arial; background: #f0f8ff; padding: 20px; }
        h2 { color: #2b8cff; }
        table { border-collapse: collapse; width: 100%; margin-top: 10px; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: center; }
        th { background: #2b8cff; color: white; }
        button { margin: 10px 5px; padding: 10px 15px; border: none; border-radius: 8px; cursor: pointer; color: white; }
        .fechar { background: #ff6b6b; }
        .imprimir { background: #2b8cff; }
      </style>
    </head>
    <body>
      <h2>Resultados da Corrida da Matemática</h2>
      <table>
        <thead><tr><th>Operação</th><th>Resultado</th></tr></thead>
        <tbody>
          ${resultadosOperacoes.map(op => `<tr><td>${op.operacao}</td><td>${op.resultado}</td></tr>`).join('')}
        </tbody>
      </table>
      <button class="imprimir" onclick="window.print()">🖨️ Imprimir</button>
      <button class="fechar" onclick="window.close()">❌ Fechar</button>
    </body>
    </html>`;
  novaJanela.document.open();
  novaJanela.document.write(html);
  novaJanela.document.close();
}

// EVENTOS
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnSortear").addEventListener("click", sortearOperacao);
  document.getElementById("btnReset").addEventListener("click", resetar);
  document.getElementById("btnResultados").addEventListener("click", abrirResultados);
});
