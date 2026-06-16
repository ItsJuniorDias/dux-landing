import { useMemo, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'
import Button from '@/components/ui/Button'
import { Tag } from '@/components/ui/Badge'
import { Stagger } from '@/components/Motion'
import { categories, categoryByKey, products } from '@/data/products'
import { FilterIcon, CloseIcon, ChevronDown, SearchIcon } from '@/components/icons'

const SORTS = [
  { key: 'relevance', label: 'Mais relevantes' },
  { key: 'best', label: 'Mais vendidos' },
  { key: 'price-asc', label: 'Menor preço' },
  { key: 'price-desc', label: 'Maior preço' },
  { key: 'rating', label: 'Melhor avaliados' },
]

const PRICE_BANDS = [
  { key: 'all', label: 'Todos os preços', test: () => true },
  { key: 'lt80', label: 'Até R$80', test: (p) => p.price < 80 },
  { key: '80-150', label: 'R$80 – R$150', test: (p) => p.price >= 80 && p.price <= 150 },
  { key: 'gt150', label: 'Acima de R$150', test: (p) => p.price > 150 },
]

export default function Catalog() {
  const { slug } = useParams()
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') || '').trim()

  const activeCategory = slug ? categories.find((c) => c.slug === slug) : null

  const [lineFilter, setLineFilter] = useState(activeCategory ? activeCategory.key : 'all')
  const [priceBand, setPriceBand] = useState('all')
  const [sort, setSort] = useState('relevance')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // Se a rota mudar de categoria, reflete no filtro de linha.
  const effectiveLine = activeCategory ? activeCategory.key : lineFilter

  const filtered = useMemo(() => {
    let list = products.slice()

    if (activeCategory) {
      list = list.filter((p) => p.line === activeCategory.key)
    } else if (lineFilter !== 'all') {
      list = list.filter((p) => p.line === lineFilter)
    }

    if (query) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          (categoryByKey[p.line]?.label || '').toLowerCase().includes(q) ||
          p.badges?.some((b) => b.toLowerCase().includes(q)),
      )
    }

    const band = PRICE_BANDS.find((b) => b.key === priceBand)
    if (band) list = list.filter(band.test)

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'best':
        list.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      default:
        break
    }

    return list
  }, [activeCategory, lineFilter, priceBand, sort, query])

  const heading = activeCategory
    ? activeCategory.label
    : query
      ? `Resultados para "${query}"`
      : 'Linha completa'

  const sub = activeCategory
    ? activeCategory.blurb
    : query
      ? `${filtered.length} ${filtered.length === 1 ? 'produto encontrado' : 'produtos encontrados'}`
      : 'Toda a suplementação DUX, com pureza comprovada.'

  function clearFilters() {
    setLineFilter('all')
    setPriceBand('all')
  }

  return (
    <div className="bg-ink-900">
      {/* Cabeçalho */}
      <div className="border-b border-bone-100/[0.07] bg-ink-800">
        <div className="container-dux py-10 lg:py-12">
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-bone-100">
              Início
            </Link>
            <span>/</span>
            <Link to="/produtos" className="hover:text-bone-100">
              Produtos
            </Link>
            {activeCategory && (
              <>
                <span>/</span>
                <span className="text-bone-100">{activeCategory.label}</span>
              </>
            )}
          </nav>
          <h1 className="font-display text-display-md text-bone-100">{heading}</h1>
          <p className="mt-2 max-w-xl text-muted">{sub}</p>

          {/* Chips de categoria (atalho) */}
          {!activeCategory && (
            <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
              <Tag active={lineFilter === 'all'} onClick={() => setLineFilter('all')}>
                Todas
              </Tag>
              {categories.map((c) => (
                <Tag
                  key={c.key}
                  active={lineFilter === c.key}
                  onClick={() => setLineFilter(c.key)}
                  className="whitespace-nowrap"
                >
                  {c.label}
                </Tag>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="container-dux flex gap-8 py-10">
        {/* Sidebar de filtros (desktop) */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-28">
            <FilterPanel
              effectiveLine={effectiveLine}
              lockLine={!!activeCategory}
              setLineFilter={setLineFilter}
              priceBand={priceBand}
              setPriceBand={setPriceBand}
              onClear={clearFilters}
            />
          </div>
        </aside>

        {/* Conteúdo */}
        <div className="min-w-0 flex-1">
          {/* Barra de controle */}
          <div className="mb-6 flex items-center justify-between gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-bone-100/15 px-4 py-2 text-sm font-medium text-bone-100 lg:hidden"
            >
              <FilterIcon size={16} /> Filtros
            </button>
            <p className="hidden text-sm text-muted lg:block">
              {filtered.length} {filtered.length === 1 ? 'produto' : 'produtos'}
            </p>

            <label className="relative inline-flex items-center">
              <span className="sr-only">Ordenar por</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none rounded-full border border-bone-100/15 bg-ink-800 py-2 pl-4 pr-10 text-sm font-medium text-bone-100 focus:border-bone-100/40 focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3.5 text-muted"
              />
            </label>
          </div>

          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <EmptyState />
              </motion.div>
            ) : (
              <Stagger
                key={`${effectiveLine}-${priceBand}-${sort}-${query}`}
                stagger={0.05}
                amount={0.01}
                className="grid grid-cols-2 gap-4 lg:grid-cols-3"
              >
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </Stagger>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filtros mobile (drawer) */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40 animate-fade-in"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-ink-900 p-6 shadow-lifted animate-fade-up">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filtros</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full hover:bg-bone-100/5"
                aria-label="Fechar filtros"
              >
                <CloseIcon />
              </button>
            </div>
            <FilterPanel
              effectiveLine={effectiveLine}
              lockLine={!!activeCategory}
              setLineFilter={setLineFilter}
              priceBand={priceBand}
              setPriceBand={setPriceBand}
              onClear={clearFilters}
            />
            <Button
              variant="primary"
              size="lg"
              className="mt-6 w-full"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Ver {filtered.length} produtos
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function FilterPanel({
  effectiveLine,
  lockLine,
  setLineFilter,
  priceBand,
  setPriceBand,
  onClear,
}) {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="eyebrow">Linha</h3>
          {!lockLine && (
            <button
              onClick={onClear}
              className="text-xs font-medium text-muted hover:text-bone-100"
            >
              Limpar
            </button>
          )}
        </div>
        <div className="flex flex-col gap-1">
          {!lockLine && (
            <FilterRow
              label="Todas as linhas"
              active={effectiveLine === 'all'}
              onClick={() => setLineFilter('all')}
            />
          )}
          {categories.map((c) => (
            <FilterRow
              key={c.key}
              label={c.label}
              accent={c.accent}
              active={effectiveLine === c.key}
              disabled={lockLine && effectiveLine !== c.key}
              onClick={() => !lockLine && setLineFilter(c.key)}
            />
          ))}
        </div>
        {lockLine && (
          <Link
            to="/produtos"
            className="mt-3 inline-block text-xs font-medium text-bone-100 underline-offset-2 hover:underline"
          >
            ← Ver todas as linhas
          </Link>
        )}
      </div>

      <div>
        <h3 className="eyebrow mb-3">Preço</h3>
        <div className="flex flex-col gap-1">
          {PRICE_BANDS.map((b) => (
            <FilterRow
              key={b.key}
              label={b.label}
              active={priceBand === b.key}
              onClick={() => setPriceBand(b.key)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function FilterRow({ label, accent, active, disabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
        active
          ? 'bg-ink text-bone-50'
          : disabled
            ? 'cursor-not-allowed text-muted/40'
            : 'text-bone-100 hover:bg-bone-100/5'
      }`}
    >
      {accent && (
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ background: active ? '#C21A18' : accent }}
        />
      )}
      {label}
    </button>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-bone-100/15 bg-ink-800 px-8 py-20 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-ink-700 text-muted">
        <SearchIcon size={26} />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-bone-100">Nada por aqui</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted">
        Não encontramos produtos com esses filtros. Tente ajustar a busca ou explorar outra linha.
      </p>
      <Button as={Link} to="/produtos" variant="outline" size="md" className="mt-6">
        Limpar filtros
      </Button>
    </div>
  )
}
