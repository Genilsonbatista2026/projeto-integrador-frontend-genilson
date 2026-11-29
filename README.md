# 💅 Projeto Integrador Front-end — Espaço Bella Nails

Site institucional e catálogo interativo desenvolvido para a disciplina de **Desenvolvimento Front-end para Web**. O objetivo é apresentar os serviços oferecidos pelo estúdio **Espaço Bella Nails**, exibir a tabela de agendamento semanal, facilitar o contato com as clientes e fortalecer a presença digital do negócio.

---

## 🎯 Objetivo
Desenvolver uma página web semântica, acessível e responsiva que organize os serviços, horários e inspirações do **Espaço Bella Nails**, oferecendo uma experiência agradável em dispositivos móveis e desktop e integrando funcionalidades dinâmicas em JavaScript.

---

## ✨ Funcionalidades Implementadas
* **Navegação Responsiva:** Barra de navegação fixa (`position: sticky`) com Flexbox e submenu dropdown para categorias de serviços.
* **Catálogo e Galeria de Inspirações:** Grade responsiva construída com CSS Grid (`repeat(auto-fit, minmax(...))`) e fotos ajustadas com `object-fit: cover`.
* **Tabela de Agendamento Semanal:** Exibição organizada de dias, horários, profissionais, valores e disponibilidade.
* **Formulário com Integração WhatsApp:** Formulário semântico e acessível que envia os dados do pré-agendamento diretamente para o WhatsApp do estúdio.
* **Mídia e Elementos Gráficos:** Logotipo vetorial em SVG inline acessível, vídeo tour com fallback de formatos e gráfico de meta mensal desenhado via `<canvas>` 2D.
* **Análise de Dados em JavaScript:** Scripts puros (`logica.js` e `script.js`) utilizando, condicionais, laços e métodos de array (`map`, `filter`, `reduce`) com renderização dinâmica no DOM.
* **Contato e Localização:** Cards de atendimento e mapa interativo incorporado.

---

## 🛠️ Tecnologias Utilizadas
* **HTML5** (Semântico e Acessível)
* **CSS3** (Variáveis `:root`, Flexbox, Grid, Box Model)
* **JavaScript** (ES6+, Manipulação de DOM e Canvas 2D)
* **Git & GitHub** (Versionamento com Conventional Commits e Pull Requests)

---

## 📂 Estrutura do Projeto

```text
projeto-integrador-frontend-genilson/
├── index.html
├── README.md
├── .gitignore
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   ├── logica.js
│   └── script.js
└── assets/
    └── images/
```

---
## 📸 Capturas de Tela

### Versão Desktop
![Versão Desktop do Espaço Bella Nails](assets/images/print-desktop.png)

### Versão Mobile
![Versão Mobile do Espaço Bella Nails](assets/images/print-mobile.png)

## 💻 Como Executar
1. Clone este repositório:
   ```bash
     git clone https://github.com/Genilsonbatista2026/projeto-integrador-frontend-genilson
   ```
2. Acesse a pasta do projeto e abra o arquivo `index.html` em qualquer navegador moderno (ou utilize a extensão **Live Server** no VS Code).

## 🗺️ Mapa dos Requisitos

