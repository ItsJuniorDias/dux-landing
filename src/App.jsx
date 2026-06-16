import { useEffect } from 'react'
import { Routes, Route, useLocation, Link, Outlet } from 'react-router-dom'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { CartProvider } from '@/context/CartContext'
import { AccountProvider } from '@/context/AccountContext'
import AnnouncementBar from '@/components/AnnouncementBar'
import Header from '@/components/Header'
import CartDrawer from '@/components/CartDrawer'
import Footer from '@/components/Footer'
import Button from '@/components/ui/Button'
import { pageVariants } from '@/lib/motion'

import Home from '@/pages/Home'
import Catalog from '@/pages/Catalog'
import Product from '@/pages/Product'
import Combos from '@/pages/Combos'
import Cart from '@/pages/Cart'
import Checkout from '@/pages/Checkout'
import DesignSystem from '@/pages/DesignSystem'

import AccountLayout from '@/pages/account/AccountLayout'
import Overview from '@/pages/account/Overview'
import Orders from '@/pages/account/Orders'
import Subscriptions from '@/pages/account/Subscriptions'
import Wishlist from '@/pages/account/Wishlist'
import Addresses from '@/pages/account/Addresses'
import PaymentMethods from '@/pages/account/PaymentMethods'
import Profile from '@/pages/account/Profile'

// Rola para o topo a cada troca de rota.
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Envelope de transição aplicado a cada página.
function Page({ children }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      {children}
    </motion.div>
  )
}

function NotFound() {
  return (
    <div className="container-dux flex flex-col items-center py-24 text-center">
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="font-mono text-6xl font-bold text-vital-600"
      >
        404
      </motion.span>
      <h1 className="mt-4 font-display text-display-md text-bone-100">Página não encontrada</h1>
      <p className="mt-2 max-w-md text-muted">
        O endereço que você procura não existe ou foi movido.
      </p>
      <Button as={Link} to="/" variant="primary" size="lg" className="mt-8">
        Voltar para o início
      </Button>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  // A área da conta é uma única "página" com navegação interna por abas.
  // Estabilizamos a key para que o AnimatePresence do App não remonte todo o
  // layout a cada troca de aba — as transições internas ficam no AccountLayout.
  const routeKey = location.pathname.startsWith('/conta') ? '/conta' : location.pathname
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={routeKey}>
        <Route path="/" element={<Page><Home /></Page>} />
        <Route path="/produtos" element={<Page><Catalog /></Page>} />
        <Route path="/categoria/:slug" element={<Page><Catalog /></Page>} />
        <Route path="/produto/:slug" element={<Page><Product /></Page>} />
        <Route path="/combos" element={<Page><Combos /></Page>} />
        <Route path="/cart" element={<Page><Cart /></Page>} />
        <Route path="/checkout" element={<Page><Checkout /></Page>} />
        <Route path="/design-system" element={<Page><DesignSystem /></Page>} />

        {/* Área da conta — layout com sub-rotas renderizadas via <Outlet />. */}
        <Route path="/conta" element={<Page><AccountLayout /></Page>}>
          <Route index element={<Overview />} />
          <Route path="pedidos" element={<Orders />} />
          <Route path="assinaturas" element={<Subscriptions />} />
          <Route path="favoritos" element={<Wishlist />} />
          <Route path="enderecos" element={<Addresses />} />
          <Route path="pagamento" element={<PaymentMethods />} />
          <Route path="perfil" element={<Profile />} />
        </Route>

        <Route path="*" element={<Page><NotFound /></Page>} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    // reducedMotion="user" → respeita prefers-reduced-motion automaticamente
    // em todos os componentes motion (desliga transform/layout, mantém opacidade).
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <AccountProvider>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            <AnnouncementBar />
            <Header />

            <main className="flex-1">
              <AnimatedRoutes />
            </main>

            <Footer />
            <CartDrawer />
          </div>
        </AccountProvider>
      </CartProvider>
    </MotionConfig>
  )
}
