import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductShot from '@/components/ProductShot'
import ProductCard from '@/components/ProductCard'
import Button from '@/components/ui/Button'
import { Badge, LinePill } from '@/components/ui/Badge'
import Rating from '@/components/ui/Rating'
import { Stagger } from '@/components/Motion'
import { productBySlug, products, categoryByKey } from '@/data/products'
import { formatBRL, discountPercent, pricePerServing } from '@/lib/utils'
import { useCart } from '@/context/CartContext'
import {
  PlusIcon,
  MinusIcon,
  CheckIcon,
  TruckIcon,
  ShieldIcon,
  RepeatIcon,
  FlaskIcon,
  HeartIcon,
  ArrowRight,
  ChevronRight,
} from '@/components/icons'

export default function Product() {
  const { slug } = useParams()
  const product = productBySlug[slug]

  if (!product) return <Navigate to="/produtos" replace />

  const cat = categoryByKey[product.line] || {}
  const discount = discountPercent(product.price, product.compareAtPrice)
  const perServing = pricePerServing(product.price, product.servings)

  const { addItem } = useCart()
  const [flavor, setFlavor] = useState(product.flavors?.[0] || null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [wished, setWished] = useState(false)

  const related = products
    .filter((p) => p.line === product.line && p.id !== product.id)
    .slice(0, 4)
  const fallbackRelated = products.filter((p) => p.id !== product.id).slice(0, 4)
  const relatedList = related.length >= 2 ? related : fallbackRelated

  function add() {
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
      flavor,
      qty,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <div className="bg-ink-900">
      <div className="container-dux py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted">
          <Link to="/" className="hover:text-bone-100">
            Início
          </Link>
          <ChevronRight size={13} />
          <Link to={`/categoria/${cat.slug}`} className="hover:text-bone-100">
            {cat.label}
          </Link>
          <ChevronRight size={13} />
          <span className="truncate text-bone-100">{product.name}</span>
        </nav>
      </div>

      {/* Bloco principal */}
      <div className="container-dux grid gap-10 pb-16 lg:grid-cols-2 lg:gap-14">
        {/* Galeria */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <div className="relative overflow-hidden rounded-3xl border border-bone-100/[0.07] bg-ink-800">
            {discount > 0 && (
              <div className="absolute left-4 top-4 z-10">
                <Badge tone="sale">-{discount}% OFF</Badge>
              </div>
            )}
            <button
              onClick={() => setWished((w) => !w)}
              aria-label={wished ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              aria-pressed={wished}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink-700/70 text-bone-100 backdrop-blur transition-colors hover:bg-ink-700"
            >
              <HeartIcon size={19} filled={wished} className={wished ? 'text-sale' : ''} />
            </button>
            <ProductShot
              product={product}
              className="mx-auto aspect-square w-full max-w-lg p-6"
            />
          </div>

          {/* Mini selos sob a imagem */}
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              { icon: FlaskIcon, label: 'Lab-tested' },
              { icon: ShieldIcon, label: 'Pureza alta' },
              { icon: TruckIcon, label: 'Envio rápido' },
            ].map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.label}
                  className="flex items-center justify-center gap-2 rounded-xl border border-bone-100/[0.07] bg-ink-800 py-2.5 text-xs font-medium text-bone-100"
                >
                  <Icon size={15} /> {s.label}
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Informações + compra */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        >
          <LinePill accent={cat.accent} label={cat.label} />

          <h1 className="mt-3 font-display text-display-md text-bone-100">{product.name}</h1>
          <p className="mt-2 text-lg text-muted">{product.tagline}</p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Rating value={product.rating} count={product.reviewCount} size={17} />
            {product.badges?.slice(0, 2).map((b) => (
              <Badge key={b} tone={b === 'Mais vendido' ? 'vital' : 'bone'}>
                {b}
              </Badge>
            ))}
          </div>

          {/* Preço */}
          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-4xl font-bold text-bone-100">
              {formatBRL(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="pb-1 text-lg text-muted line-through">
                {formatBRL(product.compareAtPrice)}
              </span>
            )}
          </div>
          <p className="mt-1.5 spec-readout text-muted">
            ou 3x de {formatBRL(product.price / 3)} sem juros · PIX{' '}
            <span className="font-semibold text-success">
              {formatBRL(product.price * 0.95)}
            </span>
            {perServing && <> · {formatBRL(perServing)}/porção</>}
          </p>

          {/* Sabores */}
          {product.flavors && (
            <div className="mt-7">
              <div className="mb-2.5 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-bone-100">
                  Sabor: <span className="font-normal text-muted">{flavor}</span>
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.flavors.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFlavor(f)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                      flavor === f
                        ? 'border-bone-100/20 bg-ink text-bone-50'
                        : 'border-bone-100/15 text-bone-100 hover:border-bone-100/40'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantidade + Add */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center justify-between rounded-full border border-bone-100/15 bg-ink-800 px-1.5 sm:w-36">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-11 w-11 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5 disabled:opacity-30"
                disabled={qty <= 1}
                aria-label="Diminuir quantidade"
              >
                <MinusIcon size={17} />
              </button>
              <span className="font-mono text-base font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="grid h-11 w-11 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5"
                aria-label="Aumentar quantidade"
              >
                <PlusIcon size={17} />
              </button>
            </div>

            <Button
              onClick={add}
              variant={added ? 'primary' : 'vital'}
              size="lg"
              className="flex-1"
            >
              {added ? (
                <>
                  <CheckIcon size={19} /> Adicionado!
                </>
              ) : (
                <>Adicionar à sacola · {formatBRL(product.price * qty)}</>
              )}
            </Button>
          </div>

          {/* Garantias rápidas */}
          <ul className="mt-6 flex flex-col gap-2.5 rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-4">
            {[
              { icon: TruckIcon, text: 'Frete grátis acima de R$250 · envio em 24h' },
              { icon: RepeatIcon, text: 'Economize com a assinatura — cancele quando quiser' },
              { icon: ShieldIcon, text: 'Satisfação garantida ou seu dinheiro de volta' },
            ].map((g) => {
              const Icon = g.icon
              return (
                <li key={g.text} className="flex items-center gap-3 text-sm text-bone-100">
                  <Icon size={18} className="shrink-0 text-bone-100" />
                  {g.text}
                </li>
              )
            })}
          </ul>

          {/* Descrição */}
          <div className="mt-8">
            <h3 className="font-display text-lg font-bold text-bone-100">Sobre o produto</h3>
            <p className="mt-2 leading-relaxed text-muted">{product.description}</p>
          </div>

          {/* Destaques */}
          <div className="mt-6">
            <ul className="flex flex-col gap-2.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-bone-100">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-vital text-bone-100">
                    <CheckIcon size={13} />
                  </span>
                  <span className="text-sm leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ficha técnica — assinatura "certificado de análise" */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-bone-100/10 bg-ink p-5 text-bone-50">
            <div className="mb-4 flex items-center gap-2.5 border-b border-bone-50/15 pb-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-vital text-bone-100">
                <FlaskIcon size={16} />
              </span>
              <div>
                <p className="font-display text-sm font-bold">Ficha técnica</p>
                <p className="spec-readout text-bone-400">
                  LOTE · {product.id.toUpperCase()} · {product.weight}
                </p>
              </div>
            </div>
            <dl className="flex flex-col gap-3">
              {product.specs.map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <dt className="spec-readout shrink-0 text-bone-400">{s.label}</dt>
                  <span className="dotted-rule h-px flex-1 text-bone-50/25" />
                  <dd className="spec-readout shrink-0 font-semibold text-bone-50">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>

      {/* Relacionados */}
      <section className="border-t border-bone-100/[0.07] bg-ink-800 py-16">
        <div className="container-dux">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-display-md text-bone-100">Você também vai gostar</h2>
            <Link
              to={`/categoria/${cat.slug}`}
              className="link-underline hidden shrink-0 items-center gap-1.5 text-sm font-medium text-bone-100 sm:inline-flex"
            >
              Ver {cat.label} <ArrowRight size={16} />
            </Link>
          </div>
          <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {relatedList.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  )
}
