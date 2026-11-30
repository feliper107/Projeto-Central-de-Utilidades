// 1. Calculadora de Descontos (Exemplo pronto)
function calcularDesconto() {
  // O Number() converte o texto digitado no prompt para número
  const preco = Number(prompt("Digite o valor do produto (R$):"));
  const percentual = Number(prompt("Digite a porcentagem de desconto (%):"));

  const valorEconomizado = preco * (percentual / 100);
  const precoFinal = preco - valorEconomizado;

  alert(
    `Você economizou: R$ ${valorEconomizado.toFixed(2)}\n` +
    `Preço final: R$ ${precoFinal.toFixed(2)}`
  );
}

// 2. Calculadora de Parcelas
function calcularParcelas() {
 const valor = Number(prompt("Qual o valor voce desejar parcelar?"));
 const quantParcela = Number(prompt("Quantas vezes voce deseja parcelar?"));
 const valorParcela = valor/quantParcela;
  alert("O valor de cada parcela é R$"+valorParcela.toFixed(2));
}

// 3. Simulador de Investimentos
function simularInvestimentos() {
  const valorInicial = Number(prompt("Digite o valor inicial (R$):"));
  const aporteMensal = Number(prompt("Digite o aporte mensal (R$):"));
  const taxaMensal = Number(prompt("Digite a taxa de juros mensal (%):"));
  const meses = Number(prompt("Digite a quantidade de meses:"));

  let saldo = valorInicial;

  for (let i = 1; i <= meses; i++) {
    saldo += aporteMensal;
    saldo += saldo * (taxaMensal / 100);
  }

  alert(`Após ${meses} meses, o valor acumulado será de R$ ${saldo.toFixed(2)}`);
}

// 4. Divisor de Despesas
function formatarMoeda(valor) {
  return `R$ ${valor.toFixed(2)}`;
}

function lerNumeroPositivo(mensagem) {
  while (true) {
    const entrada = prompt(mensagem);
    if (entrada === null) {
      return null;
    }

    const numero = Number(entrada.trim().replace(",", "."));
    if (!Number.isNaN(numero) && numero > 0) {
      return numero;
    }

    alert("Valor inválido. Informe um número maior que zero.");
  }
}

function cadastrarDespesa() {
  let descricao = "";

  while (true) {
    const entradaDescricao = prompt("Digite a descrição da despesa:");
    if (entradaDescricao === null) {
      return null;
    }

    descricao = entradaDescricao.trim();
    if (descricao !== "") {
      break;
    }

    alert("Descrição inválida. Informe uma descrição para a despesa.");
  }

  const valor = lerNumeroPositivo(`Digite o valor da despesa "${descricao}" (R$):`);
  if (valor === null) {
    return null;
  }

  return {
    descricao,
    valor
  };
}

function coletarDespesas() {
  const despesas = [];
  let continuar = true;

  while (continuar) {
    const novaDespesa = cadastrarDespesa();
    if (novaDespesa !== null) {
      despesas.push(novaDespesa);
    }

    continuar = confirm("Deseja informar uma nova despesa?");
  }

  return despesas;
}

function calcularTotalDespesas(despesas) {
  let total = 0;

  for (const despesa of despesas) {
    total += despesa.valor;
  }

  return total;
}

function solicitarQuantidadePessoas() {
  while (true) {
    const entrada = prompt("Quantas pessoas vão dividir as despesas?");
    if (entrada === null) {
      return null;
    }

    const pessoas = Number(entrada.trim());
    if (Number.isInteger(pessoas) && pessoas > 0) {
      return pessoas;
    }

    alert("Quantidade de pessoas inválida. Informe um número inteiro maior que zero.");
  }
}

function montarResumoDespesas(despesas, total, pessoas, valorPorPessoa) {
  let detalhamento = "";

  for (let i = 0; i < despesas.length; i++) {
    const despesa = despesas[i];
    detalhamento += `${i + 1}. ${despesa.descricao}: ${formatarMoeda(despesa.valor)}\n`;
  }

  return (
    `Detalhamento das despesas:\n` +
    `${detalhamento}\n` +
    `Total das despesas: ${formatarMoeda(total)}\n` +
    `Quantidade de pessoas: ${pessoas}\n` +
    `Valor por pessoa: ${formatarMoeda(valorPorPessoa)}`
  );
}

function dividirDespesas() {
  const despesas = coletarDespesas();

  if (despesas.length === 0) {
    alert("Nenhuma despesa foi cadastrada.");
    return;
  }

  const pessoas = solicitarQuantidadePessoas();
  if (pessoas === null) {
    alert("Operação cancelada.");
    return;
  }

  const total = calcularTotalDespesas(despesas);
  const valorPorPessoa = total / pessoas;
  const resumo = montarResumoDespesas(despesas, total, pessoas, valorPorPessoa);

  alert(resumo);
}