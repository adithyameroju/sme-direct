import { motion as Motion, useReducedMotion } from 'framer-motion'

/** Subtle hover lift + shadow for cards and chart shells. */
export function HoverLift({ children, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <Motion.div
      className={className}
      whileHover={
        reduce
          ? undefined
          : {
              y: -4,
              boxShadow: '0 18px 40px -12px rgba(15, 23, 42, 0.12)',
              transition: { type: 'spring', stiffness: 420, damping: 22 },
            }
      }
      whileTap={reduce ? undefined : { scale: 0.995 }}
      style={{ willChange: 'transform' }}
    >
      {children}
    </Motion.div>
  )
}
