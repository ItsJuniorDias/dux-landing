import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductShot from '@/components/ProductShot'
import ProductCard from '@/components/ProductCard'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import Rating from '@/components/ui/Rating'
import { Reveal, Stagger, StaggerItem, FloatLoop } from '@/components/Motion'
import {
  categories,
  products,
  combos,
  productById,
} from '@/data/products'
import { formatBRL, discountPercent } from '@/lib/utils'
import {
  fadeUpItem,
  fadeInRight,
  staggerContainer,
  EASE,
} from '@/lib/motion'
import {
  ArrowRight,
  FlaskIcon,
  ShieldIcon,
  LeafIcon,
  TruckIcon,
  BoltIcon,
  RepeatIcon,
  CheckIcon,
  StarBurst,
} from '@/components/icons'

const bestSellers = products.filter((p) => p.badges?.includes('Mais vendido'))
const fresh = products.filter((p) => p.badges?.includes('Novo'))

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustStrip />
      <CategoryGrid />
      <BestSellers />
      <ScienceBlock />
      <CombosBlock />
      <ValueProps />
      <NewArrivals />
    </div>
  )
}

/* ----------------------------- Hero ----------------------------- */

function Hero() {
  const hero = productById['whey-conc']
  return (
    <section className="relative overflow-hidden bg-ink-900">
      {/* Brilho de fundo */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #BE391844, transparent 70%)' }}
      />
      <div className="container-dux relative grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        {/* Texto — entra escalonado */}
        <motion.div
          variants={staggerContainer(0.09)}
          initial="hidden"
          animate="show"
        >
          <motion.span
            variants={fadeUpItem}
            className="eyebrow inline-flex items-center gap-2 text-bone-100/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-vital" />
            Ciência · Pureza · Performance
          </motion.span>

          <motion.h1 variants={fadeUpItem} className="mt-5 font-display text-display-xl text-bone-100">
            Saúde poderosa,{' '}
            <span className="relative whitespace-nowrap">
              vida melhor
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: EASE }}
              >
                <motion.path
                  d="M2 9C60 3 120 3 180 6C220 8 260 5 298 4"
                  stroke="#C21A18"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Suplementos formulados com matéria-prima de altíssima pureza e{' '}
            <strong className="font-semibold text-bone-100">laudos publicados</strong>. Sem blends, sem
            promessas vazias — só o que a ciência comprova.
          </motion.p>

          <motion.div variants={fadeUpItem} className="mt-8 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/produtos" variant="primary" size="lg">
              Ver produtos
              <ArrowRight size={18} />
            </Button>
            <Button as={Link} to="/combos" variant="outline" size="lg">
              Montar combo
            </Button>
          </motion.div>

          {/* Prova social */}
          <motion.div
            variants={fadeUpItem}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            <div className="flex items-center gap-2.5">
              <Rating value={4.9} showValue={false} size={16} />
              <span className="text-sm text-muted">
                <strong className="font-semibold text-bone-100">4,9/5</strong> · +18 mil avaliações
              </span>
            </div>
            <div className="hidden h-5 w-px bg-bone-100/12 sm:block" />
            <span className="flex items-center gap-2 text-sm text-muted">
              <FlaskIcon size={17} className="text-bone-100" />
              Testado em laboratório independente
            </span>
          </motion.div>
        </motion.div>

        {/* Produto em destaque */}
        <motion.div variants={fadeInRight} initial="hidden" animate="show" className="relative">
          <div className="relative mx-auto max-w-md">
            {/* Cartão do produto */}
            <div className="relative rounded-[2rem] border border-bone-100/[0.07] bg-ink-800 p-6 shadow-lifted">
              <div className="flex items-center justify-between">
                <Badge tone="vital">Mais vendido</Badge>
                <span className="spec-readout text-muted">REF · WHEY-100</span>
              </div>

              <Link to={`/produto/${hero.slug}`} className="block">
                <ProductShot product={hero} className="mx-auto h-72 w-full" />
              </Link>

              <div className="mt-2">
                <h2 className="font-display text-xl font-bold text-bone-100">{hero.name}</h2>
                <p className="text-sm text-muted">{hero.tagline}</p>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <span className="block text-xs text-muted line-through">
                      {formatBRL(hero.compareAtPrice)}
                    </span>
                    <span className="font-display text-2xl font-bold text-bone-100">
                      {formatBRL(hero.price)}
                    </span>
                  </div>
                  <Button as={Link} to={`/produto/${hero.slug}`} variant="vital" size="md">
                    Comprar
                  </Button>
                </div>
              </div>
            </div>

            {/* Chips científicos flutuantes — assinatura */}
            <FloatLoop
              y={9}
              duration={4.5}
              className="absolute -left-4 top-24 hidden rotate-[-4deg] rounded-xl border border-bone-100/10 bg-ink-800 px-3 py-2 shadow-card sm:block"
            >
              <p className="spec-readout font-semibold text-bone-100">PUREZA · 100%</p>
            </FloatLoop>
            <FloatLoop
              y={11}
              duration={5.2}
              delay={0.6}
              className="absolute -right-5 top-44 hidden rotate-[5deg] rounded-xl border border-bone-100/10 bg-ink px-3 py-2 shadow-card sm:block"
            >
              <p className="spec-readout font-semibold text-vital">24g PROTEÍNA / DOSE</p>
            </FloatLoop>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* -------------------------- Trust strip -------------------------- */

function TrustStrip() {
  const items = [
    { icon: FlaskIcon, label: 'Laudos publicados', sub: 'Pureza comprovada' },
    { icon: TruckIcon, label: 'Frete grátis', sub: 'Acima de R$250' },
    { icon: RepeatIcon, label: 'Assinatura', sub: 'Até 15% OFF' },
    { icon: ShieldIcon, label: 'Compra segura', sub: 'Satisfação garantida' },
  ]
  return (
    <section className="border-y border-bone-100/[0.07] bg-ink-800">
      <Stagger
        as="div"
        stagger={0.08}
        className="container-dux grid grid-cols-2 gap-x-4 gap-y-5 py-6 md:grid-cols-4"
      >
        {items.map((it) => {
          const Icon = it.icon
          return (
            <StaggerItem key={it.label} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-bone-100/[0.06] text-bone-100">
                <Icon size={20} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight text-bone-100">{it.label}</p>
                <p className="text-xs text-muted">{it.sub}</p>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </section>
  )
}

/* ------------------------- Category grid ------------------------- */

function CategoryGrid() {
  return (
    <section className="container-dux py-16 lg:py-20">
      <Reveal className="mb-9 flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Por objetivo</span>
          <h2 className="mt-2 font-display text-display-md text-bone-100">
            Encontre sua linha
          </h2>
        </div>
        <Link
          to="/produtos"
          className="link-underline hidden shrink-0 items-center gap-1.5 text-sm font-medium text-bone-100 sm:inline-flex"
        >
          Ver tudo <ArrowRight size={16} />
        </Link>
      </Reveal>

      <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-4" stagger={0.06}>
        {categories.map((c) => (
          <StaggerItem key={c.key}>
            <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 320, damping: 28 }}>
              <Link
                to={`/categoria/${c.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-5 shadow-soft transition-shadow duration-300 hover:shadow-lifted"
              >
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-15 transition-transform duration-500 group-hover:scale-150"
                  style={{ background: c.accent }}
                />
                <div className="relative">
                  <span
                    className="inline-grid h-10 w-10 place-items-center rounded-xl text-white"
                    style={{ background: c.accent }}
                  >
                    <CategoryGlyph kind={c.key} />
                  </span>
                </div>
                <div className="relative mt-10">
                  <h3 className="font-display text-lg font-bold text-bone-100">{c.label}</h3>
                  <p className="mt-0.5 text-xs leading-snug text-muted">{c.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-bone-100 opacity-0 transition-opacity group-hover:opacity-100">
                    Explorar <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

function CategoryGlyph({ kind }) {
  // Glifos simples por linha (decorativos).
  const common = { size: 19 }
  if (kind === 'protein') return <BoltIcon {...common} />
  if (kind === 'creatine') return <StarBurst {...common} />
  if (kind === 'omega') return <LeafIcon {...common} />
  if (kind === 'collagen') return <SparkGlyph />
  if (kind === 'vitamin') return <FlaskIcon {...common} />
  if (kind === 'preworkout') return <BoltIcon {...common} />
  if (kind === 'wellness') return <LeafIcon {...common} />
  return <FlaskIcon {...common} />
}

function SparkGlyph() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ------------------------- Best sellers ------------------------- */

function BestSellers() {
  return (
    <section className="bg-ink-800 py-16 lg:py-20">
      <div className="container-dux">
        <Reveal className="mb-9 flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow inline-flex items-center gap-2">
              <StarBurst size={14} className="text-star" /> Os queridinhos
            </span>
            <h2 className="mt-2 font-display text-display-md text-bone-100">Mais vendidos</h2>
          </div>
          <Link
            to="/produtos"
            className="link-underline hidden shrink-0 items-center gap-1.5 text-sm font-medium text-bone-100 sm:inline-flex"
          >
            Ver catálogo <ArrowRight size={16} />
          </Link>
        </Reveal>

        <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {bestSellers.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ------------------------- Science block ------------------------- */

function ScienceBlock() {
  const specs = [
    { k: 'Pureza certificada', v: '99,9%' },
    { k: 'Metais pesados', v: 'Indetectável' },
    { k: 'Lote rastreável', v: 'Sim' },
    { k: 'Laudo público', v: 'Disponível' },
  ]
  return (
    <section className="bg-ink py-16 text-bone-50 lg:py-24">
      <div className="container-dux grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow text-vital">Transparência radical</span>
          <h2 className="mt-3 font-display text-display-lg text-bone-50">
            Cada lote vem com{' '}
            <span className="text-vital">certificado de análise</span>.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-bone-300">
            Publicamos os laudos de pureza de cada produto. Você sabe exatamente o que está
            consumindo — porque confiança se constrói com dados, não com marketing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/produtos" variant="vital" size="lg">
              Conhecer os produtos
            </Button>
            <Button as={Link} to="/design-system" variant="light" size="lg">
              Ver o design system
            </Button>
          </div>
        </Reveal>

        {/* Cartão "certificado de análise" — assinatura */}
        <Reveal variants={fadeInRight}>
          <div className="rounded-2xl border border-vital/25 bg-ink-800 p-6 shadow-lifted">
            <div className="flex items-center justify-between border-b border-bone-50/15 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-vital text-bone-100">
                  <FlaskIcon size={18} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-bone-50">
                    Certificado de Análise
                  </p>
                  <p className="spec-readout text-bone-400">DUX · LAB-TESTED</p>
                </div>
              </div>
              <span className="spec-readout rounded-full border border-vital/40 px-2.5 py-1 text-vital">
                APROVADO
              </span>
            </div>

            <Stagger as="dl" stagger={0.1} className="mt-5 flex flex-col gap-3.5">
              {specs.map((s) => (
                <StaggerItem key={s.k} className="flex items-center gap-3">
                  <dt className="spec-readout shrink-0 text-bone-400">{s.k}</dt>
                  <span className="dotted-rule h-px flex-1 text-bone-50/25" />
                  <dd className="spec-readout flex shrink-0 items-center gap-1.5 font-semibold text-bone-50">
                    <CheckIcon size={13} className="text-vital" />
                    {s.v}
                  </dd>
                </StaggerItem>
              ))}
            </Stagger>

            <p className="mt-5 spec-readout text-[0.68rem] leading-relaxed text-bone-400">
              * Documento ilustrativo desta releitura conceitual. Os valores representam o padrão de
              qualidade comunicado pela marca.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* --------------------------- Combos --------------------------- */

function CombosBlock() {
  return (
    <section className="container-dux py-16 lg:py-20">
      <Reveal className="mb-9 flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Compre junto, pague menos</span>
          <h2 className="mt-2 font-display text-display-md text-bone-100">Combos campeões</h2>
        </div>
        <Link
          to="/combos"
          className="link-underline hidden shrink-0 items-center gap-1.5 text-sm font-medium text-bone-100 sm:inline-flex"
        >
          Todos os combos <ArrowRight size={16} />
        </Link>
      </Reveal>

      <Stagger className="grid gap-4 md:grid-cols-3" stagger={0.1}>
        {combos.map((combo) => (
          <ComboCard key={combo.id} combo={combo} />
        ))}
      </Stagger>
    </section>
  )
}

export function ComboCard({ combo }) {
  const items = combo.itemIds.map((id) => productById[id]).filter(Boolean)
  const discount = discountPercent(combo.price, combo.compareAtPrice)
  return (
    <StaggerItem>
      <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 320, damping: 28 }}>
        <Link
          to="/combos"
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-bone-100/[0.07] bg-ink-800 p-5 shadow-soft transition-shadow duration-300 hover:shadow-lifted"
        >
          <div className="flex items-center justify-between">
            <span
              className="rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-white"
              style={{ background: combo.accent }}
            >
              {combo.badge}
            </span>
            {discount > 0 && (
              <span className="spec-readout font-bold text-sale">-{discount}%</span>
            )}
          </div>

          {/* Mini composição de produtos */}
          <div className="my-3 flex items-end justify-center gap-1 rounded-xl bg-ink-800 py-3">
            {items.map((p, idx) => (
              <ProductShot
                key={p.id}
                product={p}
                className={`h-28 ${idx === 1 && items.length === 3 ? 'h-32' : ''} w-1/3`}
              />
            ))}
          </div>

          <h3 className="font-display text-lg font-bold text-bone-100">{combo.name}</h3>
          <p className="mt-0.5 line-clamp-2 text-sm text-muted">{combo.tagline}</p>

          <div className="mt-auto pt-4">
            <span className="block text-xs text-muted line-through">
              {formatBRL(combo.compareAtPrice)}
            </span>
            <div className="flex items-end justify-between">
              <span className="font-display text-xl font-bold text-bone-100">
                {formatBRL(combo.price)}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-bone-100 transition-transform group-hover:translate-x-0.5">
                Ver combo <ArrowRight size={15} />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </StaggerItem>
  )
}

/* ------------------------- Value props ------------------------- */

function ValueProps() {
  const props = [
    {
      icon: FlaskIcon,
      title: 'Formulado com ciência',
      text: 'Dosagens baseadas em evidência e matéria-prima de referência mundial.',
    },
    {
      icon: ShieldIcon,
      title: 'Pureza comprovada',
      text: 'Laudos independentes para você consumir com total segurança.',
    },
    {
      icon: LeafIcon,
      title: 'Sabor de verdade',
      text: 'Sabores desenvolvidos para tornar a rotina algo prazeroso.',
    },
    {
      icon: BoltIcon,
      title: 'Resultado consistente',
      text: 'Qualidade constante lote após lote, do treino à recuperação.',
    },
  ]
  return (
    <section className="bg-ink-800 py-16 lg:py-20">
      <div className="container-dux">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Por que DUX</span>
          <h2 className="mt-2 font-display text-display-md text-bone-100 text-balance">
            Suplementação que respeita o seu corpo
          </h2>
        </Reveal>
        <Stagger className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {props.map((p) => {
            const Icon = p.icon
            return (
              <StaggerItem key={p.title} className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-ink text-vital">
                  <Icon size={24} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-bone-100">{p.title}</h3>
                <p className="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-muted">
                  {p.text}
                </p>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}

/* ------------------------ New arrivals ------------------------ */

function NewArrivals() {
  if (fresh.length === 0) return null
  return (
    <section className="container-dux py-16 lg:py-20">
      <Reveal className="mb-9 flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow inline-flex items-center gap-2">
            <SparkIconInline /> Recém-chegados
          </span>
          <h2 className="mt-2 font-display text-display-md text-bone-100">Novidades</h2>
        </div>
        <Link
          to="/produtos"
          className="link-underline hidden shrink-0 items-center gap-1.5 text-sm font-medium text-bone-100 sm:inline-flex"
        >
          Ver tudo <ArrowRight size={16} />
        </Link>
      </Reveal>
      <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {fresh.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Stagger>
    </section>
  )
}

function SparkIconInline() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2l2.2 6.4L21 10l-6.8 1.6L12 18l-2.2-6.4L3 10l6.8-1.6z"
        fill="#D62D28"
        stroke="none"
        strokeLinejoin="round"
      />
    </svg>
  )
}
