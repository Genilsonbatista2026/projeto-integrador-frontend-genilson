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

| Requisito | Arquivo | Localização / Implementação |
| :--- | :--- | :--- |
| Estrutura semântica (`header`, `nav`, `main`, `section`, `footer`) | `index.html` | Estrutura principal da página |
| Formulário com validações (`required`, `for`/`id`, `fieldset`) | `index.html` | Seção `#agendar` (`.formulario-agendamento`) |
| Mídia (`<video>`) e Gráficos (`<svg>` e `<canvas>`) | `index.html` e `js/script.js` | Logo SVG no `<header>`, vídeo tour e `#grafico-atendimentos` |
| Reset CSS e Variáveis `:root` | `css/reset.css` e `css/style.css` | Linhas 1 a 15 (`box-sizing` e `:root`) |
| Navbar Flexbox com `.ativo`, dropdown `:hover` e `sticky` | `css/style.css` | Seletor `#cabecalho-principal`, `.menu-lista` e `.submenu` |
| Grid Layout, `:first-child` e hover com `transform` | `css/style.css` | Classes `.grade-servicos`, `.card` e `.galeria-grid` |
| Lógica (`if/else`, `switch`, `for...of`, `while`) e planejamento | `js/logica.js` | Comentário inicial e Bloco A |
| Funções puras, escopo local e `map` / `filter` / `reduce` | `js/logica.js` | Bloco B (`calcularValorPromocional`, `classificarDuracao`) |
| Manipulação segura do DOM (`createElement` / `textContent`) | `js/script.js` | Funções `criarCardServicoDOM` e `criarLinhaAgendaSemanal` |
| Eventos, delegação, busca (`input`), filtro (`change`) e `aria-live` | `js/script.js` | Funções `lidarCliqueAgendaSemanal`, `iniciarFiltrosAgendaSemanal` e `atualizarResumoSemanal` |

## 👤 Autor
* **Nome:** Genilson Batista
* **RGM:** 50307771
* **Curso:** Superior de Tecnologias em Análise e Desenvolvimento de Sistema (ADS)
