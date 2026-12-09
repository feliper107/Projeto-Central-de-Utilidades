// Utilitários gerais
function formatarMoeda(valor) {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function lerNumero(input) {
  const texto = input.value.trim().replace(",", ".");
  if (texto === "") {
    return NaN;
  }
  return Number(texto);
}

function exibirErro(elementoErro, elementoResultado, mensagem) {
  elementoErro.textContent = mensagem;
  elementoErro.classList.remove("hidden");
  if (elementoResultado) {
    elementoResultado.classList.add("hidden");
    elementoResultado.innerHTML = "";
  }
}

function limparFeedback(elementoErro, elementoResultado) {
  if (elementoErro) {
    elementoErro.textContent = "";
    elementoErro.classList.add("hidden");
  }
  if (elementoResultado) {
    elementoResultado.innerHTML = "";
    elementoResultado.classList.add("hidden");
  }
}

function criarParagrafoResultado(texto, destaque = false) {
  const p = document.createElement("p");
  p.textContent = texto;
  p.style.marginBottom = "6px";
  if (destaque) {
    p.style.fontWeight = "700";
    p.style.fontSize = "1.08rem";
    p.style.marginTop = "8px";
    p.style.marginBottom = "0";
  }
  return p;
}

// Navegação em pop-up (<dialog>)
const toolModal = document.getElementById("tool-modal");
const botoesAbrir = document.querySelectorAll(".btn-open-tool");
const abasFerramentas = document.querySelectorAll(".tool-tab");
const paineis = document.querySelectorAll(".tool-panel");
const btnFecharFerramenta = document.getElementById("btn-fechar-ferramenta");

function abrirFerramenta(nomeFerramenta) {
  paineis.forEach((painel) => {
    painel.classList.toggle("hidden", painel.id !== `panel-${nomeFerramenta}`);
  });

  abasFerramentas.forEach((aba) => {
    const ativa = aba.dataset.tool === nomeFerramenta;
    aba.style.backgroundColor = ativa ? "#0066cc" : "#f1f5f9";
    aba.style.color = ativa ? "#ffffff" : "#334155";
    aba.style.borderColor = ativa ? "#0066cc" : "#cbd5e1";
  });

  if (!toolModal.open) {
    toolModal.showModal();
  }
}

function fecharFerramenta() {
  if (toolModal.open) {
    toolModal.close();
  }
}

botoesAbrir.forEach((botao) => {
  botao.addEventListener("click", () => abrirFerramenta(botao.dataset.tool));
});

abasFerramentas.forEach((aba) => {
  aba.addEventListener("click", () => abrirFerramenta(aba.dataset.tool));
});

btnFecharFerramenta.addEventListener("click", fecharFerramenta);

// Fecha o pop-up ao clicar fora da caixa do modal
toolModal.addEventListener("click", (event) => {
  if (event.target === toolModal) {
    fecharFerramenta();
  }
});

// 1. Calculadora de Descontos
const formDesconto = document.getElementById("form-desconto");
const inputDescontoPreco = document.getElementById("desconto-preco");
const inputDescontoPercentual = document.getElementById("desconto-percentual");
const erroDesconto = document.getElementById("erro-desconto");
const resultadoDesconto = document.getElementById("resultado-desconto");

formDesconto.addEventListener("submit", (event) => {
  event.preventDefault();

  const preco = lerNumero(inputDescontoPreco);
  const percentual = lerNumero(inputDescontoPercentual);

  if (Number.isNaN(preco) || preco <= 0) {
    exibirErro(erroDesconto, resultadoDesconto, "Informe um preço de produto válido e maior que zero.");
    inputDescontoPreco.focus();
    return;
  }

  if (Number.isNaN(percentual) || percentual < 0 || percentual > 100) {
    exibirErro(erroDesconto, resultadoDesconto, "Informe um desconto válido entre 0% e 100%.");
    inputDescontoPercentual.focus();
    return;
  }

  const valorEconomizado = preco * (percentual / 100);
  const precoFinal = preco - valorEconomizado;

  limparFeedback(erroDesconto, resultadoDesconto);

  const titulo = document.createElement("h3");
  titulo.textContent = "Resultado do Desconto";
  titulo.style.marginBottom = "8px";

  resultadoDesconto.append(
    titulo,
    criarParagrafoResultado(`Preço original: ${formatarMoeda(preco)}`),
    criarParagrafoResultado(`Você economizou: ${formatarMoeda(valorEconomizado)}`),
    criarParagrafoResultado(`Preço final: ${formatarMoeda(precoFinal)}`, true)
  );
  resultadoDesconto.classList.remove("hidden");
});

formDesconto.addEventListener("reset", () => {
  limparFeedback(erroDesconto, resultadoDesconto);
});

// 2. Calculadora de Parcelas
const formParcelas = document.getElementById("form-parcelas");
const inputParcelasValor = document.getElementById("parcelas-valor");
const inputParcelasQuantidade = document.getElementById("parcelas-quantidade");
const erroParcelas = document.getElementById("erro-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");

formParcelas.addEventListener("submit", (event) => {
  event.preventDefault();

  const valor = lerNumero(inputParcelasValor);
  const quantParcelas = lerNumero(inputParcelasQuantidade);

  if (Number.isNaN(valor) || valor <= 0) {
    exibirErro(erroParcelas, resultadoParcelas, "Informe um valor total válido e maior que zero.");
    inputParcelasValor.focus();
    return;
  }

  if (!Number.isInteger(quantParcelas) || quantParcelas <= 0) {
    exibirErro(erroParcelas, resultadoParcelas, "Informe uma quantidade inteira de parcelas maior que zero.");
    inputParcelasQuantidade.focus();
    return;
  }

  const valorParcela = valor / quantParcelas;

  limparFeedback(erroParcelas, resultadoParcelas);

  const titulo = document.createElement("h3");
  titulo.textContent = "Resultado do Parcelamento";
  titulo.style.marginBottom = "8px";

  resultadoParcelas.append(
    titulo,
    criarParagrafoResultado(`Valor total: ${formatarMoeda(valor)}`),
    criarParagrafoResultado(`Condição: ${quantParcelas}x sem juros`),
    criarParagrafoResultado(`Valor de cada parcela: ${formatarMoeda(valorParcela)}`, true)
  );
  resultadoParcelas.classList.remove("hidden");
});

formParcelas.addEventListener("reset", () => {
  limparFeedback(erroParcelas, resultadoParcelas);
});

// 3. Simulador de Investimentos
const formInvestimentos = document.getElementById("form-investimentos");
const inputInvestInicial = document.getElementById("invest-inicial");
const inputInvestAporte = document.getElementById("invest-aporte");
const inputInvestTaxa = document.getElementById("invest-taxa");
const inputInvestMeses = document.getElementById("invest-meses");
const erroInvestimentos = document.getElementById("erro-investimentos");
const resultadoInvestimentos = document.getElementById("resultado-investimentos");

formInvestimentos.addEventListener("submit", (event) => {
  event.preventDefault();

  const valorInicial = lerNumero(inputInvestInicial);
  const aporteMensal = lerNumero(inputInvestAporte);
  const taxaMensal = lerNumero(inputInvestTaxa);
  const meses = lerNumero(inputInvestMeses);

  if (Number.isNaN(valorInicial) || valorInicial < 0) {
    exibirErro(erroInvestimentos, resultadoInvestimentos, "Informe um valor inicial válido (igual ou maior que zero).");
    inputInvestInicial.focus();
    return;
  }

  if (Number.isNaN(aporteMensal) || aporteMensal < 0) {
    exibirErro(erroInvestimentos, resultadoInvestimentos, "Informe um aporte mensal válido (igual ou maior que zero).");
    inputInvestAporte.focus();
    return;
  }

  if (valorInicial === 0 && aporteMensal === 0) {
    exibirErro(erroInvestimentos, resultadoInvestimentos, "Informe um valor inicial ou aporte mensal maior que zero para simular.");
    inputInvestInicial.focus();
    return;
  }

  if (Number.isNaN(taxaMensal) || taxaMensal < 0) {
    exibirErro(erroInvestimentos, resultadoInvestimentos, "Informe uma taxa de juros mensal válida (igual ou maior que zero).");
    inputInvestTaxa.focus();
    return;
  }

  if (!Number.isInteger(meses) || meses <= 0) {
    exibirErro(erroInvestimentos, resultadoInvestimentos, "Informe uma quantidade inteira de meses maior que zero.");
    inputInvestMeses.focus();
    return;
  }

  let saldo = valorInicial;
  for (let i = 1; i <= meses; i++) {
    saldo += aporteMensal;
    saldo += saldo * (taxaMensal / 100);
  }

  const totalInvestido = valorInicial + aporteMensal * meses;
  const totalJuros = saldo - totalInvestido;

  limparFeedback(erroInvestimentos, resultadoInvestimentos);

  const titulo = document.createElement("h3");
  titulo.textContent = "Resultado da Simulação";
  titulo.style.marginBottom = "8px";

  resultadoInvestimentos.append(
    titulo,
    criarParagrafoResultado(`Total investido em ${meses} meses: ${formatarMoeda(totalInvestido)}`),
    criarParagrafoResultado(`Rendimento em juros: ${formatarMoeda(totalJuros)}`),
    criarParagrafoResultado(`Valor acumulado: ${formatarMoeda(saldo)}`, true)
  );
  resultadoInvestimentos.classList.remove("hidden");
});

formInvestimentos.addEventListener("reset", () => {
  limparFeedback(erroInvestimentos, resultadoInvestimentos);
});

// 4. Divisor de Despesas
const despesas = [];

const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const inputDespesaDescricao = document.getElementById("despesa-descricao");
const inputDespesaValor = document.getElementById("despesa-valor");
const btnLimparDespesas = document.getElementById("btn-limpar-despesas");
const erroDespesaItem = document.getElementById("erro-despesa-item");

const listaDespesasVazia = document.getElementById("lista-despesas-vazia");
const listaDespesas = document.getElementById("lista-despesas");

const formDividirDespesas = document.getElementById("form-dividir-despesas");
const inputDespesasPessoas = document.getElementById("despesas-pessoas");
const erroDespesas = document.getElementById("erro-despesas");
const resultadoDespesas = document.getElementById("resultado-despesas");

function calcularTotalDespesas(lista) {
  let total = 0;
  for (const despesa of lista) {
    total += despesa.valor;
  }
  return total;
}

function renderizarListaDespesas() {
  listaDespesas.innerHTML = "";

  if (despesas.length === 0) {
    listaDespesas.classList.add("hidden");
    listaDespesasVazia.classList.remove("hidden");
    return;
  }

  listaDespesasVazia.classList.add("hidden");
  listaDespesas.classList.remove("hidden");

  despesas.forEach((despesa, indice) => {
    const item = document.createElement("li");
    item.style.display = "flex";
    item.style.justifyContent = "space-between";
    item.style.alignItems = "center";
    item.style.gap = "10px";
    item.style.background = "#ffffff";
    item.style.padding = "8px 10px";
    item.style.border = "1px solid #e2e8f0";
    item.style.borderRadius = "6px";

    const info = document.createElement("div");
    info.style.display = "flex";
    info.style.justifyContent = "space-between";
    info.style.flex = "1";
    info.style.gap = "10px";

    const spanDescricao = document.createElement("span");
    spanDescricao.textContent = `${indice + 1}. ${despesa.descricao}`;

    const spanValor = document.createElement("span");
    spanValor.style.fontWeight = "600";
    spanValor.textContent = formatarMoeda(despesa.valor);

    info.append(spanDescricao, spanValor);

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.textContent = "Remover";
    btnRemover.style.background = "#fee2e2";
    btnRemover.style.color = "#b91c1c";
    btnRemover.style.border = "none";
    btnRemover.style.padding = "5px 10px";
    btnRemover.style.borderRadius = "4px";
    btnRemover.style.cursor = "pointer";
    btnRemover.style.fontWeight = "600";
    btnRemover.addEventListener("click", () => {
      despesas.splice(indice, 1);
      renderizarListaDespesas();
      limparFeedback(erroDespesas, resultadoDespesas);
    });

    item.append(info, btnRemover);
    listaDespesas.appendChild(item);
  });
}

formAdicionarDespesa.addEventListener("submit", (event) => {
  event.preventDefault();

  const descricao = inputDespesaDescricao.value.trim();
  const valor = lerNumero(inputDespesaValor);

  if (descricao === "") {
    exibirErro(erroDespesaItem, null, "Informe uma descrição para a despesa.");
    inputDespesaDescricao.focus();
    return;
  }

  if (Number.isNaN(valor) || valor <= 0) {
    exibirErro(erroDespesaItem, null, "Informe um valor de despesa válido e maior que zero.");
    inputDespesaValor.focus();
    return;
  }

  limparFeedback(erroDespesaItem, null);
  limparFeedback(erroDespesas, resultadoDespesas);

  despesas.push({ descricao, valor });
  renderizarListaDespesas();

  formAdicionarDespesa.reset();
  inputDespesaDescricao.focus();
});

btnLimparDespesas.addEventListener("click", () => {
  despesas.length = 0;
  renderizarListaDespesas();
  limparFeedback(erroDespesaItem, null);
  limparFeedback(erroDespesas, resultadoDespesas);
  formAdicionarDespesa.reset();
});

formDividirDespesas.addEventListener("submit", (event) => {
  event.preventDefault();

  if (despesas.length === 0) {
    exibirErro(erroDespesas, resultadoDespesas, "Adicione pelo menos uma despesa antes de calcular a divisão.");
    inputDespesaDescricao.focus();
    return;
  }

  const pessoas = lerNumero(inputDespesasPessoas);
  if (!Number.isInteger(pessoas) || pessoas <= 0) {
    exibirErro(erroDespesas, resultadoDespesas, "Informe uma quantidade inteira de pessoas maior que zero.");
    inputDespesasPessoas.focus();
    return;
  }

  const total = calcularTotalDespesas(despesas);
  const valorPorPessoa = total / pessoas;

  limparFeedback(erroDespesas, resultadoDespesas);

  const titulo = document.createElement("h3");
  titulo.textContent = "Resumo da Divisão";
  titulo.style.marginBottom = "8px";

  const subtituloDetalhamento = document.createElement("p");
  subtituloDetalhamento.textContent = "Detalhamento das despesas cadastradas:";
  subtituloDetalhamento.style.marginBottom = "6px";

  const listaDetalhamento = document.createElement("ul");
  listaDetalhamento.style.margin = "0 0 10px 18px";
  despesas.forEach((despesa) => {
    const li = document.createElement("li");
    li.textContent = `${despesa.descricao}: ${formatarMoeda(despesa.valor)}`;
    listaDetalhamento.appendChild(li);
  });

  resultadoDespesas.append(
    titulo,
    subtituloDetalhamento,
    listaDetalhamento,
    criarParagrafoResultado(`Total das despesas: ${formatarMoeda(total)}`),
    criarParagrafoResultado(`Quantidade de pessoas: ${pessoas}`),
    criarParagrafoResultado(`Valor por pessoa: ${formatarMoeda(valorPorPessoa)}`, true)
  );
  resultadoDespesas.classList.remove("hidden");
});
