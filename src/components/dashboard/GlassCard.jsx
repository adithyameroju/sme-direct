/** Surfaces: soft cards; border + squircle — no drop shadows (dashboard spec). */
export function glassCardClass() {
  return [
    'rounded-[1.75rem] border transition-colors duration-200 [corner-shape:squircle]',
    'border-slate-200 bg-white backdrop-blur-sm',
    'dark:border-white/[0.08] dark:bg-white/[0.06] dark:backdrop-blur-xl',
  ].join(' ')
}

export function GlassCard({ as: Tag = 'div', children, className = '' }) {
  return <Tag className={`${glassCardClass()} ${className}`}>{children}</Tag>
}
