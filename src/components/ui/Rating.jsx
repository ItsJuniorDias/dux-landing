import { StarIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

// Avaliação em estrelas + contagem opcional.
export default function Rating({ value = 0, count, size = 14, showValue = true, className = '' }) {
  const full = Math.floor(value)
  const frac = value - full

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5 text-star">
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = i < full ? 1 : i === full ? frac : 0
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <span className="absolute inset-0 text-bone-100/15">
                <StarIcon size={size} filled />
              </span>
              <span
                className="absolute inset-0 overflow-hidden text-star"
                style={{ width: `${fill * 100}%` }}
              >
                <StarIcon size={size} filled />
              </span>
            </span>
          )
        })}
      </div>
      {showValue && (
        <span className="font-mono text-xs font-medium text-bone-100/70">{value.toFixed(1)}</span>
      )}
      {count != null && (
        <span className="text-xs text-muted">({count.toLocaleString('pt-BR')})</span>
      )}
    </div>
  )
}