| Eixo | Requisito (Seção 2) | Arquivo | Localização / Implementação |
| :--- | :--- | :--- | :--- |
| **2.1 Repositório** | Repositório público e pastas padronizadas | Raiz do projeto | Repositório `projeto-integrador-frontend-genilson`; pastas `css/`, `js/`, `assets/images/` em minúsculas e sem espaços. |
| **2.1 Repositório** | Caminhos relativos e Git (Commits / PRs) | Todo o projeto | Caminhos relativos (ex: `assets/images/image10.jpeg`) sem erro 404; histórico com Conventional Commits (`feat:`, `fix:`, `docs:`) via branches e PRs na `main`. |
| **2.2 HTML** | Estrutura HTML5 e Semântica | `index.html` | `<!DOCTYPE html>`, `lang="pt-BR"`, `<meta viewport>`, `<header id="cabecalho-principal">`, `<nav>`, `<main>` único, `<section>` (`#sobre`, `#agenda`, etc.) e `<footer>`. |
| **2.2 HTML** | Conteúdo básico (Título, Lista, Tabela, Links) | `index.html` | `<h1>` principal, listas `<ul>` de serviços (`.grade-servicos`), tabela `.tabela-agenda` (`#tbody-agenda-semanal`), imagem com `alt` descritivo e link externo com `target="_blank"` e `rel="noopener noreferrer"`. |
| **2.2 HTML** | Formulário validado e acessível | `index.html` | Formulário `.formulario-agendamento` (`#agendar`): `<fieldset>`, `<legend>`, `<label for="...">`, `required`, `pattern`/`min`/`max` e `<button type="submit">`. |
| **2.2 HTML** | Mídia (`<video>`) | `index.html` | Elemento `<video>` com 2+ `<source>`, atributo `poster`, `<track>` e comentário justificando o `preload`. |
| **2.2 HTML** | Elementos Gráficos (`<svg>` e `<canvas>`) | `index.html` / `js/script.js` | Logotipo vetorial em `<svg>` responsivo com `aria-labelledby` no `<header>` e gráfico de meta mensal no `<canvas id="grafico-atendimentos">` (Parte 1 do `script.js`). |
| **2.3 CSS** | Reset e Variáveis CSS | `css/reset.css` / `css/style.css` | `box-sizing: border-box` global no reset; 5+ variáveis de cores, fontes e espaçamentos declaradas em `:root`. |
| **2.3 CSS** | Seletores, Box Model e Estados de Link | `css/style.css` | Classes reutilizáveis (`.secao`, `.card`, `.badge`, `.btn-acao`), IDs (`#cabecalho-principal`, `#servicos`), combinadores, `padding`/`border`/`margin` explícitos e estados `:link`, `:visited`, `:hover`, `:active` na ordem. |
| **2.3 CSS** | Tipografia (`rem`), Tabelas e Listas | `css/style.css` | Fontes em `rem` (com comentário justificativo); estilização de `.tabela-agenda` (`border-collapse`) e listas de serviços. |
| **2.3 CSS** | Navegação Flexbox e Sticky | `css/style.css` | Classe `.navbar` com `display: flex`, `position: sticky`, estado `.ativo`, dropdown (`.item-dropdown` / `.submenu`) via `:hover` e `.btn-hamburguer`. |
| **2.3 CSS** | Galeria em Grid e Responsividade | `css/style.css` | Seção `.grade-servicos` e galeria em CSS Grid, pseudo-classe estrutural, `transform` no `:hover` e `@media` queries para mobile. |
| **2.4 JavaScript** | Lógica e Estruturas de Controle | `js/logica.js` | Arrays de objetos (`servicosComDesconto`, `agendamentosSemana`), `if/else if/else`, `switch`, `for...of`, `while` e comentário de planejamento no topo. |
| **2.4 JavaScript** | Funções, Escopo e Coerção de Tipos | `js/logica.js` / `js/script.js` | Funções `classificarDuracao()`, `obterDiaDaSemana()`, `extrairValorDoServico()` e `calcularResumoSemanal()`; uso de `const`/`let`, escopo local e `Number()`. |
| **2.4 JavaScript** | Manipulação de Arrays e DOM | `js/script.js` | Uso de `.filter()` e `.reduce()` em `calcularResumoSemanal()` e `desenharAgendaSemanal()`; criação segura com `document.createElement()` e `.textContent` em `criarCardServicoDOM()` e `criarLinhaAgendaSemanal()`. |
| **2.4 JavaScript** | Eventos, Filtros e Acessibilidade (`ARIA`) | `js/script.js` | Botões com `aria-pressed` (`btnReservar`) e `aria-expanded` (`#btn-adicionar-linha`), delegação de eventos em `#tbody-agenda-semanal`, filtros `#filtro-dia` (`change`) / `#busca-servico` (`input`) e resumo dinâmico em `#resumo-agenda` (`aria-live="polite"`). |
| **2.4 JavaScript** | Carregamento e Segurança | `index.html` / `js/script.js` | Scripts `logica.js` e `script.js` importados ao final do `<body>` com `defer`, sem uso de `innerHTML` com dados do usuário e console sem erros. |


## 👤 Autor
* **Nome:** Genilson Batista
* **RGM:** 50307771
* **Curso:** Superior de Tecnologias em Análise e Desenvolvimento de Sistema (ADS)
