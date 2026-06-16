import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { springSnappy } from '@/lib/motion'

// Botão do design system (tema blackout). Formato pílula, foco visível.
const variants = {
  // Primário = botão claro de alto contraste sobre o fundo preto
  primary:
    'bg-bone-50 text-ink-950 hover:bg-bone-200 active:bg-bone-300 shadow-soft',
  // Vital = CTA vermelho da marca
  vital:
    'bg-vital text-white hover:bg-vital-400 active:bg-vital-600 font-semibold',
  outline:
    'bg-transparent text-bone-100 border border-bone-100/25 hover:border-bone-100/50 hover:bg-bone-100/[0.05]',
  ghost: 'bg-transparent text-bone-100 hover:bg-bone-100/[0.06]',
  light: 'bg-ink-700 text-bone-50 border border-bone-100/10 hover:bg-ink-600',
  danger: 'bg-sale text-white hover:bg-sale-600',
}

const sizes = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-5 text-[0.95rem] gap-2',
  lg: 'h-[3.25rem] px-7 text-base gap-2.5',
  icon: 'h-11 w-11',
}

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  disabled,
  ...props
}) {
  const MotionTag = useMemo(
    () => (typeof Tag === 'string' ? motion[Tag] ?? motion.div : motion(Tag)),
    [Tag],
  )

  return (
    <MotionTag
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={springSnappy}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium leading-none',
        'transition-colors duration-200 ease-smooth',
        'disabled:pointer-events-none disabled:opacity-45',
        'focus-visible:ring-2 focus-visible:ring-vital focus-visible:ring-offset-2',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
