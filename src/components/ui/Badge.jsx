import { cn } from '@/lib/utils'

// Badge — selo pequeno (ex.: "Mais vendido", "Vegano", desconto).
const badgeTones = {
  ink: 'bg-ink text-bone-50',
  vital: 'bg-vital text-bone-100',
  sale: 'bg-sale text-white',
  success: 'bg-success text-white',
  bone: 'bg-ink-700 text-bone-100',
  outline: 'bg-transparent text-bone-100 border border-bone-100/25',
  light: 'bg-ink-800/90 text-bone-100 backdrop-blur',
}

export function Badge({ tone = 'ink', className = '', children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide',
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

// Tag — chip neutro (filtros, sabores).
export function Tag({ active = false, className = '', children, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200',
        active
          ? 'border-bone-100/20 bg-ink text-bone-50'
          : 'border-bone-100/15 bg-transparent text-bone-100 hover:border-bone-100/40',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

// Pílula de "linha" (categoria) com cor do produto.
export function LinePill({ accent, label, className = '' }) {
  return (
    <span
      className={cn('eyebrow inline-flex items-center gap-1.5', className)}
      style={{ color: accent }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
      {label}
    </span>
  )
}
