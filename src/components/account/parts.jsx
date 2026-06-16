import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { statusMeta } from '@/data/account'
import { ChevronDown, CheckIcon } from '@/components/icons'
import Button from '@/components/ui/Button'

// Superfície padrão da área da conta — mesmo cartão usado em Checkout/Combos.
export function AccountCard({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag
      className={cn(
        'rounded-2xl border border-bone-100/[0.07] bg-ink-800',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

// Cabeçalho de cada sub-página: eyebrow científico + título + ação opcional.
export function SectionHeading({ eyebrow, title, description, action, className = '' }) {
  return (
    <div className={cn('mb-6 flex flex-wrap items-end justify-between gap-4', className)}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="mt-1.5 font-display text-display-md text-bone-50">{title}</h2>
        {description && <p className="mt-2 max-w-prose text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  )
}

// Selo de status (pedido/assinatura) com tinta sutil — usa apenas cores do sistema.
const pillTone = {
  success: 'bg-success/15 text-success',
  vital: 'bg-vital/15 text-vital-300',
  neutral: 'bg-bone-100/[0.08] text-bone-200',
  muted: 'bg-bone-100/[0.05] text-muted',
}

export function StatusPill({ status, className = '' }) {
  const meta = statusMeta[status] || statusMeta.processing
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        pillTone[meta.tone],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  )
}

// Marcador "Padrão" para endereço/cartão preferido.
export function DefaultTag({ className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-vital/15 px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wide text-vital-300',
        className,
      )}
    >
      <CheckIcon size={11} strokeWidth={2.4} /> Padrão
    </span>
  )
}

// Campo de formulário — idêntico ao usado no Checkout (consistência total).
export function AccountField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  inputMode,
  autoComplete,
  disabled,
  hint,
  className = '',
}) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <span className="text-sm font-medium text-bone-100">
          {label}
          {required && <span className="text-sale"> *</span>}
        </span>
      )}
      <input
        type={type}
        value={value}
        required={required}
        inputMode={inputMode}
        autoComplete={autoComplete}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'rounded-xl border border-bone-100/15 bg-ink-800 px-4 py-2.5 text-sm text-bone-100',
          'placeholder:text-muted/70 transition-colors focus:border-bone-100/40 focus:outline-none',
          'disabled:cursor-not-allowed disabled:opacity-50',
        )}
      />
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  )
}

// Select com seta custom (mantém a estética dark do design system).
export function AccountSelect({ label, value, onChange, options = [], className = '' }) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      {label && <span className="text-sm font-medium text-bone-100">{label}</span>}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full appearance-none rounded-xl border border-bone-100/15 bg-ink-800 px-4 py-2.5 pr-10 text-sm text-bone-100 transition-colors focus:border-bone-100/40 focus:outline-none"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-ink-800">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
      </div>
    </label>
  )
}

// Estado vazio reaproveitável (favoritos/pedidos sem itens).
export function EmptyState({ icon: Icon, title, description, ctaLabel, ctaTo }) {
  return (
    <AccountCard className="flex flex-col items-center px-6 py-14 text-center">
      {Icon && (
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ink-700 text-muted">
          <Icon size={26} />
        </span>
      )}
      <h3 className="mt-5 font-display text-lg font-bold text-bone-100">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-muted">{description}</p>}
      {ctaLabel && ctaTo && (
        <Button as={Link} to={ctaTo} variant="primary" size="md" className="mt-6">
          {ctaLabel}
        </Button>
      )}
    </AccountCard>
  )
}
