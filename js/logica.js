/*
 * Tema: Análise de Agendamentos e Serviços - Espaço Bella Nails
 * Entrada: Lista inicial de agendamentos semanais e catálogo de serviços com preços e durações.
 * Processamento: Valida registros com while, classifica faixas de preço (if/else if/else),
 *                verifica turnos (switch), acumula totais (for...of) e calcula promoções (map/filter/reduce).
 * Saída: Relatório estruturado no console (console.table) e dados processados para renderização no DOM.
 */


// =========================================================================
// BLOCO A: LÓGICA E ESTRUTURAS DE CONTROLE (Aula 09)
// =========================================================================
const agendamentosSemana = [
  { cliente: "Ana Paula", valor: 160, dia: "terca", horario: "09:00" },
  { cliente: "Beatriz Souza", valor: 85, dia: "quarta", horario: "14:00" },
  { cliente: "Carla Mendes", valor: 110, dia: "sexta", horario: "10:30" },
  { cliente: "Daniela Lima", valor: 130, dia: "sabado", horario: "15:00" },
  { cliente: "Eduarda Alves", valor: 65, dia: "quinta", horario: "11:00" }
];

function processarAgendamentosSemana(listaAgendamentos, valorMinimoFiltro = 100) {
  const minimoNumerico = Number(valorMinimoFiltro);
  let faturamentoTotal = 0;
  let qtdAcimaMinimo = 0;
  const relatorioProcessado = [];

  // Uso de while para contar e validar registros existentes na lista
  let indice = 0;
  let registrosValidos = 0;
  while (indice < listaAgendamentos.length) {
    if (Number(listaAgendamentos[indice].valor) > 0) {
      registrosValidos++;
    }
    indice++;
  }

  // Uso de for...of com acumulador, if/else if/else e switch
  for (const agendamento of listaAgendamentos) {
    const valorAtual = Number(agendamento.valor);

    let faixaPreco = "";
    if (valorAtual >= 150) {
      faixaPreco = "Premium";
    } else if (valorAtual >= 100) {
      faixaPreco = "Intermediário";
    } else {
      faixaPreco = "Básico";
    }

    let turnoAtendimento = "";
    switch (agendamento.dia) {
      case "terca":
      case "quarta":
      case "quinta":
      case "sexta":
      case "sabado":
        turnoAtendimento = "09h às 18h";
        break;
      default:
        turnoAtendimento = "Estúdio Fechado";
        break;
    }

    faturamentoTotal += valorAtual;
    if (valorAtual >= minimoNumerico) {
      qtdAcimaMinimo++;
    }

    relatorioProcessado.push({
      Cliente: agendamento.cliente,
      Valor: `R$ ${valorAtual.toFixed(2)}`,
      Faixa: faixaPreco,
      Dia: agendamento.dia,
      Horario: agendamento.horario || "Horário não informado",
      HorarioFuncionamento: turnoAtendimento
    });
  }

  return {
    relatorioProcessado,
    faturamentoTotal,
    qtdAcimaMinimo,
    registrosValidos
  };
}

// Executa a análise inicial sem bloquear a navegação
const analiseInicial = processarAgendamentosSemana(agendamentosSemana, 100);

console.log(
  `Faturamento previsto: R$ ${analiseInicial.faturamentoTotal.toFixed(2)} | Agendamentos >= R$ 100,00: ${analiseInicial.qtdAcimaMinimo}`
);
console.table(analiseInicial.relatorioProcessado);

const elementoFaturamento = document.querySelector("#resumo-faturamento");
const containerAgendamentos = document.querySelector("#lista-agendamentos");

if (elementoFaturamento) {
  elementoFaturamento.textContent = `Faturamento previsto: R$ ${analiseInicial.faturamentoTotal.toFixed(2)} | Total de horários: ${analiseInicial.registrosValidos}`;
}

if (containerAgendamentos) {
  containerAgendamentos.replaceChildren();

  analiseInicial.relatorioProcessado.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card-agendamento");

    const pPrincipal = document.createElement("p");
    const strongCliente = document.createElement("strong");
    strongCliente.textContent = item.Cliente;

    pPrincipal.append(strongCliente, ` | Valor: ${item.Valor} | Faixa: ${item.Faixa}`);

    const smallDetalhes = document.createElement("small");
    smallDetalhes.textContent = `Dia: ${item.Dia} | Horário: ${item.Horario} | Funcionamento: ${item.HorarioFuncionamento}`;

    card.append(pPrincipal, smallDetalhes);
    containerAgendamentos.append(card);
  });
}

// =========================================================================
// BLOCO B: FUNÇÕES PURAS E MÉTODOS DE ARRAY (Aulas 10 e 11)
// =========================================================================
const catalogoServicos = [
  { nome: "Esmaltação Tradicional", duracaoMin: 45, preco: 15 },
  { nome: "Esmaltação em Gel", duracaoMin: 75, preco: 70 },
  { nome: "Banho de Gel", duracaoMin: 90, preco: 110 },
  { nome: "Manutenção em Gel", duracaoMin: 110, preco: 110 },
  { nome: "Alongamento na Tip", duracaoMin: 150, preco: 140 },
  { nome: "Spa dos Pés Completo", duracaoMin: 60, preco: 80 },
  { nome: "Combo Alongamento de Tips + Pedicure", duracaoMin: 180, preco: 170 },
  { nome: "Combo Banho de Gel + Pedicure", duracaoMin: 150, preco: 140 },
  { nome: "Combo Manicure + Pedicure", duracaoMin: 120, preco: 60 }
];

// Função pura que processa (calcula valor promocional sem alterar o array original)
function calcularValorPromocional(servico, descontoPercentual = 10) {
  const desconto = Number(descontoPercentual);
  const valorFinal = Number(servico.preco) * (1 - desconto / 100);
  return {
    ...servico,
    valorPromocional: Number(valorFinal.toFixed(2))
  };
}

// Função pura que classifica a duração em 3 faixas
function classificarDuracao(minutos) {
  const tempo = Number(minutos);
  if (tempo <= 60) {
    return { rotulo: "Sessão Rápida", classeCss: "faixa-rapida" };
  } else if (tempo <= 120) {
    return { rotulo: "Sessão Média", classeCss: "faixa-media" };
  } else {
    return { rotulo: "Sessão Longa", classeCss: "faixa-longa" };
  }
}

const servicosComDesconto = catalogoServicos.map((item) => calcularValorPromocional(item, 15));
const servicosLongos = servicosComDesconto.filter((item) => item.duracaoMin > 60);
const somaPromocional = servicosComDesconto.reduce((acumulador, item) => acumulador + item.valorPromocional, 0);
