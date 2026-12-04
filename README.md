# NextQuest — Descobridor Inteligente de Jogos & Gestão de Backlog

O **NextQuest** é uma aplicação web desenvolvida em **React + Vite** para ajudar jogadores a decidir o que jogar a seguir com base na sua **energia mental** e no **tempo disponível**, combinando descoberta dinâmica através da **RAWG Video Games Database API** com um **Cofre pessoal** persistente para organizar o backlog.

---

## Principais Funcionalidades

- **Descoberta Orientada ao Momento do Jogador:** Filtros combináveis por *Energia Mental* (ex: sessão relaxante, ação direta, imersão profunda), *Tempo Disponível* e pesquisa textual por título.
- **Paginação Incremental & Resiliência de Dados:** Carregamento progressivo de resultados (*Carregar Mais Missões*), remoção automática de duplicados entre páginas, bloqueio de conteúdos impróprios e sanitização de sinopses multilíngues.
- **Ficha Técnica Completa (Rota Dinâmica):** Carregamento paralelo dos detalhes do jogo e galeria de screenshots com `Promise.all`, métricas (Metacritic, duração média, classificação etária, plataformas) e controlo direto do estado no Cofre.
- **Meu Cofre (Backlog Persistente):** Gestão de missões por estado (*Por Jogar*, *A Jogar*, *Concluído*), filtro por estado, paginação local de 12 itens por página, dados iniciais de demonstração e persistência via `localStorage`.
- **Design System Nord Frost & Mobile-First:** Interface escura com paleta azul-gelo, estados de carregamento/erro/vazio tratados e navegação totalmente adaptada para desktop e dispositivos móveis.

---

## Arquitetura & Tecnologias

- **Frontend:** React 19, Vite, React Router DOM
- **Comunicação HTTP:** Axios (instância centralizada com interceptação de chave via variáveis de ambiente)
- **Estilização:** CSS Modules + Design Tokens globais (`CSS Custom Properties`)
- **Persistência:** Web Storage API (`localStorage`)

```text
src/
├── components/     # Navbar, FilterPanel, GameGrid, GameCard e seus CSS Modules
├── constants/      # Mapeamento semântico de filtros (Energia Mental e Tempo)
├── data/           # Jogos iniciais de demonstração (seedGames)
├── pages/          # Home, Vault (Meu Cofre), GameDetails e NotFound (404)
├── services/       # Cliente Axios (api.js) e camada de persistência (vaultStorage.js)
├── App.jsx         # Configuração de rotas SPA
└── index.css       # Design System global Nord Frost e reset acessível
```

---

## Como Executar Localmente

1. **Clonar o repositório:**
   `git clone https://github.com/flaviocarvalho1006/nextquest.git`
   `cd nextquest`

2. **Instalar as dependências:**
   `npm install`

3. **Configurar a chave da RAWG API:**
   - Cria uma chave gratuita em [rawg.io/apidocs](https://rawg.io/apidocs).
   - Copia o ficheiro `.env.example` para `.env` e preenche a tua chave: `VITE_RAWG_API_KEY=a_tua_chave_aqui`

4. **Iniciar o servidor de desenvolvimento:**
   `npm run dev`