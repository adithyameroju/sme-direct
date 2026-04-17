import { Outlet } from 'react-router-dom'
import { SheetDashboardProvider, useSheetDashboard } from '../context/SheetDashboardContext.jsx'
import { DashboardChromeProvider } from '../context/DashboardChromeContext.jsx'
import { SidebarNav } from '../components/dashboard/SidebarNav.jsx'
import { TopBar } from '../components/dashboard/TopBar.jsx'

function DashboardChrome() {
  const { authChecked } = useSheetDashboard()

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400">
        <div className="text-center px-4">
          <div
            className="mx-auto h-11 w-11 rounded-full border-2 border-teal-500 border-t-transparent animate-spin"
            aria-hidden
          />
          <p className="mt-4 text-sm font-medium">Opening workspace…</p>
        </div>
      </div>
    )
  }

  return (
    <DashboardChromeProvider>
    <div className="min-h-screen flex bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <SidebarNav />
      <div className="relative flex-1 flex flex-col min-w-0 lg:pl-0">
        {/* Ambient depth — Linear / Vercel–inspired mesh */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden
        >
          <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-teal-500/[0.08] blur-3xl dark:bg-teal-400/[0.09]" />
          <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-3xl dark:bg-cyan-400/[0.08]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-40%,rgba(20,184,166,0.1),transparent_55%)] dark:bg-[radial-gradient(ellipse_120%_80%_at_50%_-40%,rgba(45,212,191,0.11),transparent_50%)]" />
        </div>
        <TopBar />
        <div className="relative flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
    </DashboardChromeProvider>
  )
}

export default function DashboardLayout() {
  return (
    <SheetDashboardProvider>
      <DashboardChrome />
    </SheetDashboardProvider>
  )
}
