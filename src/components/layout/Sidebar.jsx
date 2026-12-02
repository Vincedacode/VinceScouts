import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Activity, Bot, ChevronLeft, ChevronRight, Compass, LayoutDashboard, LogOut, Settings, Target, Zap } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext.jsx'

const navigation = [
  { label: 'Overview', items: [{ label: 'Dashboard', to: '/', icon: LayoutDashboard }, { label: 'Discover', to: '/discover', icon: Compass }, { label: 'Leads', to: '/leads', icon: Target, badge: '12' }] },
  { label: 'Growth', items: [{ label: 'AI Outreach', to: '/outreach', icon: Bot, badge: 'NEW' }, { label: 'Analytics', to: '/analytics', icon: Activity }] },
]

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const [workspaceOpen, setWorkspaceOpen] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const { profile, profileError, user, signOut } = useAuth()
  const displayName = profile?.displayName || user?.displayName || 'VinceScouts user'
  const email = profile?.email || user?.email || ''
  const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

  const handleSignOut = async () => {
    setLogoutError('')
    try {
      await signOut()
    } catch {
      setLogoutError('Could not sign out. Please try again.')
    }
  }
  return (
    <>
      {mobileOpen && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-950/65 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[var(--line)] bg-[var(--bg)] transition-all duration-300 ${collapsed ? 'w-[76px]' : 'w-[252px]'} ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className={`flex h-[76px] items-center border-b border-[var(--line)] ${collapsed ? 'justify-center px-3' : 'gap-3 px-5'}`}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 shadow-lg shadow-blue-900/30"><Zap size={19} fill="white" className="text-white" /></div>
          {!collapsed && <div className="min-w-0"><p className="font-display text-[15px] font-extrabold tracking-tight text-main">vince<span className="text-blue-400">scouts</span></p><p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[.2em] text-muted">Client acquisition</p></div>}
          <button onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="absolute -right-3 top-[84px] hidden h-6 w-6 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-muted shadow-md transition hover:text-main lg:flex">{collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}</button>
        </div>
        <div className={`mx-3 mt-4 ${collapsed ? 'hidden' : ''}`}>
          <button onClick={() => setWorkspaceOpen(!workspaceOpen)} className="surface flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover-surface">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-bold text-white">VC</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-main">Vince Creative</p><p className="mt-0.5 text-[10px] text-muted">Free workspace</p></div><ChevronRight size={14} className={`text-muted transition ${workspaceOpen ? 'rotate-90' : ''}`} />
          </button>
          {workspaceOpen && <p className="px-3 py-2 text-[11px] text-muted">Sample workspace · Team switching coming later</p>}
        </div>
        <nav className="thin-scrollbar flex-1 space-y-6 overflow-y-auto px-3 py-6">
          {navigation.map((group) => <div key={group.label}><p className={`mb-2 px-3 text-[9px] font-bold uppercase tracking-[.16em] text-muted ${collapsed ? 'text-center' : ''}`}>{collapsed ? '···' : group.label}</p><div className="space-y-1">{group.items.map(({ label, to, icon: Icon, badge }) => <NavLink key={to} to={to} end={to === '/'} title={collapsed ? label : undefined} onClick={() => setMobileOpen(false)} className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition duration-200 ${collapsed ? 'justify-center' : ''} ${isActive ? 'bg-blue-500/10 text-blue-400 ring-1 ring-inset ring-blue-500/10' : 'text-muted hover:bg-white/[.035] hover:text-main'}`}><Icon size={17} strokeWidth={1.8} /><span className={collapsed ? 'hidden' : 'flex-1'}>{label}</span>{badge && !collapsed && <span className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold ${badge === 'NEW' ? 'bg-blue-500/15 text-blue-400' : 'bg-slate-700/50 text-slate-400'}`}>{badge}</span>}</NavLink>)}</div></div>)}
          <div><p className={`mb-2 px-3 text-[9px] font-bold uppercase tracking-[.16em] text-muted ${collapsed ? 'text-center' : ''}`}>{collapsed ? '···' : 'Manage'}</p><NavLink to="/settings" title={collapsed ? 'Settings' : undefined} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${collapsed ? 'justify-center' : ''} ${isActive ? 'bg-blue-500/10 text-blue-400' : 'text-muted hover:bg-white/[.035] hover:text-main'}`}><Settings size={17} strokeWidth={1.8} /><span className={collapsed ? 'hidden' : ''}>Settings</span></NavLink></div>
        </nav>
        {!collapsed && <div className="m-3 rounded-xl border border-blue-500/15 bg-gradient-to-br from-blue-500/10 to-indigo-500/5 p-3.5"><div className="mb-2 flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/20 text-blue-400"><Zap size={13} fill="currentColor" /></span><span className="text-xs font-semibold text-main">Pro tip</span></div><p className="text-[11px] leading-relaxed text-muted">Businesses without a website are <span className="text-blue-400">3× more likely</span> to need yours.</p><p className="mt-2 text-[9px] text-muted">Sample insight for interface preview.</p></div>}
        <div className={`border-t border-[var(--line)] p-3 ${collapsed ? 'flex flex-col items-center gap-2' : ''}`}>
          <div className={`flex items-center gap-3 rounded-lg p-2 ${collapsed ? 'justify-center' : ''}`}>
            {profile?.photoURL ? <img src={profile.photoURL} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" /> : <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-blue-500 text-[10px] font-bold text-white">{initials || 'U'}</div>}
            {!collapsed && <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-main">{displayName}</p><p className="truncate text-[10px] text-muted">{email}</p></div>}
            <button type="button" title="Sign out" aria-label="Sign out" onClick={handleSignOut} className="rounded-md p-2 text-muted transition hover:bg-rose-500/10 hover:text-rose-400"><LogOut size={15} /></button>
          </div>
          {logoutError && !collapsed && <p role="alert" className="px-2 text-[10px] text-rose-400">{logoutError}</p>}
          {profileError && !collapsed && <p role="status" className="px-2 text-[10px] leading-relaxed text-amber-400">{profileError}</p>}
        </div>
      </aside>
    </>
  )
}
