/**
 * Shared UI tokens — iOS-style continuous corners where supported (Safari),
 * otherwise generous radii read as “smooth” on other engines.
 */
export const sq = {
  sm: 'rounded-xl [corner-shape:squircle]',
  md: 'rounded-2xl [corner-shape:squircle]',
  lg: 'rounded-[1.375rem] [corner-shape:squircle]',
  xl: 'rounded-[1.75rem] [corner-shape:squircle]',
  /** True circles (avatars, spinners); still tagged for engines that support it */
  pill: 'rounded-full [corner-shape:squircle]',
}

/** Horizontal padding aligned with main canvas (TopBar + pages). */
export const canvasPad = 'px-3 sm:px-4 lg:px-5 xl:px-6'

/**
 * Shared minimum row height for TopBar inner row + sidebar rail menu strip on `lg+`,
 * so the header `border-b` and rail `border-b` align (logo + two-line SME + search row).
 */
export const dashboardHeaderRowMin = 'lg:min-h-[5rem]'

/**
 * Sidebar rail strip: same vertical footprint as TopBar row on desktop.
 */
export const railMenuStrip = `flex shrink-0 items-stretch border-b border-slate-200 dark:border-white/[0.06] min-h-[3.25rem] ${dashboardHeaderRowMin}`

/** Unified control height in dashboard header (logo row, search, icons, CTAs). */
export const headerControlH = 'h-10 min-h-10'
