import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'dux-cart-v1'

function itemKey(id, flavor) {
  return flavor ? `${id}::${flavor}` : id
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { item } = action
      const key = itemKey(item.id, item.flavor)
      const existing = state.items.find((i) => i.key === key)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.key === key ? { ...i, qty: Math.min(i.qty + (item.qty || 1), 99) } : i,
          ),
        }
      }
      return { items: [...state.items, { ...item, key, qty: item.qty || 1 }] }
    }
    case 'SET_QTY': {
      const qty = Math.max(1, Math.min(action.qty, 99))
      return { items: state.items.map((i) => (i.key === action.key ? { ...i, qty } : i)) }
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.key !== action.key) }
    case 'CLEAR':
      return { items: [] }
    case 'HYDRATE':
      return { items: action.items }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  // Carrega do armazenamento local na montagem.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) dispatch({ type: 'HYDRATE', items: JSON.parse(raw) })
    } catch {
      /* ignora */
    }
    setHydrated(true)
  }, [])

  // Persiste a cada mudança.
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    } catch {
      /* ignora */
    }
  }, [state.items, hydrated])

  const value = useMemo(() => {
    const count = state.items.reduce((sum, i) => sum + i.qty, 0)
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0)
    const savings = state.items.reduce(
      (sum, i) => sum + (i.compareAtPrice ? (i.compareAtPrice - i.price) * i.qty : 0),
      0,
    )
    return {
      items: state.items,
      count,
      subtotal,
      savings,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (item) => {
        dispatch({ type: 'ADD', item })
        setIsOpen(true)
      },
      setQty: (key, qty) => dispatch({ type: 'SET_QTY', key, qty }),
      removeItem: (key) => dispatch({ type: 'REMOVE', key }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }
  }, [state.items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart precisa estar dentro de CartProvider')
  return ctx
}
