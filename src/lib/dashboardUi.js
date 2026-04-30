/**
 * Shared UI tokens — iOS-style continuous corners where supported (Safari),
 * otherwise generous radii read as “smooth” on other engines.
 */
export const sq = {
  sm: 'rounded-xl [corner-shape:squircle]',
  md: 'rounded-2xl [corner-shape:squircle]',
  lg: 'rounded-[1.375rem] [corner-shape:squircle]',
  xl: 'rounded-[1.75rem] [corner-shape:squircle]',
  /** AI copilot shell: 8px tighter than `xl` for a crisper card. */
  copilot: 'rounded-[1.25rem] [corner-shape:squircle]',
  /** True circles (avatars, spinners); still tagged for engines that support it */
  pill: 'rounded-full [corner-shape:squircle]',
}

/**
 * Dashboard canvas: page title (use on h1 or h2).
 * Pairs with `pageSubtitleClass` and optional `PageSectionHeader` for actions in the same row.
 */
export const pageTitleClass =
  'text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white'

/** One line under the page title */
export const pageSubtitleClass = 'mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400'

/**
 * Muted line under subtitle (e.g. “Last synced”) — keep one step smaller than body.
 */
export const pageMetaClass = 'mt-2 text-xs text-slate-500 dark:text-slate-400'

/**
 * Surface card: matches primary dashboard cards (Overview tiles, modals, banners).
 * Border + light shadow; dark mode uses ring instead of heavy shadow.
 */
export const cardSurfaceClass =
  'border border-slate-200/90 bg-white shadow-sm dark:border-slate-700/90 dark:bg-slate-900/85 dark:shadow-none dark:ring-1 dark:ring-white/[0.06]'

/**
 * Secondary / outline control on dashboard pages (Share, Mark read, etc.).
 */
export const dashboardOutlineBtnClass = `inline-flex items-center justify-center gap-1.5 border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition-[background-color,box-shadow] hover:bg-slate-50 active:scale-[0.99] dark:border-slate-600 dark:bg-slate-900/80 dark:text-slate-100 dark:shadow-none dark:ring-1 dark:ring-white/[0.06] dark:hover:bg-slate-800 ${sq.md}`

/**
 * Amber “insight / info” strip: same shadow + ring system as `cardSurfaceClass`, different tint.
 */
export const insightBannerClass = `border border-amber-200/90 bg-amber-50/95 text-amber-950 shadow-sm dark:border-amber-500/35 dark:bg-amber-950/45 dark:text-amber-50 dark:shadow-none dark:ring-1 dark:ring-amber-400/15 ${sq.lg}`

/** Horizontal padding aligned with main canvas (TopBar + pages). */
export const canvasPad = 'px-3 sm:px-4 lg:px-5 xl:px-6'

/**
 * Shared minimum row height for TopBar inner row + sidebar rail menu strip on `lg+`,
 * so the header `border-b` and rail `border-b` align (logo + two-line SME + search row).
 */
export const dashboardHeaderRowMin = 'lg:min-h-[4rem]'

/**
 * Sidebar rail strip: same vertical footprint as TopBar row on desktop.
 */
export const railMenuStrip = `flex shrink-0 items-stretch border-b border-slate-200 dark:border-white/[0.06] min-h-[3.25rem] ${dashboardHeaderRowMin}`

/** Unified control height in dashboard header (search, icons, CTAs, two-line title block). */
export const headerControlH = 'h-10 min-h-10'

/** Compact header controls — slimmer top bar (still ≥32px for touch). */
export const headerControlCompact = 'h-8 min-h-8'

/** ACKO lockup in TopBar — shorter than controls so it aligns with the two-line SME label beside it. */
export const headerBrandLogoH = 'h-8 min-h-8'
