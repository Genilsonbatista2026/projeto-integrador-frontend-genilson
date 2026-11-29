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

| Eixo / Subitem (Seção 2) | Arquivo | Localização / Implementação |
| :--- | :--- | :--- |
| **2.1 - Estrutura e Repositório** | Raiz do projeto / GitHub | Repositório público `projeto-integrador-frontend-[seunome]`, pastas minúsculas/sem espaços, caminhos relativos sem 404, Conventional Commits e `README.md`. |
| **2.2 - HTML Semântico e Mídia** | `index.html` | Estrutura HTML5 válida, tags semânticas (`header`, `nav`, `main`, `section`, `footer`), formulário validado, `<video>` com fontes múltiplas, logo em `<svg>` e gráfico `<canvas>`. |
| **2.3 - Estilização e CSS** | `css/reset.css` / `css/style.css` | Reset CSS, variáveis no `:root`, classes reutilizáveis, IDs, box model, 4 estados de link, tabelas/listas estilizadas, unidades `rem`, navegação com Flexbox/Sticky, Grid e responsividade mobile. |
| **2.4 - Lógica e JavaScript** | `js/logica.js` / `js/script.js` | Estruturas de controle, arrays, manipulação com `map`/`filter`/`reduce`, criação segura de DOM, eventos com acessibilidade (`ARIA`), scripts com `defer` e console sem erros. |


## 👤 Autor
* **Nome:** Genilson Batista
* **RGM:** 50307771
* **Curso:** Superior de Tecnologias em Análise e Desenvolvimento de Sistema (ADS)
