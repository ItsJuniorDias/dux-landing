import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ProductShot from '@/components/ProductShot'
import Button from '@/components/ui/Button'
import { useCart } from '@/context/CartContext'
import { productById } from '@/data/products'
import { formatBRL } from '@/lib/utils'
import { springSoft } from '@/lib/motion'
import {
  PlusIcon,
  MinusIcon,
  TrashIcon,
  TruckIcon,
  CartIcon,
  ArrowRight,
  ShieldIcon,
  CheckIcon,
} from '@/components/icons'

const FREE_SHIPPING = 250

export default function Cart() {
  const { items, subtotal, savings, setQty, removeItem, count, clear } = useCart()

  if (items.length === 0) {
    return (
      <div className="container-dux flex flex-col items-center justify-center py-24 text-center">
        <span className="grid h-24 w-24 place-items-center rounded-full bg-ink-700 text-muted">
          <CartIcon size={38} />
        </span>
        <h1 className="mt-6 font-display text-display-md text-bone-100">Sua sacola está vazia</h1>
        <p className="mt-2 max-w-md text-muted">
          Que tal explorar nossas linhas e encontrar a suplementação ideal para o seu momento?
        </p>
        <Button as={Link} to="/produtos" variant="vital" size="lg" className="mt-8">
          Explorar produtos <ArrowRight size={18} />
        </Button>
      </div>
    )
  }

  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)
  const pixPrice = subtotal * 0.95

  return (
    <div className="bg-ink-900">
      <div className="container-dux py-10 lg:py-14">
        <h1 className="font-display text-display-md text-bone-100">Sua sacola</h1>
        <p className="mt-1.5 text-muted">
          {count} {count === 1 ? 'item' : 'itens'} · revise antes de finalizar
        </p>

        <div className="mt-9 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* Itens */}
          <div>
            {/* Barra de frete grátis */}
            <div className="mb-5 rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-4">
              <div className="flex items-center gap-2 text-sm">
                <TruckIcon size={18} className={remaining === 0 ? 'text-success' : 'text-bone-100'} />
                {remaining === 0 ? (
                  <span className="font-medium text-success">
                    Você conquistou o frete grátis! 🎉
                  </span>
                ) : (
                  <span className="text-bone-100">
                    Faltam <strong className="font-semibold">{formatBRL(remaining)}</strong> para o
                    frete grátis
                  </span>
                )}
              </div>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-ink-600/60">
                <div
                  className="h-full rounded-full bg-vital transition-all duration-500 ease-smooth"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              <AnimatePresence initial={false} mode="popLayout">
                {items.map((item) => {
                  const product = productById[item.id] || item
                  return (
                    <motion.li
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 80, transition: { duration: 0.2 } }}
                      transition={springSoft}
                      className="flex gap-4 rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-4"
                    >
                    <Link
                      to={`/produto/${item.slug}`}
                      className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-ink-800"
                    >
                      <ProductShot product={product} className="h-full w-full" />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/produto/${item.slug}`}
                            className="font-display font-bold leading-tight text-bone-100 hover:text-bone-200"
                          >
                            {item.name}
                          </Link>
                          {item.flavor && (
                            <p className="mt-0.5 text-xs text-muted">{item.flavor}</p>
                          )}
                          {item.weight && (
                            <p className="spec-readout mt-0.5 text-muted">{item.weight}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.key)}
                          className="shrink-0 text-muted transition-colors hover:text-sale"
                          aria-label={`Remover ${item.name}`}
                        >
                          <TrashIcon size={18} />
                        </button>
                      </div>

                      <div className="mt-auto flex items-end justify-between pt-3">
                        <div className="flex items-center rounded-full border border-bone-100/15">
                          <button
                            onClick={() => setQty(item.key, item.qty - 1)}
                            className="grid h-9 w-9 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5 disabled:opacity-30"
                            disabled={item.qty <= 1}
                            aria-label="Diminuir quantidade"
                          >
                            <MinusIcon size={15} />
                          </button>
                          <span className="w-8 text-center font-mono text-sm font-medium">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => setQty(item.key, item.qty + 1)}
                            className="grid h-9 w-9 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5"
                            aria-label="Aumentar quantidade"
                          >
                            <PlusIcon size={15} />
                          </button>
                        </div>

                        <div className="text-right">
                          {item.compareAtPrice && (
                            <span className="block text-xs text-muted line-through">
                              {formatBRL(item.compareAtPrice * item.qty)}
                            </span>
                          )}
                          <span className="font-display text-lg font-bold text-bone-100">
                            {formatBRL(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>

            <div className="mt-5 flex items-center justify-between">
              <Link
                to="/produtos"
                className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-bone-100"
              >
                ← Continuar comprando
              </Link>
              <button
                onClick={clear}
                className="text-sm font-medium text-muted hover:text-sale"
              >
                Esvaziar sacola
              </button>
            </div>
          </div>

          {/* Resumo */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-6">
              <h2 className="font-display text-lg font-bold text-bone-100">Resumo do pedido</h2>

              <dl className="mt-5 flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="font-medium text-bone-100">{formatBRL(subtotal)}</dd>
                </div>
                {savings > 0 && (
                  <div className="flex items-center justify-between text-success">
                    <dt className="flex items-center gap-1.5">
                      <CheckIcon size={14} /> Descontos
                    </dt>
                    <dd className="font-medium">−{formatBRL(savings)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Frete</dt>
                  <dd className="font-medium text-bone-100">
                    {remaining === 0 ? (
                      <span className="text-success">Grátis</span>
                    ) : (
                      'Calculado no checkout'
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-end justify-between border-t border-bone-100/10 pt-4">
                <span className="font-display text-base font-bold text-bone-100">Total</span>
                <div className="text-right">
                  <span className="font-display text-2xl font-bold text-bone-100">
                    {formatBRL(subtotal)}
                  </span>
                  <span className="block spec-readout text-success">
                    {formatBRL(pixPrice)} no PIX
                  </span>
                </div>
              </div>

              <Button
                as={Link}
                to="/checkout"
                variant="vital"
                size="lg"
                className="mt-5 w-full"
              >
                Finalizar compra <ArrowRight size={18} />
              </Button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
                <ShieldIcon size={14} /> Pagamento 100% seguro
              </p>
            </div>

            {/* Selo de pagamento */}
            <div className="mt-4 rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-4">
              <p className="spec-readout text-muted">Formas de pagamento</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {['Visa', 'Master', 'Elo', 'Amex', 'Pix', 'Boleto'].map((m) => (
                  <span
                    key={m}
                    className="rounded-md border border-bone-100/10 bg-ink-800 px-2 py-1 text-[0.7rem] font-medium text-bone-100"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
