# M&D Energia Solar

Site institucional da M&D Energia Solar, agora organizado como uma aplicação React + Vite para facilitar manutenção, evolução e criação de novas páginas.

## Estrutura do projeto

```text
.
├── .agents/skills/          # Skills de refinamento visual instaladas no projeto
├── public/assets/           # Imagens, logo e demais arquivos públicos
├── src/
│   ├── app/                 # Composição da aplicação e roteamento
│   ├── components/          # Layout, navegação e componentes reutilizáveis
│   ├── data/                # Conteúdo estruturado do site
│   ├── lib/                 # Utilitários compartilhados
│   ├── pages/               # Home, soluções, projetos, sobre, contato e simulador
│   └── styles/              # Tokens e estilos globais responsivos
├── index.html               # Entrada do Vite
├── package.json             # Scripts e dependências
└── vite.config.js           # Configuração do Vite
```

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

O site é publicado como uma aplicação React/Vite. O build gera os arquivos otimizados em `dist/`, incluindo as páginas prerenderizadas para SEO.
