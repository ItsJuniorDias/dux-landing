import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

// Wordmark DUX — display bold + assinatura em mono.
export default function Logo({ className = '', onDark = false, compact = false }) {
  return (
    <Link to="/" className={cn('group inline-flex items-end gap-2', className)} aria-label="DUX Human Health — início">
      <span
        className={cn(
          'font-display font-extrabold leading-none tracking-tight',
          compact ? 'text-2xl' : 'text-[1.7rem]',
          onDark ? 'text-bone-50' : 'text-bone-100',
        )}
      >
        DUX
        <span className="text-vital-600">.</span>
      </span>
      {!compact && (
        <span
          className={cn(
            'mb-0.5 hidden font-mono text-[0.6rem] font-medium uppercase leading-none tracking-[0.2em] sm:block',
            onDark ? 'text-bone-300' : 'text-muted',
          )}
        >
          Human
          <br />
          Health
        </span>
      )}
    </Link>
  )
}
