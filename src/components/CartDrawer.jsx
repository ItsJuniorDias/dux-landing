import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import ProductShot from '@/components/ProductShot'
import Button from '@/components/ui/Button'
import { productById } from '@/data/products'
import { formatBRL } from '@/lib/utils'
import { springSoft } from '@/lib/motion'
import { CloseIcon, PlusIcon, MinusIcon, TrashIcon, TruckIcon, CartIcon, CheckIcon } from '@/components/icons'

const FREE_SHIPPING = 250

export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, savings, setQty, removeItem, count } = useCart()

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Fecha no ESC.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeCart()
    if (isOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ink-900 shadow-lifted"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={springSoft}
          >
            {/* Cabeçalho */}
            <div className="flex items-center justify-between border-b border-bone-100/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <CartIcon size={20} />
                <h2 className="font-display text-lg font-bold">Sua sacola</h2>
                <span className="font-mono text-xs text-muted">
                  ({count} {count === 1 ? 'item' : 'itens'})
                </span>
              </div>
              <motion.button
                onClick={closeCart}
                whileTap={{ scale: 0.85 }}
                className="grid h-10 w-10 place-items-center rounded-full hover:bg-bone-100/5"
                aria-label="Fechar sacola"
              >
                <CloseIcon />
              </motion.button>
            </div>

            {items.length === 0 ? (
              <EmptyCart onClose={closeCart} />
            ) : (
              <>
                {/* Barra de frete grátis */}
                <div className="border-b border-bone-100/10 bg-ink-700/40 px-5 py-3.5">
                  <div className="flex items-center gap-2 text-sm">
                    <TruckIcon size={17} className={remaining === 0 ? 'text-success' : 'text-bone-100'} />
                    {remaining === 0 ? (
                      <span className="font-medium text-success">
                        Você ganhou frete grátis!
                      </span>
                    ) : (
                      <span className="text-bone-100">
                        Faltam <strong className="font-semibold">{formatBRL(remaining)}</strong> para o
                        frete grátis
                      </span>
                    )}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-600/60">
                    <motion.div
                      className="h-full rounded-full bg-vital"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={springSoft}
                    />
                  </div>
                </div>

                {/* Itens */}
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <ul className="flex flex-col divide-y divide-bone-100/10">
                    <AnimatePresence initial={false} mode="popLayout">
                      {items.map((item) => {
                        const product = productById[item.id] || item
                        return (
                          <motion.li
                            key={item.key}
                            layout
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, x: 60 }}
                            transition={springSoft}
                            className="flex gap-3 py-4 first:pt-0"
                          >
                            <Link
                              to={`/produto/${item.slug}`}
                              onClick={closeCart}
                              className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-ink-800"
                            >
                              <ProductShot product={product} className="h-full w-full" />
                            </Link>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  to={`/produto/${item.slug}`}
                                  onClick={closeCart}
                                  className="font-display text-sm font-bold leading-tight text-bone-100 hover:text-bone-200"
                                >
                                  {item.name}
                                </Link>
                                <motion.button
                                  onClick={() => removeItem(item.key)}
                                  whileTap={{ scale: 0.8 }}
                                  className="shrink-0 text-muted transition-colors hover:text-sale"
                                  aria-label={`Remover ${item.name}`}
                                >
                                  <TrashIcon size={17} />
                                </motion.button>
                              </div>

                              {item.flavor && (
                                <p className="mt-0.5 text-xs text-muted">{item.flavor}</p>
                              )}

                              <div className="mt-2 flex items-center justify-between">
                                {/* Stepper */}
                                <div className="flex items-center rounded-full border border-bone-100/15">
                                  <motion.button
                                    onClick={() => setQty(item.key, item.qty - 1)}
                                    whileTap={{ scale: 0.85 }}
                                    className="grid h-8 w-8 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5 disabled:opacity-30"
                                    disabled={item.qty <= 1}
                                    aria-label="Diminuir quantidade"
                                  >
                                    <MinusIcon size={15} />
                                  </motion.button>
                                  <span className="w-7 text-center font-mono text-sm font-medium">
                                    {item.qty}
                                  </span>
                                  <motion.button
                                    onClick={() => setQty(item.key, item.qty + 1)}
                                    whileTap={{ scale: 0.85 }}
                                    className="grid h-8 w-8 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5"
                                    aria-label="Aumentar quantidade"
                                  >
                                    <PlusIcon size={15} />
                                  </motion.button>
                                </div>

                                <div className="text-right">
                                  {item.compareAtPrice && (
                                    <span className="block text-xs text-muted line-through">
                                      {formatBRL(item.compareAtPrice * item.qty)}
                                    </span>
                                  )}
                                  <span className="font-display font-bold text-bone-100">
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
                </div>

                {/* Rodapé */}
                <div className="border-t border-bone-100/10 bg-ink-700/50 px-5 py-4">
                  <AnimatePresence>
                    {savings > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-1.5 flex items-center justify-between overflow-hidden text-sm"
                      >
                        <span className="flex items-center gap-1.5 text-success">
                          <CheckIcon size={15} /> Você está economizando
                        </span>
                        <span className="font-semibold text-success">{formatBRL(savings)}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="mb-3 flex items-end justify-between">
                    <span className="text-sm text-muted">Subtotal</span>
                    <motion.span
                      key={subtotal}
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={springSoft}
                      className="font-display text-2xl font-bold text-bone-100"
                    >
                      {formatBRL(subtotal)}
                    </motion.span>
                  </div>
                  <Button as={Link} to="/checkout" onClick={closeCart} variant="vital" size="lg" className="w-full">
                    Finalizar compra
                  </Button>
                  <button
                    onClick={closeCart}
                    className="mt-2 w-full py-2 text-center text-sm font-medium text-muted hover:text-bone-100"
                  >
                    Continuar comprando
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

function EmptyCart({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="flex flex-1 flex-col items-center justify-center px-8 text-center"
    >
      <div className="grid h-20 w-20 place-items-center rounded-full bg-ink-700">
        <CartIcon size={32} className="text-muted" />
      </div>
      <h3 className="mt-5 font-display text-xl font-bold">Sua sacola está vazia</h3>
      <p className="mt-1.5 text-sm text-muted">
        Explore nossas linhas e encontre a suplementação ideal para o seu momento.
      </p>
      <Button as={Link} to="/produtos" onClick={onClose} variant="primary" size="lg" className="mt-6">
        Ver produtos
      </Button>
    </motion.div>
  )
}
