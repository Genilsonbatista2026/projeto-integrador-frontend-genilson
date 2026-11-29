// =========================================================================
// PARTE 1: GRÁFICO EM CANVAS 2D (Aula 05)
// =========================================================================
const canvas = document.querySelector("#grafico-atendimentos");

if (canvas && canvas.getContext) {
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f8bbd0";
  ctx.fillRect(20, 40, 340, 30);

  ctx.fillStyle = "#ad1457";
  ctx.fillRect(20, 40, 289, 30);

  ctx.fillStyle = "#333333";
  ctx.font = "14px Arial";
  ctx.fillText("Meta atingida: 170 de 200 atendimentos (85%)", 20, 25);
}

// =========================================================================
// PARTE 2: RENDERIZAÇÃO NO DOM (Aula 11)
// =========================================================================
function criarCardServicoDOM(itemProcessado) {
  const classificacao = classificarDuracao(itemProcessado.duracaoMin);

  const div = document.createElement("div");
  div.classList.add("item-resultado", classificacao.classeCss);
  div.textContent = `${itemProcessado.nome} (${itemProcessado.duracaoMin} min - ${classificacao.rotulo}) | De R$ ${itemProcessado.preco.toFixed(2)} por R$ ${itemProcessado.valorPromocional.toFixed(2)}`;

  return div;
}

const secaoResultado = document.querySelector("#resultado");

if (secaoResultado !== null && typeof servicosComDesconto !== "undefined") {
  servicosComDesconto.forEach((servico) => {
    const elementoCard = criarCardServicoDOM(servico);
    secaoResultado.append(elementoCard);
  });

  const paragrafoResumo = document.createElement("p");
  paragrafoResumo.classList.add("resumo-destaque");
  paragrafoResumo.textContent = `Resumo: ${servicosLongos.length} serviços exigem mais de 1 hora. Valor total do pacote promocional: R$ ${somaPromocional.toFixed(2)}.`;
  secaoResultado.append(paragrafoResumo);

  const tituloAgendamentos = document.createElement("h3");
  tituloAgendamentos.classList.add("subtitulo-resultado");
  tituloAgendamentos.textContent = "Agendamentos Analisados da Semana";
  secaoResultado.append(tituloAgendamentos);

  agendamentosSemana.forEach((item) => {
    const p = document.createElement("p");
    p.classList.add("item-resultado", "faixa-media");
    p.textContent = `Cliente: ${item.cliente} | Dia: ${item.dia} | Valor: R$ ${item.valor.toFixed(2)}`;
    secaoResultado.append(p);
  });
}

// =========================================================================
// PARTE 3 E 4: AGENDA SEMANAL INTERATIVA + FORMULÁRIO DE PRÉ-AGENDAMENTO
// =========================================================================
const horariosIniciais = [
  { id: 1, dia: "Terça-feira", dataFormatada: "01/12/2026", horario: "09:00", cliente: "", servico: "Alongamento na Tip", profissional: "Andreza", valor: 140.00, reservado: false },
  { id: 2, dia: "Quarta-feira", dataFormatada: "02/12/2026", horario: "14:00", cliente: "", servico: "Esmaltação em Gel", profissional: "Andreza", valor: 70.00, reservado: false },
  { id: 3, dia: "Quinta-feira", dataFormatada: "03/12/2026", horario: "11:00", cliente: "", servico: "Banho de Gel", profissional: "Andreza", valor: 95.00, reservado: false },
  { id: 4, dia: "Sexta-feira", dataFormatada: "04/12/2026", horario: "10:30", cliente: "Carla Mendes", servico: "Manutenção em Gel", profissional: "Andreza", valor: 110.00, reservado: true },
  { id: 5, dia: "Sábado", dataFormatada: "05/12/2026", horario: "15:00", cliente: "", servico: "Combo Mão + Spa dos Pés", profissional: "Andreza", valor: 140.00, reservado: false }
];

let horariosSemanal = [];
try {
  const salvos = JSON.parse(localStorage.getItem("agendaUnificadaBellaNails"));
  horariosSemanal = Array.isArray(salvos) && salvos.length > 0 ? salvos : horariosIniciais;
} catch (erro) {
  horariosSemanal = horariosIniciais;
}

