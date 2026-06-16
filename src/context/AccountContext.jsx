import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  accountUser,
  accountOrders,
  accountSubscriptions,
  accountAddresses,
  accountCards,
  accountWishlist,
  loyaltyPoints,
} from '@/data/account'

const AccountContext = createContext(null)

const STORAGE_KEY = 'dux-account-v1'

// Estado inicial a partir dos dados mock (pode ser sobrescrito pelo localStorage).
function seed() {
  return {
    user: accountUser,
    orders: accountOrders,
    subscriptions: accountSubscriptions,
    addresses: accountAddresses,
    cards: accountCards,
    wishlist: accountWishlist,
    points: loyaltyPoints,
  }
}

// id curto para novos registros criados pela usuária.
const newId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`

export function AccountProvider({ children }) {
  const [state, setState] = useState(seed)
  const [hydrated, setHydrated] = useState(false)

  // Carrega do armazenamento local na montagem (mescla com o seed p/ novos campos).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setState((s) => ({ ...s, ...JSON.parse(raw) }))
    } catch {
      /* ignora */
    }
    setHydrated(true)
  }, [])

  // Persiste a cada mudança.
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignora */
    }
  }, [state, hydrated])

  const value = useMemo(() => {
    const update = (patch) => setState((s) => ({ ...s, ...patch }))

    return {
      ...state,

      // Reseta para os dados de demonstração.
      reset: () => setState(seed()),

      /* ------------------------------ Perfil ------------------------------ */
      updateUser: (fields) =>
        setState((s) => {
          const user = { ...s.user, ...fields }
          user.name = `${user.firstName} ${user.lastName}`.trim()
          return { ...s, user }
        }),

      /* ----------------------------- Endereços ---------------------------- */
      addAddress: (addr) =>
        setState((s) => {
          const id = newId('addr')
          const first = s.addresses.length === 0
          return {
            ...s,
            addresses: [...s.addresses, { ...addr, id, isDefault: first || !!addr.isDefault }].map(
              (a) =>
                addr.isDefault && a.id !== id ? { ...a, isDefault: false } : a,
            ),
          }
        }),
      updateAddress: (id, fields) =>
        setState((s) => ({
          ...s,
          addresses: s.addresses.map((a) =>
            a.id === id
              ? { ...a, ...fields }
              : fields.isDefault
                ? { ...a, isDefault: false }
                : a,
          ),
        })),
      removeAddress: (id) =>
        setState((s) => {
          const remaining = s.addresses.filter((a) => a.id !== id)
          // Garante que sempre exista um endereço padrão.
          if (remaining.length && !remaining.some((a) => a.isDefault)) {
            remaining[0] = { ...remaining[0], isDefault: true }
          }
          return { ...s, addresses: remaining }
        }),
      setDefaultAddress: (id) =>
        setState((s) => ({
          ...s,
          addresses: s.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
        })),

      /* -------------------------- Formas de pagamento --------------------- */
      addCard: (card) =>
        setState((s) => {
          const id = newId('card')
          const first = s.cards.length === 0
          const cards = [...s.cards, { ...card, id, isDefault: first || !!card.isDefault }]
          return {
            ...s,
            cards: card.isDefault
              ? cards.map((c) => (c.id === id ? c : { ...c, isDefault: false }))
              : cards,
          }
        }),
      removeCard: (id) =>
        setState((s) => {
          const remaining = s.cards.filter((c) => c.id !== id)
          if (remaining.length && !remaining.some((c) => c.isDefault)) {
            remaining[0] = { ...remaining[0], isDefault: true }
          }
          return { ...s, cards: remaining }
        }),
      setDefaultCard: (id) =>
        setState((s) => ({
          ...s,
          cards: s.cards.map((c) => ({ ...c, isDefault: c.id === id })),
        })),

      /* ----------------------------- Assinaturas -------------------------- */
      setSubscriptionStatus: (id, status) =>
        setState((s) => ({
          ...s,
          subscriptions: s.subscriptions.map((sub) =>
            sub.id === id ? { ...sub, status } : sub,
          ),
        })),
      setSubscriptionFrequency: (id, everyDays) =>
        setState((s) => ({
          ...s,
          subscriptions: s.subscriptions.map((sub) =>
            sub.id === id ? { ...sub, everyDays } : sub,
          ),
        })),

      /* ------------------------------ Favoritos --------------------------- */
      isSaved: (productId) => state.wishlist.includes(productId),
      toggleWishlist: (productId) =>
        setState((s) => ({
          ...s,
          wishlist: s.wishlist.includes(productId)
            ? s.wishlist.filter((p) => p !== productId)
            : [...s.wishlist, productId],
        })),
      removeWishlist: (productId) =>
        setState((s) => ({ ...s, wishlist: s.wishlist.filter((p) => p !== productId) })),

      update,
    }
  }, [state])

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}

export function useAccount() {
  const ctx = useContext(AccountContext)
  if (!ctx) throw new Error('useAccount precisa estar dentro de AccountProvider')
  return ctx
}
