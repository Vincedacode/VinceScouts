import { Suspense, lazy, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'

const DashboardPage = lazy(() => import('../features/dashboard/DashboardPage.jsx').then((module) => ({ default: module.DashboardPage })))
const DiscoverPage = lazy(() => import('../features/discovery/DiscoverPage.jsx').then((module) => ({ default: module.DiscoverPage })))
const LeadsPage = lazy(() => import('../features/leads/LeadsPage.jsx').then((module) => ({ default: module.LeadsPage })))
const OutreachPage = lazy(() => import('../features/outreach/OutreachPage.jsx').then((module) => ({ default: module.OutreachPage })))
const AnalyticsPage = lazy(() => import('../features/analytics/AnalyticsPage.jsx').then((module) => ({ default: module.AnalyticsPage })))
const SettingsPage = lazy(() => import('../features/settings/SettingsPage.jsx').then((module) => ({ default: module.SettingsPage })))

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('vince-theme') || 'dark')
  useEffect(() => localStorage.setItem('vince-theme', theme), [theme])

  return (
    <div className={`app-shell min-h-screen ${theme}`}>
      <AppLayout theme={theme} setTheme={setTheme}>
        <Suspense fallback={<div className="surface rounded-xl p-8 text-center text-sm text-muted">Loading workspace…</div>}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/leads" element={<LeadsPage />} />
            <Route path="/outreach" element={<OutreachPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage theme={theme} setTheme={setTheme} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AppLayout>
    </div>
  )
}