let proximoIdAgenda = horariosSemanal.reduce((maior, item) => Math.max(maior, Number(item.id) || 0), 0) + 1;

function salvarAgendaNoNavegador() {
  localStorage.setItem("agendaUnificadaBellaNails", JSON.stringify(horariosSemanal));
}

const tbodyAgendaSemanal = document.querySelector("#tbody-agenda-semanal");
const selectFiltroDia = document.querySelector("#filtro-dia");
const inputBuscaServico = document.querySelector("#busca-servico");
const paragrafoResumoAgenda = document.querySelector("#resumo-agenda");
const btnToggleNovoHorario = document.querySelector("#btn-adicionar-linha");
const painelNovoHorario = document.querySelector("#painel-novo-horario");
const formularioAgendamento = document.querySelector(".formulario-agendamento");

function obterDiaDaSemana(dataISO) {
  if (!dataISO) return "Terça-feira";
  const dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const dataObj = new Date(`${dataISO}T12:00:00`);
  return dias.at(dataObj.getDay()) || "Terça-feira";
}

function extrairValorDoServico(textoServico) {
  const partes = textoServico.split("R$");
  if (partes.length > 1) {
    const numeroLimpo = partes.at(1).trim().replace(",", ".");
    return Number(numeroLimpo) || 0;
  }
  return 0;
}

function calcularResumoSemanal(listaFiltrada) {
  const total = listaFiltrada.length;
  const disponiveis = listaFiltrada.filter((item) => !item.reservado).length;
  const faturamento = listaFiltrada.reduce((soma, item) => soma + Number(item.valor || 0), 0);
  return { total, disponiveis, faturamento };
}

function atualizarResumoSemanal(listaFiltrada) {
  if (!paragrafoResumoAgenda) return;
  const { total, disponiveis, faturamento } = calcularResumoSemanal(listaFiltrada);
  paragrafoResumoAgenda.textContent = `Exibindo ${total} horário(s) | Vagas disponíveis: ${disponiveis} | Valor total listado: R$ ${faturamento.toFixed(2).replace(".", ",")}`;
}

function criarLinhaAgendaSemanal(item) {
  const tr = document.createElement("tr");
  tr.dataset.id = String(item.id);

  const tdDia = document.createElement("td");
  tdDia.textContent = item.dia;

  const tdData = document.createElement("td");
  tdData.textContent = item.dataFormatada && item.dataFormatada.trim() !== "" ? item.dataFormatada : "A definir";

  const tdHorario = document.createElement("td");
  tdHorario.textContent = item.horario;

  const tdCliente = document.createElement("td");
  tdCliente.textContent = item.cliente && item.cliente.trim() !== "" ? item.cliente : "—";

  const tdServico = document.createElement("td");
  tdServico.textContent = item.servico;

  const tdProfissional = document.createElement("td");
  tdProfissional.textContent = item.profissional;

  const tdValor = document.createElement("td");
  tdValor.textContent = Number(item.valor) > 0 ? `R$ ${Number(item.valor).toFixed(2).replace(".", ",")}` : "A confirmar";

  const tdStatus = document.createElement("td");
  const spanBadge = document.createElement("span");
  spanBadge.className = item.reservado ? "badge ultima-vaga" : "badge disponivel";
  spanBadge.textContent = item.reservado ? "Reservado" : "Disponível";
  tdStatus.append(spanBadge);

  const tdAcoes = document.createElement("td");

  const btnReservar = document.createElement("button");
  btnReservar.type = "button";
  btnReservar.dataset.acao = "alternar-reserva";
  btnReservar.setAttribute("aria-pressed", String(item.reservado));
  btnReservar.textContent = item.reservado ? "Liberar" : "Reservar";

  const btnExcluir = document.createElement("button");
  btnExcluir.type = "button";
  btnExcluir.className = "btn-excluir";
  btnExcluir.dataset.acao = "excluir";
  btnExcluir.title = "Excluir linha";
  btnExcluir.setAttribute("aria-label", `Excluir horário de ${item.servico}`);
  btnExcluir.textContent = "🗑️";

  tdAcoes.append(btnReservar, " ", btnExcluir);
  tr.append(tdDia, tdData, tdHorario, tdCliente, tdServico, tdProfissional, tdValor, tdStatus, tdAcoes);

  return tr;
}

