import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars -- `m.*` in JSX; eslint false positive
import { AnimatePresence, LayoutGroup, useReducedMotion, m } from 'framer-motion'
import { Send, Sparkles, X, User, Wand2, Zap } from 'lucide-react'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { getAssistantReply } from '../../lib/projectAssistantBrain.js'
import { sq } from '../../lib/dashboardUi.js'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const LAYOUT_ID = 'sme-ai-copilot-shell'
const FAB_HINT_KEY = 'sme-copilot-fab-hint'
const MESSAGES_KEY = 'sme-copilot-messages-v1'
const MAX_MSG = 50

function readStoredMessages() {
  if (typeof sessionStorage === 'undefined') return []
  try {
    const raw = sessionStorage.getItem(MESSAGES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (m) =>
          m &&
          typeof m === 'object' &&
          typeof m.id === 'string' &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string',
      )
      .slice(-MAX_MSG)
  } catch {
    return []
  }
}

function RichText({ text, variant = 'assistant' }) {
  const strong =
    variant === 'user'
      ? 'font-semibold text-white'
      : 'font-semibold text-violet-800/90'
  const body = variant === 'user' ? 'text-slate-100' : 'text-slate-600'
  const parts = String(text).split(/(\*\*[^*]*\*\*)/g)
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**') && p.endsWith('**')) {
          return (
            <strong key={i} className={strong}>
              {p.slice(2, -2)}
            </strong>
          )
        }
        return (
          <span key={i} className={cn('whitespace-pre-wrap', body)}>
            {p}
          </span>
        )
      })}
    </>
  )
}

const CHIPS = [
  { label: 'Run the app locally', q: 'How do I run the app locally?' },
  { label: 'What is Overview?', q: 'What is on Overview and what can I see there?' },
  { label: 'Google Sheet sync', q: 'How does the Google Sheet sync with the dashboard?' },
  { label: 'Find Analytics & Alerts', q: 'Where can I find Analytics, Data, and Alerts?' },
  { label: 'Sign in help', q: 'How do dashboard sign-in and users.json work?' },
  { label: 'Column mapping', q: 'How are columns like Partner and GWP detected?' },
]

const glass =
  'border border-white/60 bg-white/50 shadow-[0_0_0_0.5px_rgba(255,255,255,0.9)inset,0_2px_4px_rgba(0,0,0,0.04),0_24px_64px_-12px_rgba(15,23,42,0.18),0_12px_32px_rgba(99,102,241,0.12)] backdrop-blur-2xl backdrop-saturate-150 [color-scheme:light]'

const glassChips = 'border-violet-200/80 bg-violet-50/90 text-violet-900 shadow-sm ring-0 hover:bg-violet-100/95 hover:ring-1 hover:ring-violet-200/50'

const glassInput =
  'min-h-11 min-w-0 flex-1 border border-slate-200/90 bg-white/60 px-3.5 text-sm text-slate-800 shadow-inner shadow-white/20 backdrop-blur-sm placeholder:text-slate-400 focus:border-violet-300/80 focus:bg-white/75 focus:outline-none focus:ring-2 focus:ring-violet-300/30'

const panelSpring = { type: 'spring', stiffness: 300, damping: 44, mass: 0.88 }
const hintSpring = { type: 'spring', stiffness: 400, damping: 38, mass: 0.55 }

const scrimEnter = { opacity: 0, backdropFilter: 'blur(0px)' }
const scrimAnim = { opacity: 1, backdropFilter: 'blur(8px)' }

function ChipRow({ busy, onPick }) {
  return (
    <div className="flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-violet-200/60">
      {CHIPS.map((c) => (
        <button
          key={c.label}
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onPick(c.q)
          }}
          disabled={busy}
          className={cn(
            'shrink-0 rounded-2xl px-3 py-2 text-left text-[11px] font-semibold [corner-shape:squircle] active:scale-[0.99] sm:text-xs',
            glassChips,
          )}
        >
          {c.label}
        </button>
      ))}
    </div>
  )
}

/**
 * Light glass AI copilot: full-height right column, iOS-style corners, shared layout expand from FAB.
 */
