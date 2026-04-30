import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { ProjectAssistant } from './components/assistant/ProjectAssistant.jsx'
import SheetLiveLogin from './pages/SheetLiveLogin'
import DashboardLayout from './layout/DashboardLayout'
import OverviewPage from './pages/dashboard/OverviewPage'
import AnalyticsPage from './pages/dashboard/AnalyticsPage'
import DataPage from './pages/dashboard/DataPage'
import AlertsPage from './pages/dashboard/AlertsPage'
import ReportsPage from './pages/dashboard/ReportsPage'
import RemindersPage from './pages/dashboard/RemindersPage'

export default function App() {
  return (
    <ThemeProvider>
      <ProjectAssistant />
      <Routes>
        <Route path="/" element={<Navigate to="/sheet-live/overview" replace />} />
        <Route path="/sheet-live/login" element={<SheetLiveLogin />} />
        <Route path="/sheet-live" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/sheet-live/overview" replace />} />
          <Route path="overview" element={<OverviewPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="data" element={<DataPage />} />
          <Route path="alerts" element={<AlertsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="reminders" element={<RemindersPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/sheet-live/overview" replace />} />
      </Routes>
    </ThemeProvider>
  )
}