function desenharAgendaSemanal() {
  if (!tbodyAgendaSemanal) return;

  const diaEscolhido = selectFiltroDia ? selectFiltroDia.value : "todos";
  const termoBusca = inputBuscaServico ? inputBuscaServico.value.trim().toLowerCase() : "";

  const listaFiltrada = horariosSemanal.filter((item) => {
    const bateDia = diaEscolhido === "todos" || item.dia === diaEscolhido;
    const textoCompleto = `${item.servico} ${item.cliente || ""}`.toLowerCase();
    const bateBusca = textoCompleto.includes(termoBusca);
    return bateDia && bateBusca;
  });

  const linhas = listaFiltrada.map(criarLinhaAgendaSemanal);
  tbodyAgendaSemanal.replaceChildren(...linhas);
  atualizarResumoSemanal(listaFiltrada);
}

function lidarCliqueAgendaSemanal(evento) {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const linha = botao.closest("tr[data-id]");
  if (!linha) return;

  const id = Number(linha.dataset.id);
  const acao = botao.dataset.acao;

  if (acao === "excluir") {
    const indice = horariosSemanal.findIndex((item) => item.id === id);
    if (indice !== -1) {
      horariosSemanal.splice(indice, 1);
      salvarAgendaNoNavegador();
      desenharAgendaSemanal();
    }
  } else if (acao === "alternar-reserva") {
    const itemEncontrado = horariosSemanal.find((item) => item.id === id);
    if (itemEncontrado) {
      itemEncontrado.reservado = !itemEncontrado.reservado;
      if (!itemEncontrado.reservado) {
        itemEncontrado.cliente = "";
      }
      salvarAgendaNoNavegador();
      desenharAgendaSemanal();
    }
  }
}

function iniciarDelegacaoAgendaSemanal() {
  if (tbodyAgendaSemanal) {
    tbodyAgendaSemanal.addEventListener("click", lidarCliqueAgendaSemanal);
  }
}

function alternarPainelNovoHorario() {
  if (!btnToggleNovoHorario || !painelNovoHorario) return;
  const estaAberto = btnToggleNovoHorario.getAttribute("aria-expanded") === "true";
  const novoEstado = !estaAberto;

  btnToggleNovoHorario.setAttribute("aria-expanded", String(novoEstado));
  painelNovoHorario.hidden = !novoEstado;

  if (novoEstado) {
    document.querySelector("#novo-dia")?.focus();
  }
}

function fecharPainelComEscape(evento) {
  if (
    evento.key === "Escape" &&
    btnToggleNovoHorario &&
    btnToggleNovoHorario.getAttribute("aria-expanded") === "true"
  ) {
    btnToggleNovoHorario.setAttribute("aria-expanded", "false");
    painelNovoHorario.hidden = true;
    btnToggleNovoHorario.focus();
  }
}

function iniciarControlePainelAgenda() {
  if (btnToggleNovoHorario) {
    btnToggleNovoHorario.addEventListener("click", alternarPainelNovoHorario);
  }
  document.addEventListener("keydown", fecharPainelComEscape);
}

