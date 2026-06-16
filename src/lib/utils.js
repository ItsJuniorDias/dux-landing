// Junta classes condicionalmente, ignorando valores falsy.
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

// Formata valores em Real brasileiro.
export function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

// Calcula percentual de desconto entre preço cheio e preço atual.
export function discountPercent(price, compareAt) {
  if (!compareAt || compareAt <= price) return 0
  return Math.round(((compareAt - price) / compareAt) * 100)
}

// Preço por porção, ajudando o usuário a comparar custo-benefício.
export function pricePerServing(price, servings) {
  if (!servings) return null
  return price / servings
}
