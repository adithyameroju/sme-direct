import { pageMetaClass, pageSubtitleClass, pageTitleClass } from '../../lib/dashboardUi.js'
import { cn } from '@/lib/utils'

/**
 * Consistent page header row: title + description + optional meta, optional right-side action (e.g. Share).
 */
export function PageSectionHeader({
  title,
  titleAs: Tag = 'h1',
  description,
  /** Optional node below subtitle (e.g. last-synced line) */
  meta,
  /** e.g. Share button — appears top-right, aligned with title block */
  action,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6',
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <Tag className={pageTitleClass}>{title}</Tag>
        {description ? <p className={pageSubtitleClass}>{description}</p> : null}
        {meta ? <div className={pageMetaClass}>{meta}</div> : null}
      </div>
      {action ? <div className="flex w-full shrink-0 justify-stretch sm:w-auto sm:justify-end sm:pt-0.5">{action}</div> : null}
    </div>
  )
}
