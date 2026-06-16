// Tokens de movimento reutilizáveis para Framer Motion.
// Centralizar variantes e transições garante um movimento consistente
// em toda a aplicação — mesma "personalidade" de animação em cada tela.

// Easing expo-out — espelha o cubic-bezier usado no design system (CSS).
export const EASE = [0.16, 1, 0.3, 1]

// Presets de spring (física natural).
export const spring = { type: 'spring', stiffness: 320, damping: 30, mass: 0.8 }
export const springSoft = { type: 'spring', stiffness: 210, damping: 26 }
export const springSnappy = { type: 'spring', stiffness: 500, damping: 32 }

// Config padrão de viewport para reveals on-scroll (dispara uma única vez).
export const viewportOnce = { once: true, amount: 0.2 }

/* ----------------------------- Variantes ----------------------------- */

// Container que escalona (stagger) a entrada dos filhos.
export const staggerContainer = (stagger = 0.07, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})

// Item que sobe e aparece.
export const fadeUpItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

// Item que apenas aparece.
export const fadeItem = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.45, ease: EASE } },
}

// Item que cresce suavemente.
export const scaleItem = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE } },
}

// Entrada lateral (ex.: colunas de hero).
export const fadeInRight = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
}

/* ------------------------- Transição de página ------------------------- */

export const pageVariants = {
  initial: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25, ease: EASE } },
}