export function ProjectAssistant() {
  const reduce = useReducedMotion()
  const location = useLocation()
  const {
    authChecked,
    username,
    sheetError,
    payload,
    headers,
    analytics,
    demoMode,
    stale,
    loading,
    warning,
    refreshing,
    searchQuery,
  } = useSheetDashboard()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(readStoredMessages)
  const [busy, setBusy] = useState(false)
  const [fabHover, setFabHover] = useState(false)
  const [hintTease, setHintTease] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const titleId = useId()
  const hasConversation = useMemo(() => messages.some((m) => m.role === 'user'), [messages])

  const headerPreview = useMemo(
    () => (headers && headers.length ? headers.filter(Boolean).slice(0, 12).map((h) => String(h)) : []),
    [headers],
  )

  const topPartnerName = useMemo(() => {
    const g = analytics?.partnerGwpChart?.[0]?.name
    if (g) return String(g)
    const c = analytics?.partnerChart?.[0]?.name
    return c ? String(c) : null
  }, [analytics])

  const context = useMemo(
    () => ({
      username: username || null,
      authChecked,
      hasSheet: Boolean(payload && headers?.length),
      rowCount: payload?.rowCount ?? 0,
      columnCount: headers?.length ?? 0,
      headerPreview,
      partnerCol: analytics?.partnerCol ?? null,
      gwpCol: analytics?.gwpCol ?? null,
      gwpSum: Number(analytics?.gwpSum) || 0,
      gwpCount: Number(analytics?.gwpCount) || 0,
      topPartnerName,
      sheetError: sheetError || null,
      demoMode: Boolean(demoMode),
      stale: Boolean(stale),
      loading: Boolean(loading),
      route: location.pathname,
      searchQuery: searchQuery || '',
      warning: warning || '',
      refreshing: Boolean(refreshing),
    }),
    [
      authChecked,
      username,
      sheetError,
      payload,
      headers,
      headerPreview,
      analytics,
      demoMode,
      stale,
      loading,
      location.pathname,
      searchQuery,
      warning,
      refreshing,
      topPartnerName,
    ],
  )

  const contextRef = useRef(context)
  useEffect(() => {
    contextRef.current = context
  }, [context])

  useEffect(() => {
    if (typeof sessionStorage === 'undefined') return
    try {
      sessionStorage.setItem(MESSAGES_KEY, JSON.stringify(messages))
    } catch {
      // ignore quota
    }
  }, [messages])

  const pushExchange = useCallback(
    (userText) => {
      const idUser = `u-${Date.now()}`
      const idAsst = `a-${Date.now() + 1}`
      const ctx = contextRef.current
      let reply = ''
      try {
        reply = getAssistantReply(userText, location.pathname, ctx)
      } catch (err) {
        console.error(err)
        reply =
          '**Could not generate a reply** — try again. If this keeps happening, refresh the page.'
      }
      setMessages((prev) => [
        ...prev,
        { id: idUser, role: 'user', text: userText },
        { id: idAsst, role: 'assistant', text: reply },
      ])
    },
    [location.pathname],
  )

  const send = useCallback(
    (raw) => {
      const t = String(raw || '').trim()
      if (!t || busy) return
      setInput('')
      setBusy(true)
      try {
        pushExchange(t)
      } finally {
        setBusy(false)
      }
    },
    [busy, pushExchange],
  )

  const onChip = useCallback(
    (q) => {
      const t = String(q || '').trim()
      if (!t) return
      if (busy) return
      pushExchange(t)
    },
    [busy, pushExchange],
  )

  useEffect(() => {
    if (typeof sessionStorage === 'undefined') return
    if (reduce) return
    if (open) return
    if (sessionStorage.getItem(FAB_HINT_KEY)) return
    const t1 = window.setTimeout(() => setHintTease(true), 2000)
    const t2 = window.setTimeout(() => {
      setHintTease(false)
      try {
        sessionStorage.setItem(FAB_HINT_KEY, '1')
      } catch {
        // ignore
      }
    }, 6000)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [open, reduce])

  useEffect(() => {
    if (!listRef.current) return
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, hasConversation, open])

  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(id)
  }, [open, hasConversation])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const hintOpen = !open && (Boolean(fabHover) || (!reduce && hintTease))

  if (typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div className="pointer-events-none fixed inset-0 z-[99980]">
      <AnimatePresence>
        {open && (
          <m.button
            type="button"
            key="ai-scrim"
            aria-label="Close assistant"
            className="pointer-events-auto fixed inset-0 z-[99985] border-0 bg-slate-900/12 p-0 backdrop-blur-sm dark:bg-slate-950/40"
            initial={reduce ? false : scrimEnter}
            animate={reduce ? { opacity: 0.4 } : scrimAnim}
            exit={reduce ? { opacity: 0 } : scrimEnter}
            transition={reduce ? { duration: 0.15 } : { duration: 0.45, ease: [0.25, 0.8, 0.2, 1] }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <LayoutGroup>
        <div className="pointer-events-auto fixed z-[99990] max-lg:bottom-20 max-lg:right-2 bottom-4 right-3 sm:bottom-6 sm:right-5">
          <AnimatePresence initial={false}>
            {open ? (
              <m.div
                key="ai-open"
                layout
                layoutId={reduce ? undefined : LAYOUT_ID}
                className={cn(
                  'pointer-events-auto relative z-[1] flex w-[min(calc(100vw-1.25rem),24rem)] min-h-0 flex-col overflow-hidden',
                  glass,
                  sq.copilot,
                  'h-[min(calc(100dvh-1.5rem),100dvh)] max-h-[min(100dvh,100svh)]',
                )}
                style={{
                  willChange: reduce ? 'auto' : 'transform',
                  ...(!reduce ? { transformOrigin: '100% 100%' } : {}),
                }}
                onClick={(e) => e.stopPropagation()}
                initial={reduce ? false : { borderRadius: 100 }}
                transition={reduce ? { duration: 0.2 } : panelSpring}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
              >
                <div className="shrink-0 border-b border-white/40 bg-gradient-to-r from-violet-50/80 via-white/20 to-cyan-50/40 px-4 pb-3 pt-4 [corner-shape:squircle] sm:px-5 sm:pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <m.div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white shadow-md ring-2 ring-white/30 sm:h-11 sm:w-11">
                        <Zap className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                      </m.div>
                      <div className="min-w-0">
                        <h2
                          id={titleId}
                          className="flex items-center gap-1.5 text-[15px] font-bold tracking-tight text-slate-800 sm:text-base"
                        >
                          <span>Copilot</span>
                          <span className="inline-flex h-4 items-center rounded-md bg-slate-900/5 px-1.5 text-[9px] font-bold uppercase tracking-widest text-violet-600">
                            AI
                          </span>
                        </h2>
                        <p className="mt-0.5 truncate text-[12px] leading-tight text-slate-500">
                          {username ? `${username} · workspace` : 'SME Direct — ask in plain language'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className={cn(
                        'shrink-0 rounded-xl border border-slate-200/80 bg-white/50 p-2.5 text-slate-500 shadow-sm backdrop-blur-sm transition hover:border-slate-200 hover:bg-white/90 hover:text-slate-800',
                        '[corner-shape:squircle] active:scale-[0.98]',
                      )}
                      aria-label="Close"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                  {hasConversation ? (
                    <div
                      ref={listRef}
                      className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3 sm:px-5"
                    >
                      {messages.map((msg) => (
                        <m.div
                          key={msg.id}
                          className={cn('flex gap-2.5', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                        >
                          <div
                            className={cn(
                              'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border shadow-sm [corner-shape:squircle] rounded-xl',
                              msg.role === 'user'
                                ? 'border-slate-200/80 bg-slate-100/90 text-slate-600'
                                : 'border-violet-200/50 bg-violet-50/90 text-violet-600',
                            )}
                          >
                            {msg.role === 'user' ? <User className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                          </div>
                          <div
                            className={cn(
                              'max-w-[min(100%,17rem)] border px-3.5 py-2.5 text-xs leading-relaxed [corner-shape:squircle] rounded-2xl shadow-sm',
                              msg.role === 'user'
                                ? 'border-slate-200/90 bg-slate-900/95 text-white'
                                : 'border-white/50 bg-white/50 text-slate-800 backdrop-blur-sm',
                            )}
                          >
                            <RichText text={msg.text} variant={msg.role === 'user' ? 'user' : 'assistant'} />
                          </div>
                        </m.div>
                      ))}
                    </div>
                  ) : (
                    <div className="min-h-0 flex-1 space-y-2 overflow-y-auto border-b border-white/30 px-4 py-3 sm:px-5 sm:py-4">
                      <p className="text-[12px] leading-[1.55] text-slate-600 sm:text-[13px]">
                        Use the quick suggestions in the bar below, or type your own question. Answers use your current route
                        and, when you&apos;re signed in, a live read of your loaded sheet.
                      </p>
                    </div>
                  )}
                </div>

                <div className="shrink-0 space-y-2.5 border-t border-white/45 bg-gradient-to-b from-white/20 to-slate-50/30">
                  <div className="p-3.5 pb-0 sm:px-5 sm:pt-3.5">
                    <ChipRow busy={busy} onPick={onChip} />
                  </div>
                  <form
                    className="space-y-2.5 p-3.5 sm:px-5 sm:pb-4 sm:pt-0"
                    onSubmit={(e) => {
                      e.preventDefault()
                      send(input)
                    }}
                  >
                    <div className="flex items-end gap-2.5">
                      <input
                        ref={inputRef}
                        name="message"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask the assistant…"
                        className={cn('rounded-2xl py-2.5 [corner-shape:squircle]', glassInput)}
                        autoComplete="off"
                        disabled={busy}
                      />
                      <Button
                        type="submit"
                        size="icon"
                        className="h-11 w-11 shrink-0 translate-y-0 rounded-2xl border-0 bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25 [corner-shape:squircle] hover:from-violet-500 hover:to-fuchsia-500"
                        disabled={!input.trim() || busy}
                        aria-label="Send"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-center text-[9px] leading-relaxed text-slate-400/90 sm:text-[10px]">
                      On-device help · your messages are not sent to a cloud model
                    </p>
                  </form>
                </div>
              </m.div>
            ) : (
              <div
                key="ai-fab-block"
                className="pointer-events-auto relative h-14 w-14"
                onMouseEnter={() => setFabHover(true)}
                onMouseLeave={() => setFabHover(false)}
              >
                <div
                  className="absolute right-full top-0 z-0 flex h-14 min-w-0 max-w-[min(70vw,16rem)] items-center justify-end pr-2"
                  aria-hidden="true"
                >
                  {reduce ? (
                    <span
                      className={cn(
                        'whitespace-nowrap rounded-full border border-slate-200/90 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-md backdrop-blur',
                        !fabHover && 'sr-only',
                      )}
                    >
                      Have a question? ask here
                    </span>
                  ) : (
                    <m.div
                      className="flex h-9 max-w-full items-stretch justify-end overflow-hidden rounded-full border border-violet-200/70 bg-violet-50/95 pl-0 pr-0 shadow-md shadow-violet-500/10 backdrop-blur-sm"
                      initial={false}
                      style={{ transformOrigin: '100% 50%' }}
                      animate={
                        hintOpen
                          ? { maxWidth: 220, opacity: 1, x: 0 }
                          : { maxWidth: 0, opacity: 0, x: 6 }
                      }
                      transition={reduce ? { duration: 0.12 } : hintSpring}
                    >
                      <span className="whitespace-nowrap py-1.5 pl-3.5 pr-2 text-left text-xs font-medium leading-none text-slate-700 sm:py-2">
                        Have a question? ask here
                      </span>
                    </m.div>
                  )}
                </div>
                <m.button
                  type="button"
                  layout
                  layoutId={reduce ? undefined : LAYOUT_ID}
                  onClick={() => {
                    try {
                      sessionStorage.setItem(FAB_HINT_KEY, '1')
                    } catch {
                      // ignore
                    }
                    setHintTease(false)
                    setOpen(true)
                  }}
                  className={cn(
                    'absolute inset-0 z-10 box-border flex h-14 w-14 min-h-[3.5rem] min-w-[3.5rem] items-center justify-center text-white',
                    'rounded-full [border-radius:100%] border border-white/30',
                    'bg-gradient-to-br from-violet-600 via-fuchsia-600 to-indigo-600 shadow-xl ring-1 ring-inset ring-white/25',
                    'active:scale-[0.98] hover:scale-105',
                  )}
                  style={{
                    boxShadow: '0 12px 40px -8px rgba(109,40,217,0.55), 0 0 0 1px rgba(99,102,241,0.2)',
                    aspectRatio: 1,
                  }}
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                  transition={reduce ? { duration: 0.1 } : panelSpring}
                  aria-label="Open AI copilot. Have a question? Ask here."
                >
                  <Wand2 className="h-6 w-6 text-cyan-100" strokeWidth={1.4} />
                  <span className="sr-only">Open</span>
                </m.button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </div>,
    document.body,
  )
}
