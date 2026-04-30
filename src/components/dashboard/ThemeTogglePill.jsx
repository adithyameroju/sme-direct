import { motion as Motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext.jsx'
import { headerControlCompact } from '../../lib/dashboardUi.js'

const TRACK_W = 52
const KNOB = 26
const PAD = 3
const KNOB_TRAVEL = TRACK_W - PAD * 2 - KNOB

function SunRay({ deg, len = 5 }) {
  return (
    <span
      className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0 border-l-[2.5px] border-r-[2.5px] border-b-[5px] border-l-transparent border-r-transparent border-b-amber-600/85"
      style={{
        transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-${len + 10}px)`,
      }}
      aria-hidden
    />
  )
}

/**
 * Pill theme switch: sky / sun+rays / clouds (light) vs night / moon / stars (dark).
 * No box shadows (dashboard spec). Knob height matches header controls.
 */
export function ThemeTogglePill() {
  const { effectiveDark, toggle } = useTheme()
  const reduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={effectiveDark}
      onClick={toggle}
      title={effectiveDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-label={effectiveDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`relative ${headerControlCompact} shrink-0 cursor-pointer overflow-hidden rounded-full border-0 p-0 outline-none focus-visible:ring-2 focus-visible:ring-teal-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950`}
      style={{ width: TRACK_W }}
    >
      {/* Light sky */}
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#5a9fd4] via-[#7eb1e2] to-[#9bc8ec] transition-opacity duration-500"
        style={{ opacity: effectiveDark ? 0 : 1 }}
        aria-hidden
      />

      {/* Night sky */}
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d1b2e] via-[#061525] to-[#001021] transition-opacity duration-500"
        style={{ opacity: effectiveDark ? 1 : 0 }}
        aria-hidden
      />

      {/* Sun glow rings (light) */}
      <span
        className="pointer-events-none absolute left-1.5 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full border border-white/25 transition-opacity duration-500"
        style={{ opacity: effectiveDark ? 0 : 0.35 }}
        aria-hidden
      />
      <span
        className="pointer-events-none absolute left-2 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border border-white/20 transition-opacity duration-500"
        style={{ opacity: effectiveDark ? 0 : 0.45 }}
        aria-hidden
      />

      {/* Clouds (light) */}
      <span
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-3.5 transition-opacity duration-500"
        style={{ opacity: effectiveDark ? 0 : 1 }}
        aria-hidden
      >
        <span className="absolute bottom-0 left-0.5 h-2.5 w-6 rounded-full bg-white/95" />
        <span className="absolute bottom-0 left-4 h-2 w-5 rounded-full bg-white/85" />
        <span className="absolute bottom-0 right-2 h-2.5 w-5 rounded-full bg-white/90" />
      </span>

      {/* Stars (dark) */}
      <span
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{ opacity: effectiveDark ? 1 : 0 }}
        aria-hidden
      >
        <span className="absolute left-2 top-2 h-0.5 w-0.5 rotate-45 bg-white" />
        <span className="absolute left-4 top-3 h-0.5 w-0.5 rotate-45 bg-white/90" />
        <span className="absolute left-6 top-1.5 h-0.5 w-0.5 rotate-45 bg-white/80" />
        <span className="absolute left-3 top-4 h-0.5 w-0.5 rotate-45 bg-white/70" />
        <span className="absolute left-7 top-3.5 h-0.5 w-0.5 rotate-45 bg-white/85" />
      </span>

      {/* Moon glow (dark) */}
      <span
        className="pointer-events-none absolute right-1.5 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full border border-white/10 transition-opacity duration-500"
        style={{ opacity: effectiveDark ? 0.25 : 0 }}
        aria-hidden
      />

      {/* Sliding knob */}
      <Motion.span
        className="absolute top-1/2 z-[1] flex h-[26px] w-[26px] -translate-y-1/2 items-center justify-center rounded-full"
        initial={false}
        animate={{ x: effectiveDark ? KNOB_TRAVEL : 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 420, damping: 32 }
        }
        style={{ left: PAD }}
        aria-hidden
      >
        {/* Sun: rays sit under a slightly inset disc so triangles read at the rim */}
        <span
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: effectiveDark ? 0 : 1 }}
        >
          <span className="absolute inset-0 z-0">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <SunRay key={deg} deg={deg} />
            ))}
          </span>
          <span className="absolute inset-[4px] z-[1] rounded-full bg-[#f9d71c]" />
        </span>
        {/* Moon */}
        <span
          className="absolute inset-0 flex items-center justify-center rounded-full bg-gradient-to-br from-[#c4c4c4] to-[#8a8a8a] transition-opacity duration-300"
          style={{ opacity: effectiveDark ? 1 : 0 }}
        >
          <span className="absolute right-1 top-1.5 h-1 w-1 rounded-full bg-[#5c5c5c]/70" />
          <span className="absolute right-2 top-3 h-0.5 w-0.5 rounded-full bg-[#5c5c5c]/60" />
          <span className="absolute left-2 top-2 h-0.5 w-0.5 rounded-full bg-[#5c5c5c]/55" />
          <span className="absolute left-2.5 top-3.5 h-1 w-1 rounded-full bg-[#5c5c5c]/50" />
        </span>
      </Motion.span>
    </button>
  )
}