function iniciarFiltrosAgendaSemanal() {
  if (selectFiltroDia) {
    selectFiltroDia.addEventListener("change", desenharAgendaSemanal);
  }
  if (inputBuscaServico) {
    inputBuscaServico.addEventListener("input", desenharAgendaSemanal);
  }
}
function salvarNovoHorarioNaTabela() {
  const campoDia = document.querySelector("#novo-dia");
  const campoCliente = document.querySelector("#novo-cliente");
  const campoHorario = document.querySelector("#novo-horario");
  const campoServico = document.querySelector("#novo-servico");
  const campoData = document.querySelector("#novo-data");
  const campoValor = document.querySelector("#novo-valor");

  if (!campoDia || !campoHorario || !campoServico || !campoValor) {
    return;
  }

  const dia = campoDia.value;
  const cliente = campoCliente ? campoCliente.value.trim() : "";
  const horario = campoHorario.value.trim();
  const servico = campoServico.value.trim();
  const data = campoData ? campoData.value : "";
  const dataFormatada = data ? data.split("-").reverse().join("/") : "A definir";
  const valorTexto = campoValor.value.trim().replace(",", ".");
  const valor = valorTexto === "" ? 0 : Number(valorTexto);

  if (!horario || !servico || Number.isNaN(valor)) {
    alert("Por favor, preencha o horário, o serviço e um valor válido.");
    return;
  }

  horariosSemanal.push({
    id: proximoIdAgenda++,
    dia,
    dataFormatada,
    horario,
    cliente,
    servico,
    profissional: "Andreza",
    valor,
    reservado: cliente !== ""
  });

  salvarAgendaNoNavegador();

  if (campoCliente) campoCliente.value = "";
  campoHorario.value = "";
  campoServico.value = "";
  if (campoData) campoData.value = "";
  campoValor.value = "";

  desenharAgendaSemanal();
}

function iniciarFormularioNovoHorario() {
  const btnSalvarHorario = document.querySelector("#btn-salvar-horario");
  if (btnSalvarHorario) {
    btnSalvarHorario.addEventListener("click", salvarNovoHorarioNaTabela);
  }
}

function lidarSolicitacaoAgendamento(evento) {
  evento.preventDefault();

  const nome = document.querySelector("#nome-cliente").value.trim();
  const telefone = document.querySelector("#telefone-cliente").value.trim();
  const data = document.querySelector("#data-agendamento").value;
  const campoHora = document.querySelector("#hora-agendamento");
  const hora = campoHora && campoHora.value ? campoHora.value : "A combinar";

  const selectServico = document.querySelector("#servico-escolhido");
  const servicoTexto = selectServico.options.item(selectServico.selectedIndex).text;

  const dataFormatada = data ? data.split("-").reverse().join("/") : "A definir";
  const diaSemana = obterDiaDaSemana(data);
  const valorEstimado = extrairValorDoServico(servicoTexto);

  horariosSemanal.push({
    id: proximoIdAgenda++,
    dia: diaSemana,
    dataFormatada,
    horario: hora,
    cliente: nome,
    servico: servicoTexto,
    profissional: "Andreza",
    valor: valorEstimado,
    reservado: true
  });

  salvarAgendaNoNavegador();
  desenharAgendaSemanal();
  formularioAgendamento.reset();

  const numeroEstudio = "5583988345583";
  const mensagem = `Olá, Espaço Bella Nails! Gostaria de solicitar um agendamento:\n\n*Nome:* ${nome}\n*WhatsApp:* ${telefone}\n*Serviço:* ${servicoTexto}\n*Data:* ${dataFormatada}\n*Horário:* ${hora}`;
  const urlWhatsApp = `https://wa.me/${numeroEstudio}?text=${encodeURIComponent(mensagem)}`;

  // Dispara abertura segura via link âncora para evitar bloqueio de pop-up
  const linkExterno = document.createElement("a");
  linkExterno.href = urlWhatsApp;
  linkExterno.target = "_blank";
  linkExterno.rel = "noopener noreferrer";
  document.body.append(linkExterno);
  linkExterno.click();
  linkExterno.remove();

  document.querySelector("#agenda")?.scrollIntoView({ behavior: "smooth" });
}

function iniciarFormularioCliente() {
  if (formularioAgendamento) {
    formularioAgendamento.addEventListener("submit", lidarSolicitacaoAgendamento);
  }
}

iniciarDelegacaoAgendaSemanal();
iniciarControlePainelAgenda();
iniciarFiltrosAgendaSemanal();
iniciarFormularioNovoHorario();
iniciarFormularioCliente();
desenharAgendaSemanal();

const btnHamburguer = document.querySelector(".btn-hamburguer");
const menuLista = document.querySelector(".menu-lista");
if (btnHamburguer && menuLista) {
  btnHamburguer.addEventListener("click", () => {
    const aberto = menuLista.classList.toggle("aberto");
    btnHamburguer.setAttribute("aria-expanded", String(aberto));
  });
}
