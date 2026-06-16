import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductShot from '@/components/ProductShot'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import Rating from '@/components/ui/Rating'
import { combos, productById } from '@/data/products'
import { formatBRL, discountPercent } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import { fadeUpItem, viewportOnce } from '@/lib/motion'
import { CheckIcon, PlusIcon, ArrowRight, BoltIcon } from '@/components/icons'

export default function Combos() {
  return (
    <div className="bg-ink-900">
      {/* Cabeçalho */}
      <div className="relative overflow-hidden border-b border-bone-100/[0.07] bg-ink text-bone-50">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C21A18, transparent 70%)' }}
        />
        <div className="container-dux relative py-14 lg:py-20">
          <span className="eyebrow inline-flex items-center gap-2 text-vital">
            <BoltIcon size={14} /> Kits inteligentes
          </span>
          <h1 className="mt-4 max-w-2xl font-display text-display-lg text-bone-50">
            Combos campeões, <span className="text-vital">desconto extra</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-bone-300">
            Combinações pensadas para o seu objetivo — com preço melhor do que comprar separado.
          </p>
        </div>
      </div>

      {/* Lista de combos */}
      <div className="container-dux flex flex-col gap-6 py-14">
        {combos.map((combo, i) => (
          <ComboRow key={combo.id} combo={combo} index={i} />
        ))}
      </div>

      {/* CTA final */}
      <section className="container-dux pb-20">
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-bone-100/[0.07] bg-ink-800 px-8 py-12 text-center">
          <h2 className="font-display text-display-md text-bone-100 text-balance">
            Prefere montar do seu jeito?
          </h2>
          <p className="max-w-md text-muted">
            Explore o catálogo completo e combine os produtos ideais para a sua rotina.
          </p>
          <Button as={Link} to="/produtos" variant="primary" size="lg">
            Ver todos os produtos <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </div>
  )
}

function ComboRow({ combo, index }) {
  const items = combo.itemIds.map((id) => productById[id]).filter(Boolean)
  const discount = discountPercent(combo.price, combo.compareAtPrice)
  const avgRating =
    items.reduce((sum, p) => sum + p.rating, 0) / (items.length || 1)
  const totalReviews = items.reduce((sum, p) => sum + p.reviewCount, 0)

  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function addCombo() {
    items.forEach((p) => {
      addItem({
        id: p.id,
        kind: 'product',
        slug: p.slug,
        name: p.name,
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        line: p.line,
        shape: p.shape,
        weight: p.weight,
        flavor: p.flavors?.[0] || null,
        qty: 1,
      })
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <motion.article
      variants={fadeUpItem}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid items-center gap-8 overflow-hidden rounded-3xl border border-bone-100/[0.07] bg-ink-800 p-6 lg:grid-cols-[1.1fr_1fr] lg:p-8"
    >
      {/* Composição visual */}
      <div
        className="relative flex items-end justify-center gap-2 rounded-2xl py-8"
        style={{ background: `${combo.accent}0F` }}
      >
        <span
          className="absolute left-4 top-4 rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-white"
          style={{ background: combo.accent }}
        >
          {combo.badge}
        </span>
        {items.map((p, idx) => (
          <Link key={p.id} to={`/produto/${p.slug}`} className="block w-1/3">
            <ProductShot
              product={p}
              className={`w-full transition-transform duration-300 hover:scale-105 ${
                idx === 1 && items.length === 3 ? 'h-44' : 'h-36'
              }`}
            />
          </Link>
        ))}
      </div>

      {/* Detalhes */}
      <div>
        {discount > 0 && (
          <Badge tone="sale" className="mb-3">
            Economize {discount}%
          </Badge>
        )}
        <h2 className="font-display text-2xl font-bold text-bone-100">{combo.name}</h2>
        <p className="mt-1 text-muted">{combo.tagline}</p>

        <div className="mt-3">
          <Rating value={Number(avgRating.toFixed(1))} count={totalReviews} size={16} />
        </div>

        {/* Itens incluídos */}
        <ul className="mt-5 flex flex-col gap-2 border-y border-bone-100/[0.07] py-4">
          {items.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2.5 text-bone-100">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-vital text-bone-100">
                  <CheckIcon size={12} />
                </span>
                {p.name}
              </span>
              <span className="spec-readout shrink-0 text-muted">{formatBRL(p.price)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="block text-sm text-muted line-through">
              {formatBRL(combo.compareAtPrice)}
            </span>
            <span className="font-display text-3xl font-bold text-bone-100">
              {formatBRL(combo.price)}
            </span>
            <span className="block spec-readout text-muted">
              ou 3x de {formatBRL(combo.price / 3)}
            </span>
          </div>
          <Button
            onClick={addCombo}
            variant={added ? 'primary' : 'vital'}
            size="lg"
            className="min-w-[12rem]"
          >
            {added ? (
              <>
                <CheckIcon size={19} /> Combo adicionado!
              </>
            ) : (
              <>
                <PlusIcon size={18} /> Adicionar combo
              </>
            )}
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
