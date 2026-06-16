# Design System — DUX Human Health (Releitura)

Sistema de design que traduz o posicionamento da marca — **ciência, pureza e vitalidade** — em uma linguagem visual coesa. Inspirado na identidade da DUX Human Health e no seu mote *"Saúde poderosa, vida melhor"*.

Tudo aqui está implementado em `tailwind.config.js` (tokens) e `src/index.css` (variáveis e classes utilitárias), e pode ser explorado ao vivo em `/design-system`.

---

## 1. Conceito

A marca comunica suplementos de **alta pureza com laudos publicados**. O design materializa isso de duas formas de assinatura:

1. **Tratamento "certificado de análise"** — dados técnicos (pureza %, dose, metais pesados) exibidos em fonte monoespaçada com réguas pontilhadas, como num laudo de laboratório.
2. **Embalagens em SVG** — produtos desenhados em código, garantindo coesão total e zero dependência de imagens.

Três pilares estéticos:

- **Blackout, premium** — o preto (`ink`) domina, como na embalagem real do produto.
- **Contraste limpo** — o branco (`bone`) carrega o texto com máxima legibilidade.
- **Energia no ponto certo** — o vermelho DUX (`vital`) e o gradiente "chama" aparecem só onde importa: ações, selos e a assinatura visual.

> A paleta foi extraída **pixel a pixel** do produto real (DUX Whey Protein Concentrado): preto ~57%, branco ~23%, sistema quente (vermelho + laranjas) ~13% — o vermelho/chama é estritamente um **acento**.

---

## 2. Paleta de cores

### Base & neutros (ink = superfícies / bone = texto)

| Token        | Hex       | Uso                                   |
| ------------ | --------- | ------------------------------------- |
| `ink-900`    | `#0B0B0B` | Fundo da página (blackout)            |
| `ink` (DEFAULT) | `#100F0F` | Seções (footer, barra, ficha técnica) |
| `ink-800`    | `#181616` | Cards e superfícies elevadas          |
| `ink-700`    | `#221F1F` | Chips / hover / elevado               |
| `ink-600`    | `#322E2E` | Trilhas e bordas fortes               |
| `ink-500`    | `#4D4C4C` | Grafite                               |
| `bone-50`    | `#FCFBF9` | Branco de ênfase (títulos)            |
| `bone-100`   | `#ECEAE6` | Texto primário (corpo)                |
| `bone-200`   | `#C9C6C4` | Texto secundário forte                |
| `muted`      | `#928D8B` | Texto secundário (cinza da marca)     |

> Bordas e divisores no escuro usam branco com baixa opacidade (ex.: `border-bone-100/[0.07]`).

### Acento de assinatura — vermelho DUX

| Token        | Hex       | Uso                                   |
| ------------ | --------- | ------------------------------------- |
| `vital` / `vital-500` | `#C21A18` | **Acento principal** — CTAs, selos, links |
| `vital-400`  | `#D62D28` | Hover                                 |
| `vital-600`  | `#A61613` | Vermelho exato dos selos do produto   |
| `vital-700`  | `#8E0C15` | Pressionado / profundo                |

### Gradiente "chama" (assinatura — o raio do rótulo)

| Token            | Hex       |
| ---------------- | --------- |
| `flame-amber`    | `#D27B3D` |
| `flame-orange`   | `#CF6236` |
| `flame-redorange`| `#BE3918` |
| `flame-red`      | `#A71013` |

Aplicado no `ProductShot` (raio na embalagem) e em brilhos de hero.

### Funcionais (ajustados para o dark)

| Token        | Hex       | Uso                                   |
| ------------ | --------- | ------------------------------------- |
| `sale`       | `#E2552F` | Preços promocionais, descontos        |
| `success`    | `#34C27D` | Confirmações, frete grátis, PIX       |
| `star`       | `#F2B33D` | Estrelas de avaliação                 |

### Cores por linha de produto

Cada categoria tem um acento próprio (clareado para legibilidade no fundo preto), usado em dots, tiles e pills:

| Linha        | Hex       |
| ------------ | --------- |
| Proteínas    | `#3FA06B` |
| Creatinas    | `#3FA0DA` |
| Ômega 3      | `#EAB14C` |
| Colágenos    | `#E883A4` |
| Vitaminas    | `#F18A50` |
| Pré-treino   | `#B6D84A` |
| Corpo & Mente| `#8FB7A0` |
| Snacks       | `#D2924F` |

---

## 3. Tipografia

Três famílias (via Google Fonts), cada uma com um papel claro:

| Família               | Papel                        | Token Tailwind |
| --------------------- | ---------------------------- | -------------- |
| **Bricolage Grotesque** | Títulos e display          | `font-display` |
| **Hanken Grotesk**    | Corpo de texto e interface   | `font-sans`    |
| **JetBrains Mono**    | Dados científicos (assinatura) | `font-mono`  |

### Escala display (responsiva, com `clamp`)

