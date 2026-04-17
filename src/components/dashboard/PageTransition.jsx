import { motion as Motion, useReducedMotion } from 'framer-motion'
import { canvasPad } from '../../lib/dashboardUi.js'

/** Full-width main canvas — tight gutters like reference dashboards (no max-w-7xl rail). */
const shell = `${canvasPad} w-full max-w-none py-4 sm:py-5 pb-8`

export function PageTransition({ children }) {
  const reduced = useReducedMotion()
  if (reduced) {
    return <div className={shell}>{children}</div>
  }
  return (
    <Motion.div
      className={shell}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Motion.div>
  )
}
