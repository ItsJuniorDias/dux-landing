# DUX Human Health — E-commerce (Releitura)

Releitura conceitual do e-commerce da **DUX Human Health**, aplicando os melhores padrões de UX/UI do mercado. Loja de suplementos construída em **React + Vite + Tailwind CSS**, com carrinho persistente, catálogo filtrável, página de produto rica, combos, checkout e um **Design System** vivo.

> ⚠️ Projeto de portfólio / demonstração. Não é afiliado à DUX Human Health. Marcas, produtos e valores são fictícios e servem apenas para ilustrar a interface.

---

## 🚀 Como rodar

Pré-requisitos: **Node.js 18+** e npm.

```bash
# 1. Instalar dependências
npm install

# 2. Ambiente de desenvolvimento (http://localhost:5173)
npm run dev

# 3. Build de produção
npm run build

# 4. Pré-visualizar o build
npm run preview
```

---

## 🧱 Stack

| Camada      | Tecnologia                          |
| ----------- | ----------------------------------- |
| Framework   | React 18                            |
| Build tool  | Vite 5                              |
| Estilo      | Tailwind CSS 3.4 (design tokens)    |
| Roteamento  | React Router 6                      |
| Animações   | Framer Motion 11                    |
| Estado      | Context API + useReducer            |
| Persistência| localStorage (carrinho)             |
| Ícones      | SVG inline próprios (sem deps)      |
| Fontes      | Bricolage Grotesque · Hanken Grotesk · JetBrains Mono |

Sem bibliotecas de UI externas: todos os componentes (botões, badges, cards, drawers, rating, embalagens) são próprios.

---

## ✨ Destaques

- **Embalagens 100% em SVG** — cada produto é desenhado em código e colorido pela sua linha. Zero imagens externas: coesão total, carregamento instantâneo e nitidez em qualquer resolução.
- **Tratamento "certificado de análise"** — dados científicos (pureza, dose, laudo) exibidos em fonte mono com réguas pontilhadas, reforçando o posicionamento de transparência da marca.
- **Carrinho persistente** com drawer lateral, barra de progresso de frete grátis e cálculo de economia.
- **Catálogo filtrável** por linha e faixa de preço, com ordenação e busca (`?q=`).
- **PDP completa** — seletor de sabor, quantidade, ficha técnica, destaques e produtos relacionados.
- **Checkout** em etapas com resumo do pedido, desconto PIX e tela de confirmação.
- **Design System** navegável em `/design-system`.
- **Animações com Framer Motion** — transições entre páginas, reveals on-scroll com stagger, micro-interações de hover/tap, drawer e menu com física de mola, e o carrinho com entrada/saída animada dos itens. Tudo respeita `prefers-reduced-motion`.
- **Acessibilidade**: foco visível, navegação por teclado, `aria-labels`, respeito a `prefers-reduced-motion`.
- **Responsivo** do mobile ao desktop.

---

## 🎬 Animações (Framer Motion)

O movimento é centralizado em dois arquivos para manter consistência:

- **`src/lib/motion.js`** — tokens de movimento: presets de spring, easing (alinhado ao design system), variantes (`fadeUpItem`, `fadeInRight`, etc.), config de viewport e transições de página.
- **`src/components/Motion.jsx`** — componentes reutilizáveis: `Reveal` (revela ao rolar), `Stagger`/`StaggerItem` (entrada escalonada), `FloatLoop` (flutuação contínua).

Padrões aplicados:

| Padrão                          | Onde                                                        |
| ------------------------------- | ----------------------------------------------------------- |
| Transição de página             | `AnimatePresence mode="wait"` no `App.jsx`                   |
| Reveal on-scroll + stagger      | Home, Product (relacionados), Combos, Design System         |
| Hover-lift / tap                | `ProductCard`, `Button`, cards de categoria e combo         |
| Enter/exit com spring           | `CartDrawer`, menu mobile do `Header`                       |
| Layout + saída animada de itens | Itens da sacola (drawer e página `/cart`)                   |
| Re-cascade ao filtrar           | Grade do catálogo (key por assinatura de filtros)           |
| Pop animado                     | Badge de contagem do carrinho, troca de ícone no quick-add  |

> Acessibilidade: o `App` usa `<MotionConfig reducedMotion="user">`, então todas as animações de transform/layout são desativadas automaticamente para quem prefere menos movimento — mantendo apenas fades sutis.

## 📁 Estrutura

```
dux-ecommerce/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Badge.jsx        # Badge, Tag, LinePill
│   │   │   └── Rating.jsx
│   │   ├── AnnouncementBar.jsx  # marquee de avisos
│   │   ├── CartDrawer.jsx       # sacola lateral
│   │   ├── Footer.jsx
│   │   ├── Header.jsx           # nav sticky + busca + menu mobile
│   │   ├── Logo.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductShot.jsx      # embalagem em SVG (assinatura)
│   │   ├── Motion.jsx           # Reveal, Stagger, FloatLoop (Framer Motion)
│   │   └── icons.jsx            # set de ícones SVG
│   ├── context/
│   │   └── CartContext.jsx      # estado do carrinho + localStorage
│   ├── data/
│   │   └── products.js          # catálogo, categorias, combos (mock)
│   ├── lib/
│   │   ├── motion.js            # tokens de movimento (Framer Motion)
│   │   └── utils.js             # cn, formatBRL, etc.
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Catalog.jsx          # PLP (lista de produtos)
│   │   ├── Product.jsx          # PDP (detalhe do produto)
│   │   ├── Combos.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── DesignSystem.jsx
│   ├── App.jsx                  # layout + rotas
│   ├── main.jsx                 # entrada (BrowserRouter)
│   └── index.css                # tokens CSS + camadas Tailwind
├── index.html
├── tailwind.config.js           # design tokens
├── vite.config.js
└── package.json
```

---

## 🗺️ Rotas

| Caminho               | Página                          |
| --------------------- | ------------------------------- |
| `/`                   | Home                            |
| `/produtos`           | Catálogo (com `?q=` para busca) |
| `/categoria/:slug`    | Catálogo filtrado por linha     |
| `/produto/:slug`      | Detalhe do produto              |
| `/combos`             | Combos                          |
| `/cart`               | Sacola                          |
| `/checkout`           | Checkout                        |
| `/design-system`      | Design System                   |
| `/conta`              | Minha conta — Visão geral       |
| `/conta/pedidos`      | Histórico de pedidos            |
| `/conta/assinaturas`  | Assinaturas recorrentes         |
| `/conta/favoritos`    | Produtos favoritos              |
| `/conta/enderecos`    | Endereços de entrega            |
| `/conta/pagamento`    | Formas de pagamento             |
| `/conta/perfil`       | Dados, segurança e preferências |

> A área **Minha conta** (`/conta`) usa um layout com sidebar (abas no mobile) e sub-rotas via `<Outlet />`. O estado é gerenciado pelo `AccountContext` e persistido em `localStorage` (`dux-account-v1`), nos mesmos moldes do carrinho. A "Visão geral" traz um **certificado de vitalidade** — leitura laboratorial (fonte mono + linhas pontilhadas) que conecta a conta à assinatura de laudos da marca.

---

## 🎨 Design System

A paleta e os tokens estão documentados em **[`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md)** e podem ser explorados de forma interativa na rota `/design-system`.
