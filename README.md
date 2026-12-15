# SaborPro — Braseiro Burger

Aplicativo web de delivery white-label em português do Brasil (Loja do Cliente + Painel do Lojista + Onboarding), construído com **React 19**, **TypeScript**, **Vite 8** e **Tailwind CSS v4**.

## Como abrir ou rodar

### Abrir direto no navegador (sem instalar nada)
Abra o arquivo **`docs/index.html`** diretamente no navegador, ou publique no GitHub Pages escolhendo **Settings → Pages → Branch: `main` → Folder: `/docs`**.

### Rodar em modo desenvolvimento (Vite)
- Pré-requisitos: Node.js 18+ e npm

### Instalação e execução

```bash
npm install
npm run dev
```

O aplicativo ficará disponível em `http://localhost:3000`.

### Scripts disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento na porta `3000`
- `npm run build` — gera o build de produção em `dist/`
- `npm run preview` — pré-visualiza o build de produção
- `npm run lint` — executa a checagem de tipos TypeScript (`tsc --noEmit`)

## Estrutura do projeto

```text
├── design/                 # Protótipos originais exportados do Google Stitch
├── src/
│   ├── components/
│   │   ├── store/          # Loja do cliente (Home, Cardápio, Marmita, Checkout, Confirmação, Estados)
│   │   ├── admin/          # Painel do lojista (Dashboard, Pedidos, Mesas, Estoque, WhatsApp, Pagamentos, Impressora, Personalização, Onboarding)
│   │   └── ui/             # Primitivos de imagem e motion/acessibilidade
│   ├── context/            # Estado global compartilhado entre Loja e Painel
│   ├── data/               # Catálogo, pedidos, mesas e configurações iniciais
│   ├── App.tsx
│   ├── index.css           # Tokens de design e sistema de motion
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Subindo para o GitHub

Dentro da pasta do projeto extraída:

```bash
git init
git add .
git commit -m "feat: SaborPro Braseiro Burger com animações e painel completo"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```
