import { motion } from 'framer-motion'
import { fadeUpItem, staggerContainer, viewportOnce } from '@/lib/motion'

// <Reveal> — revela um único bloco ao entrar na viewport (uma vez).
// Uso: <Reveal as="section">...</Reveal>
export function Reveal({
  as = 'div',
  variants = fadeUpItem,
  className,
  children,
  amount = 0.2,
  ...props
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}

// <Stagger> — container que escalona a entrada dos filhos ao rolar.
// Os filhos devem ser <StaggerItem> (ou qualquer motion com variants).
export function Stagger({
  as = 'div',
  className,
  children,
  stagger = 0.07,
  delayChildren = 0,
  amount = 0.15,
  ...props
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      variants={staggerContainer(stagger, delayChildren)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}

// <StaggerItem> — filho individual de um <Stagger>.
export function StaggerItem({ as = 'div', variants = fadeUpItem, className, children, ...props }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag className={className} variants={variants} {...props}>
      {children}
    </MotionTag>
  )
}

// <FloatLoop> — flutuação sutil e contínua (decorativa).
// Respeita reduce-motion via MotionConfig (definido no App).
export function FloatLoop({ className, children, y = 8, duration = 4, delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -y, 0] }}
      transition={{ duration, ease: 'easeInOut', repeat: Infinity, delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export { viewportOnce }
