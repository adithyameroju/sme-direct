import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { PageTransition } from '../../components/dashboard/PageTransition.jsx'
import {
  loadReminders,
  saveReminders,
  createReminderId,
} from '../../lib/remindersStorage.js'
import { upcomingFromSheet } from '../../lib/analyticsFromSheet.js'
import { useSheetDashboard } from '../../context/SheetDashboardContext.jsx'
import { GlassCard } from '../../components/dashboard/GlassCard.jsx'
import { sq } from '../../lib/dashboardUi.js'

export default function RemindersPage() {
  const { headers, rows } = useSheetDashboard()
  const [list, setList] = useState(() => loadReminders())
  const [title, setTitle] = useState('')
  const [due, setDue] = useState('')

  useEffect(() => {
    saveReminders(list)
  }, [list])

  const sheetUpcoming = upcomingFromSheet(headers, rows, 60)

  function addReminder(e) {
    e.preventDefault()
    if (!title.trim() || !due) return
    setList((prev) => [
      ...prev,
      { id: createReminderId(), title: title.trim(), dueISO: new Date(due).toISOString(), done: false },
    ])
    setTitle('')
    setDue('')
  }

  function remove(id) {
    setList((prev) => prev.filter((r) => r.id !== id))
  }

  function toggleDone(id) {
    setList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r)),
    )
  }

  const sorted = [...list].sort(
    (a, b) => new Date(a.dueISO).getTime() - new Date(b.dueISO).getTime(),
  )

  return (
    <PageTransition>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Reminders & meetings
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400 text-sm max-w-2xl">
            Personal reminders stay on this device. Upcoming dates are also read from your sheet when
            a date / RSD column is present.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard as="section" className="p-5">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Your reminders</h2>
            <form onSubmit={addReminder} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-500 mb-1">Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={`w-full border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm ${sq.md}`}
                  placeholder="Follow up with broker…"
                />
              </div>
              <div className="sm:w-44">
                <label className="block text-xs font-medium text-slate-500 mb-1">Due</label>
                <input
                  type="datetime-local"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                  className={`w-full border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm ${sq.md}`}
                />
              </div>
              <button
                type="submit"
                className={`inline-flex items-center justify-center gap-2 bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-500 ${sq.md}`}
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </form>
            <ul className="mt-6 divide-y divide-slate-100 dark:divide-slate-800">
              {sorted.length === 0 ? (
                <li className="py-8 text-center text-sm text-slate-500">No reminders yet.</li>
              ) : (
                sorted.map((r) => (
                  <li key={r.id} className="py-3 flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleDone(r.id)}
                      className={`text-left text-sm ${r.done ? 'line-through opacity-50' : 'text-slate-900 dark:text-white'}`}
                    >
                      <span className="font-medium">{r.title}</span>
                      <span className="block text-xs text-slate-500 mt-0.5 tabular-nums">
                        {new Date(r.dueISO).toLocaleString()}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(r.id)}
                      className={`p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 ${sq.md}`}
                      aria-label="Delete reminder"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))
              )}
            </ul>
          </GlassCard>

          <GlassCard as="section" className="p-5">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">From sheet (dates)</h2>
            <p className="text-xs text-slate-500 mt-1 mb-4">Next 60 days · inferred date column</p>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {sheetUpcoming.length === 0 ? (
                <li className="py-8 text-center text-sm text-slate-500">No upcoming dates found.</li>
              ) : (
                sheetUpcoming.map((u) => (
                  <li key={u.idx} className="py-3 text-sm flex justify-between gap-2">
                    <span className="font-medium text-slate-900 dark:text-white truncate">{u.label}</span>
                    <span className="text-xs text-slate-500 shrink-0 tabular-nums">
                      {u.date.toLocaleDateString()}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  )
}
