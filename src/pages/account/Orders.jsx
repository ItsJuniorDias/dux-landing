import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccount } from '@/context/AccountContext'
import { useCart } from '@/context/CartContext'
import { productById } from '@/data/products'
import { formatDate } from '@/data/account'
import { formatBRL } from '@/lib/utils'
import ProductShot from '@/components/ProductShot'
import Button from '@/components/ui/Button'
import { SectionHeading, AccountCard, StatusPill, EmptyState } from '@/components/account/parts'
import {
  PackageIcon,
  TruckIcon,
  RepeatIcon,
  ChevronDown,
  ShieldIcon,
} from '@/components/icons'

export default function Orders() {
  const { orders } = useAccount()

  const sorted = [...orders].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div>
      <SectionHeading
        eyebrow="Histórico"
        title="Seus pedidos"
        description="Acompanhe entregas, rastreie envios e repita uma compra com um toque."
      />

      {sorted.length === 0 ? (
        <EmptyState
          icon={PackageIcon}
          title="Nenhum pedido por aqui"
          description="Quando você fizer sua primeira compra, ela aparece aqui com status e rastreio."
          ctaLabel="Explorar produtos"
          ctaTo="/produtos"
        />
      ) : (
        <div className="flex flex-col gap-4">
          {sorted.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}

function OrderCard({ order }) {
  const [open, setOpen] = useState(order.status === 'shipping')
  const { addItem } = useCart()

  const count = order.items.reduce((s, i) => s + i.qty, 0)

  function reorder() {
    order.items.forEach((item) => {
      const product = productById[item.id]
      addItem({
        id: item.id,
        name: item.name,
        price: product?.price ?? item.price,
        compareAtPrice: product?.compareAtPrice,
        flavor: item.flavor || undefined,
        image: product?.image,
        qty: item.qty,
      })
    })
  }

  return (
    <AccountCard className="overflow-hidden">
      {/* Cabeçalho clicável */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-bone-100/[0.02] sm:px-6"
        aria-expanded={open}
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink-700 text-bone-100">
          <PackageIcon size={20} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-sm font-medium text-bone-100">{order.id}</span>
            <StatusPill status={order.status} />
          </div>
          <p className="mt-0.5 text-xs text-muted">
            {formatDate(order.date, 'long')} · {count} {count === 1 ? 'item' : 'itens'}
          </p>
        </div>

        <div className="hidden text-right sm:block">
          <p className="font-display text-lg font-bold text-bone-50">{formatBRL(order.total)}</p>
        </div>

        <ChevronDown
          size={18}
          className={`shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Corpo expansível */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-bone-100/[0.07] px-5 py-5 sm:px-6">
              {/* Itens */}
              <ul className="flex flex-col gap-4">
                {order.items.map((item) => (
                  <li key={`${item.id}-${item.flavor || ''}`} className="flex items-center gap-3.5">
                    <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg border border-bone-100/10 bg-ink-900">
                      <ProductShot product={productById[item.id] || item} className="h-full w-full" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-bone-100">{item.name}</p>
                      <p className="text-xs text-muted">
                        {item.flavor ? `${item.flavor} · ` : ''}Qtd: {item.qty}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-bone-100">
                      {formatBRL(item.price * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Resumo */}
              <dl className="mt-5 flex flex-col gap-2 border-t border-bone-100/10 pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Pagamento</dt>
                  <dd className="font-medium text-bone-100">{order.payment}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Frete</dt>
                  <dd className={order.shipping === 0 ? 'font-medium text-success' : 'font-medium text-bone-100'}>
                    {order.shipping === 0 ? 'Grátis' : formatBRL(order.shipping)}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <dt className="font-display font-bold text-bone-100">Total</dt>
                  <dd className="font-display text-base font-bold text-bone-50">
                    {formatBRL(order.total)}
                  </dd>
                </div>
              </dl>

              {/* Rastreio / status */}
              {order.status === 'shipping' && order.tracking && (
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-bone-100/[0.07] bg-ink px-4 py-3 text-sm">
                  <TruckIcon size={18} className="text-vital-300" />
                  <span className="text-bone-100">
                    Em trânsito · previsão {formatDate(order.estimate)}
                  </span>
                  <span className="ml-auto font-mono text-xs text-muted">{order.tracking}</span>
                </div>
              )}
              {order.status === 'delivered' && (
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-success/15 bg-success/[0.06] px-4 py-3 text-sm">
                  <ShieldIcon size={18} className="text-success" />
                  <span className="text-bone-100">
                    Entregue em {formatDate(order.deliveredAt, 'long')}
                  </span>
                </div>
              )}
              {order.status === 'processing' && (
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-bone-100/[0.07] bg-ink px-4 py-3 text-sm">
                  <PackageIcon size={18} className="text-bone-200" />
                  <span className="text-bone-100">
                    Em separação · envio previsto até {formatDate(order.estimate)}
                  </span>
                </div>
              )}

              {/* Ações */}
              <div className="mt-5 flex flex-wrap gap-3">
                {order.status !== 'canceled' && (
                  <Button variant="vital" size="sm" onClick={reorder}>
                    <RepeatIcon size={16} /> Comprar novamente
                  </Button>
                )}
                {(order.status === 'shipping' || order.status === 'delivered') && order.tracking && (
                  <Button variant="outline" size="sm">
                    Rastrear pedido
                  </Button>
                )}
                <Button variant="ghost" size="sm">
                  Precisa de ajuda?
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AccountCard>
  )
}
