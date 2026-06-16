import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ProductShot from '@/components/ProductShot'
import Rating from '@/components/ui/Rating'
import { Badge, LinePill } from '@/components/ui/Badge'
import { SectionHeading, EmptyState } from '@/components/account/parts'
import { HeartIcon, PlusIcon, CheckIcon } from '@/components/icons'
import { categoryByKey, productById } from '@/data/products'
import { formatBRL, discountPercent } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import { useAccount } from '@/context/AccountContext'
import { spring } from '@/lib/motion'

export default function Wishlist() {
  const { wishlist, removeWishlist } = useAccount()
  const products = wishlist.map((id) => productById[id]).filter(Boolean)

  return (
    <div>
      <SectionHeading
        eyebrow="Sua curadoria"
        title="Favoritos"
        description="Os produtos que você salvou para depois. Adicione à sacola quando quiser."
      />

      {products.length === 0 ? (
        <EmptyState
          icon={HeartIcon}
          title="Sua lista está vazia"
          description="Toque no coração de qualquer produto para guardá-lo aqui e encontrar com facilidade."
          ctaLabel="Descobrir produtos"
          ctaTo="/produtos"
        />
      ) : (
        <motion.div layout className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {products.map((product) => (
              <WishlistCard key={product.id} product={product} onRemove={removeWishlist} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

function WishlistCard({ product, onRemove }) {
  const { addItem } = useCart()
  const cat = categoryByKey[product.line] || {}
  const discount = discountPercent(product.price, product.compareAtPrice)
  const [added, setAdded] = useState(false)

  function quickAdd(e) {
    e.preventDefault()
    addItem({
      id: product.id,
      kind: 'product',
      slug: product.slug,
      name: product.name,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      line: product.line,
      shape: product.shape,
      weight: product.weight,
      flavor: product.flavors?.[0] || null,
      qty: 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <Link
        to={`/produto/${product.slug}`}
        className="block overflow-hidden rounded-2xl border border-bone-100/[0.07] bg-ink-800 shadow-soft transition-shadow duration-300 hover:border-bone-100/[0.12] hover:shadow-lifted"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
          <div className="absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5">
            {discount > 0 && <Badge tone="sale">-{discount}%</Badge>}
          </div>

          {/* Remover dos favoritos (coração preenchido) */}
          <motion.button
            onClick={(e) => {
              e.preventDefault()
              onRemove(product.id)
            }}
            whileTap={{ scale: 0.8 }}
            aria-label="Remover dos favoritos"
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-700/70 text-sale backdrop-blur transition-colors hover:bg-ink-700"
          >
            <HeartIcon size={17} filled />
          </motion.button>

          <motion.div
            variants={{ hover: { scale: 1.05 } }}
            whileHover="hover"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <ProductShot product={product} className="h-full w-full" />
          </motion.div>
        </div>

        <div className="flex flex-col gap-2 p-4">
          <LinePill accent={cat.accent} label={cat.label} />
          <h3 className="font-display text-[1.05rem] font-bold leading-tight text-bone-100">
            {product.name}
          </h3>
          <Rating value={product.rating} count={product.reviewCount} className="mt-0.5" />

          <div className="mt-2 flex items-end justify-between gap-2">
            <div className="min-w-0">
              {product.compareAtPrice && (
                <span className="block text-xs text-muted line-through">
                  {formatBRL(product.compareAtPrice)}
                </span>
              )}
              <span className="font-display text-xl font-bold text-bone-100">
                {formatBRL(product.price)}
              </span>
            </div>

            <motion.button
              onClick={quickAdd}
              whileTap={{ scale: 0.88 }}
              aria-label={`Adicionar ${product.name} ao carrinho`}
              className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-200 ${
                added ? 'bg-success text-white' : 'bg-ink text-bone-50 hover:bg-vital hover:text-bone-100'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={added ? 'check' : 'plus'}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  {added ? <CheckIcon size={19} /> : <PlusIcon size={19} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
