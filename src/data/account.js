// Dados mock da conta — releitura DUX Human Health.
// Espelha o padrão do catálogo: dados ilustrativos, prontos para popular a UI.
// A persistência real fica no AccountContext (localStorage), igual ao carrinho.

/* --------------------------------- Usuário -------------------------------- */

export const accountUser = {
  firstName: "Marina",
  lastName: "Oliveira",
  name: "Marina Oliveira",
  email: "marina.oliveira@email.com",
  phone: "(12) 99876-5432",
  cpf: "123.456.789-00",
  birthday: "1994-03-21",
  // Data de entrada no programa (usado no "membro desde").
  memberSince: "2023-08-14",
};

/* ------------------------------ DUX Pontos -------------------------------- */
// Programa de fidelidade. Os tiers acumulam pontos a cada compra.

export const loyaltyTiers = [
  { key: "bronze", label: "Bronze", min: 0 },
  { key: "prata", label: "Prata", min: 1000 },
  { key: "ouro", label: "Ouro", min: 2000 },
  { key: "platina", label: "Platina", min: 3500 },
];

export const loyaltyPoints = 1480;

// Resolve o tier atual e o progresso até o próximo, a partir do total de pontos.
export function tierProgress(points = loyaltyPoints) {
  let current = loyaltyTiers[0];
  let next = null;
  for (let i = 0; i < loyaltyTiers.length; i++) {
    if (points >= loyaltyTiers[i].min) {
      current = loyaltyTiers[i];
      next = loyaltyTiers[i + 1] || null;
    }
  }
  if (!next) {
    return { current, next: null, toNext: 0, percent: 100 };
  }
  const band = next.min - current.min;
  const into = points - current.min;
  return {
    current,
    next,
    toNext: next.min - points,
    percent: Math.round((into / band) * 100),
  };
}

/* --------------------------------- Pedidos -------------------------------- */
// status: delivered | shipping | processing | canceled
// Itens referenciam ids reais do catálogo (productById) para render do ProductShot.

export const accountOrders = [
  {
    id: "DUX-204815",
    date: "2026-05-12",
    status: "delivered",
    deliveredAt: "2026-05-16",
    tracking: "BR948210573DX",
    payment: "PIX",
    shipping: 0,
    total: 275.31, // 289.80 − 5% PIX
    items: [
      { id: "whey-conc", name: "Whey Protein Concentrado 100%", flavor: "Caramelo Salgado", qty: 1, price: 159.9 },
      { id: "creatina-mono", name: "Creatina Monohidratada", qty: 1, price: 129.9 },
    ],
  },
  {
    id: "DUX-204062",
    date: "2026-06-03",
    status: "shipping",
    estimate: "2026-06-18",
    tracking: "BR771043998DX",
    payment: "Cartão de crédito",
    shipping: 0,
    total: 339.8,
    items: [
      { id: "whey-iso", name: "Whey Protein Isolado", flavor: "Chocolate Belga", qty: 1, price: 219.9 },
      { id: "omega-3", name: "Ômega 3 TG Concentrado", qty: 1, price: 119.9 },
    ],
  },
  {
    id: "DUX-203540",
    date: "2026-06-14",
    status: "processing",
    estimate: "2026-06-20",
    tracking: null,
    payment: "PIX",
    shipping: 0,
    total: 289.47, // 304.70 − 5% PIX
    items: [
      { id: "colageno", name: "Colágeno Verisol® + Vit C", qty: 1, price: 139.9 },
      { id: "vit-d3k2", name: "Vitamina D3 + K2", qty: 1, price: 74.9 },
      { id: "multi", name: "Multinutrientes", qty: 1, price: 89.9 },
    ],
  },
  {
    id: "DUX-201190",
    date: "2026-03-21",
    status: "canceled",
    tracking: null,
    payment: "Boleto bancário",
    shipping: 24.9,
    total: 174.8,
    items: [
      { id: "pre-treino", name: "Pré-Treino Intenso", flavor: "Frutas Vermelhas", qty: 1, price: 149.9 },
    ],
  },
];

/* ------------------------------ Assinaturas ------------------------------- */
// status: active | paused | canceled — entrega recorrente com 5% de desconto.

export const accountSubscriptions = [
  {
    id: "SUB-7781",
    productId: "whey-conc",
    name: "Whey Protein Concentrado 100%",
    flavor: "Caramelo Salgado",
    everyDays: 30,
    nextDelivery: "2026-06-28",
    price: 151.9, // 159,90 − 5% assinante
    status: "active",
  },
  {
    id: "SUB-7782",
    productId: "creatina-mono",
    name: "Creatina Monohidratada",
    flavor: null,
    everyDays: 60,
    nextDelivery: "2026-07-10",
    price: 123.4, // 129,90 − 5% assinante
    status: "active",
  },
];

/* -------------------------------- Endereços ------------------------------- */

export const accountAddresses = [
  {
    id: "addr-1",
    label: "Casa",
    recipient: "Marina Oliveira",
    cep: "12243-000",
    street: "Rua das Acácias",
    number: "245",
    complement: "Apto 73",
    district: "Jardim Aquarius",
    city: "São José dos Campos",
    uf: "SP",
    phone: "(12) 99876-5432",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Trabalho",
    recipient: "Marina Oliveira",
    cep: "12245-031",
    street: "Av. Cassiano Ricardo",
    number: "601",
    complement: "Sala 12",
    district: "Jardim Aquarius",
    city: "São José dos Campos",
    uf: "SP",
    phone: "(12) 99876-5432",
    isDefault: false,
  },
];

/* ----------------------------- Formas de pagamento ------------------------ */

export const accountCards = [
  {
    id: "card-1",
    brand: "Visa",
    last4: "4821",
    holder: "MARINA OLIVEIRA",
    exp: "08/29",
    isDefault: true,
  },
  {
    id: "card-2",
    brand: "Mastercard",
    last4: "7702",
    holder: "MARINA OLIVEIRA",
    exp: "11/27",
    isDefault: false,
  },
];

/* -------------------------------- Favoritos ------------------------------- */
// Ids do catálogo que a usuária salvou.

export const accountWishlist = ["creatina-creapure", "pre-treino", "omega-3", "sono"];

/* --------------------------------- Helpers -------------------------------- */

// Metadados visuais de status (rótulo + tom), reaproveitados em pedidos e assinaturas.
export const statusMeta = {
  delivered: { label: "Entregue", tone: "success" },
  shipping: { label: "A caminho", tone: "vital" },
  processing: { label: "Em separação", tone: "neutral" },
  canceled: { label: "Cancelado", tone: "muted" },
  active: { label: "Ativa", tone: "success" },
  paused: { label: "Pausada", tone: "neutral" },
};

// Formata "2026-06-14" → "14 jun 2026" (curto) ou "14 de junho de 2026" (longo).
const MONTHS_SHORT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MONTHS_LONG = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

export function formatDate(iso, variant = "short") {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const months = variant === "long" ? MONTHS_LONG : MONTHS_SHORT;
  const month = months[m - 1];
  return variant === "long"
    ? `${d} de ${month} de ${y}`
    : `${String(d).padStart(2, "0")} ${month} ${y}`;
}

// "2023-08-14" → "ago 2023"
export function formatMonthYear(iso) {
  if (!iso) return "";
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS_SHORT[m - 1]} ${y}`;
}
