import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '@/components/Logo'
import { useCart } from '@/context/CartContext'
import { categories } from '@/data/products'
import { springSoft, springSnappy } from '@/lib/motion'
import {
  SearchIcon,
  CartIcon,
  UserIcon,
  HeartIcon,
  MenuIcon,
  CloseIcon,
} from '@/components/icons'

const navLinks = [
  { label: 'Linha completa', to: '/produtos' },
  { label: 'Proteínas', to: '/categoria/proteinas' },
  { label: 'Creatinas', to: '/categoria/creatinas' },
  { label: 'Vitaminas', to: '/categoria/vitaminas' },
  { label: 'Combos', to: '/combos' },
  { label: 'Design System', to: '/design-system' },
]

export default function Header() {
  const { count, openCart } = useCart()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Trava o scroll do body quando menu mobile aberto.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function submitSearch(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/produtos?q=${encodeURIComponent(q)}` : '/produtos')
    setSearchOpen(false)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Barra principal */}
      <div
        className={`border-b bg-ink-900/90 backdrop-blur-md transition-shadow ${
          scrolled ? 'border-bone-100/[0.08] shadow-soft' : 'border-transparent'
        }`}
      >
        <div className="container-dux flex h-16 items-center gap-3 lg:h-[4.5rem]">
          {/* Menu mobile */}
          <button
            onClick={() => setMenuOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5 lg:hidden"
            aria-label="Abrir menu"
          >
            <MenuIcon />
          </button>

          <Logo />

          {/* Busca desktop */}
          <form
            onSubmit={submitSearch}
            className="ml-4 hidden flex-1 items-center lg:flex"
            role="search"
          >
            <div className="group flex w-full max-w-xl items-center gap-2 rounded-full border border-bone-100/15 bg-ink-700/50 px-4 py-2.5 transition-colors focus-within:border-bone-100/40 focus-within:bg-ink-800">
              <SearchIcon size={18} className="text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar whey, creatina, ômega 3…"
                className="w-full bg-transparent text-sm text-bone-100 placeholder:text-muted/80 focus:outline-none"
              />
            </div>
          </form>

          {/* Ações */}
          <div className="ml-auto flex items-center gap-0.5 lg:gap-1">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="grid h-10 w-10 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5 lg:hidden"
              aria-label="Buscar"
            >
              <SearchIcon size={20} />
            </button>
            <Link
              to="/conta/favoritos"
              className="hidden h-10 w-10 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5 sm:grid"
              aria-label="Favoritos"
            >
              <HeartIcon size={20} />
            </Link>
            <Link
              to="/conta"
              className="hidden h-10 w-10 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5 sm:grid"
              aria-label="Minha conta"
            >
              <UserIcon size={20} />
            </Link>
            <button
              onClick={openCart}
              className="relative grid h-10 w-10 place-items-center rounded-full text-bone-100 hover:bg-bone-100/5"
              aria-label={`Carrinho com ${count} ${count === 1 ? 'item' : 'itens'}`}
            >
              <CartIcon size={21} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={springSnappy}
                    className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-vital px-1 font-mono text-[0.62rem] font-bold text-bone-100"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Busca mobile expansível */}
        {searchOpen && (
          <div className="container-dux pb-3 lg:hidden">
            <form onSubmit={submitSearch} role="search">
              <div className="flex items-center gap-2 rounded-full border border-bone-100/20 bg-ink-800 px-4 py-2.5">
                <SearchIcon size={18} className="text-muted" />
                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="O que você busca hoje?"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Nav desktop */}
      <nav className="hidden border-b border-bone-100/[0.06] bg-ink-900/80 backdrop-blur-md lg:block">
        <div className="container-dux flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative px-3.5 py-3 text-sm font-medium transition-colors ${
                  isActive ? 'text-bone-100' : 'text-muted hover:text-bone-100'
                } ${link.label === 'Design System' ? 'ml-auto font-mono text-xs uppercase tracking-wider' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && link.label !== 'Design System' && (
                    <span className="absolute inset-x-3.5 bottom-0 h-0.5 rounded-full bg-vital" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Drawer mobile */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-ink/40"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.div
              className="absolute left-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-ink-900 shadow-lifted"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={springSoft}
            >
            <div className="flex items-center justify-between border-b border-bone-100/10 px-5 py-4">
              <Logo compact />
              <button
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full hover:bg-bone-100/5"
                aria-label="Fechar menu"
              >
                <CloseIcon />
              </button>
            </div>

            <form onSubmit={submitSearch} className="px-5 py-4" role="search">
              <div className="flex items-center gap-2 rounded-full border border-bone-100/20 bg-ink-800 px-4 py-2.5">
                <SearchIcon size={18} className="text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar produtos"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
            </form>

            <div className="flex-1 overflow-y-auto px-3 pb-8">
              <p className="px-2 pb-2 pt-3 eyebrow">Navegar</p>
              {navLinks.slice(0, -1).map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-2 py-3 text-[1.05rem] font-medium text-bone-100 hover:bg-bone-100/5"
                >
                  {link.label}
                </Link>
              ))}

              <p className="px-2 pb-2 pt-5 eyebrow">Categorias</p>
              {categories.map((c) => (
                <Link
                  key={c.key}
                  to={`/categoria/${c.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-bone-100 hover:bg-bone-100/5"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: c.accent }} />
                  {c.label}
                </Link>
              ))}

              <p className="px-2 pb-2 pt-5 eyebrow">Conta</p>
              <Link
                to="/conta"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-bone-100 hover:bg-bone-100/5"
              >
                <UserIcon size={18} className="text-muted" />
                Minha conta
              </Link>
              <Link
                to="/conta/favoritos"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-bone-100 hover:bg-bone-100/5"
              >
                <HeartIcon size={18} className="text-muted" />
                Favoritos
              </Link>

              <Link
                to="/design-system"
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex rounded-xl px-2 py-3 font-mono text-xs uppercase tracking-wider text-muted hover:bg-bone-100/5"
              >
                Design System
              </Link>
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  )
}