| Token             | Tamanho (clamp)              | Uso                   |
| ----------------- | ---------------------------- | --------------------- |
| `text-display-2xl`| `3rem → 5.25rem`             | Heros máximos         |
| `text-display-xl` | `2.5rem → 4rem`             | Hero da home          |
| `text-display-lg` | `2rem → 3rem`               | Títulos de seção dark |
| `text-display-md` | `1.5rem → 2.125rem`         | Títulos de seção      |

Leading apertado e *letter-spacing* negativo dão o tom moderno e confiante aos títulos.

### Eyebrow (assinatura)

Classe `.eyebrow`: mono, caixa alta, *tracking* largo (`0.18em`), cor `muted`. Usada como rótulo acima dos títulos — reforça o tom "técnico".

---

## 4. Tokens de forma

### Raio de borda

Cantos generosos para uma sensação acolhedora e premium.

| Token         | Valor     | Uso             |
| ------------- | --------- | --------------- |
| `rounded-xl`  | `1.375rem`| Inputs, chips   |
| `rounded-2xl` | `1.75rem` | Cards           |
| `rounded-3xl` | `2.25rem` | Blocos grandes  |
| `rounded-full`| —         | Botões (pílula), badges |

### Sombras (profundas)

Sombras em preto, com profundidade reforçada para dar lift e separação no fundo blackout.

| Token           | Uso                         |
| --------------- | --------------------------- |
| `shadow-soft`   | Elevação sutil              |
| `shadow-card`   | Cards                       |
| `shadow-lifted` | Hover / drawers / destaque  |
| `shadow-pop`    | Borda inferior sólida (ink) |

---

## 5. Movimento

Animações curtas com easing suave (`cubic-bezier(0.16, 1, 0.3, 1)`):

| Token                    | Uso                          |
| ------------------------ | ---------------------------- |
| `animate-fade-up`        | Entrada de cards e seções    |
| `animate-scale-in`       | Destaques (ex.: hero)        |
| `animate-slide-in-right` | Drawers (menu, sacola)       |
| `animate-marquee`        | Barra de avisos              |

> Tudo é desativado automaticamente quando o usuário tem `prefers-reduced-motion: reduce`.

---

## 6. Componentes

Implementados em `src/components/` e `src/components/ui/`.

### Button (`ui/Button.jsx`)
Formato pílula. Variantes: `primary` (claro de alto contraste), `vital` (CTA vermelho), `outline`, `ghost`, `light`, `danger`. Tamanhos: `sm`, `md`, `lg`, `icon`. Aceita prop `as` (ex.: renderizar como `Link`). Foco visível com anel vermelho.

### Badge / Tag / LinePill (`ui/Badge.jsx`)
- **Badge** — selo de status (`ink`, `vital`, `sale`, `success`, `bone`, `outline`, `light`).
- **Tag** — chip de filtro com estado ativo.
- **LinePill** — eyebrow colorido com o acento da linha do produto.

### Rating (`ui/Rating.jsx`)
Estrelas com preenchimento fracionário, valor numérico em mono e contagem de avaliações.

### ProductShot (`ProductShot.jsx`) — assinatura
Gera a embalagem do produto inteiramente em **SVG**, em **blackout** fiel ao produto real: corpo preto, wordmark **DUX** em branco, o **raio "chama"** (gradiente âmbar→vermelho) e um filete fino na cor da linha. Quatro formas: `pouch` (sachê), `jar` (pote), `bottle` (frasco), `box` (caixa).

### ProductCard (`ProductCard.jsx`)
Card de produto com badge de desconto, wishlist, rating, preço (com parcelamento) e *quick-add* ao carrinho. *Quick-add* fica vermelho no hover.

### Spec readout — assinatura
Padrão visual (não é um componente único, e sim um tratamento) para fichas técnicas: fundo ink levemente elevado, dados em mono, réguas pontilhadas (`.dotted-rule`) e checks em vermelho. Aparece na home, na PDP e no design system.

---

## 7. Classes utilitárias próprias

Definidas em `src/index.css`:

| Classe            | Função                                            |
| ----------------- | ------------------------------------------------- |
| `.container-dux`  | Container central com paddings responsivos        |
| `.eyebrow`        | Rótulo mono em caixa alta (assinatura)            |
| `.spec-readout`   | Texto mono compacto para dados                    |
| `.dotted-rule`    | Régua pontilhada estilo laudo                     |
| `.link-underline` | Sublinhado animado em links                       |
| `.text-balance`   | `text-wrap: balance` para títulos                 |
| `.no-scrollbar`   | Oculta a scrollbar (carrosséis de chips)          |

---

## 8. Acessibilidade

- Foco visível e consistente (`:focus-visible` com anel) em todos os elementos interativos.
- `aria-label` em botões de ícone e regiões de navegação.
- Contraste alto entre ink/bone e nos textos sobre fundos escuros.
- Navegação por teclado nos drawers (incl. fechar com `ESC` na sacola).
- Movimento reduzido respeitado globalmente.

---

*Documento da releitura conceitual DUX Human Health. Cores e tokens inspirados na identidade da marca; valores e produtos são ilustrativos.*
