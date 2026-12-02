import { useState } from 'react'
import { Sidebar } from './Sidebar.jsx'
import { Topbar } from './Topbar.jsx'

export default function AppLayout({ children, theme, setTheme }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  return <div className="min-h-screen"><Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /><div className={`min-h-screen transition-[margin] duration-300 ${collapsed ? 'lg:ml-[76px]' : 'lg:ml-[252px]'}`}><Topbar theme={theme} setTheme={setTheme} setMobileOpen={setMobileOpen} /><main className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-9"><div className="page-enter">{children}</div></main><footer className="px-4 pb-5 text-center text-[10px] text-muted sm:pl-8 lg:pl-10">VinceScouts <span className="px-1.5 text-blue-400">·</span> Sample data for interface preview <span className="px-1.5 text-blue-400">·</span> Authenticated workspace</footer></div></div>
}
