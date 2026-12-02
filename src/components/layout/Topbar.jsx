import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext.jsx'

const titles = { '/': 'Dashboard', '/discover': 'Discover Businesses', '/leads': 'Lead Pipeline', '/outreach': 'AI Outreach', '/analytics': 'Analytics', '/settings': 'Settings' }

export function Topbar({ theme, setTheme, setMobileOpen }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, user } = useAuth()
  const displayName = profile?.displayName || user?.displayName || 'VinceScouts user'
  const email = profile?.email || user?.email || ''
  const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const submitSearch = (event) => {
    event.preventDefault()
    navigate(`/leads?search=${encodeURIComponent(searchTerm)}`)
    setSearchOpen(false)
  }
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--bg)]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
      <div className="flex min-w-0 items-center gap-3"><button onClick={() => setMobileOpen(true)} aria-label="Open navigation" className="rounded-lg p-2 text-muted transition hover-surface lg:hidden"><Menu size={19} /></button><div className="hidden h-4 w-px bg-[var(--line)] sm:block" /><div className="min-w-0"><p className="truncate text-sm font-semibold text-main">{titles[location.pathname] || 'Dashboard'}</p><p className="mt-0.5 hidden text-[10px] text-muted sm:block">Friday, November 27, 2026</p></div></div>
      <div className="flex items-center gap-2 sm:gap-3">{searchOpen ? <form onSubmit={submitSearch} className="surface flex h-9 items-center gap-2 rounded-lg px-2.5 text-muted sm:w-[220px]"><Search size={15} /><input autoFocus aria-label="Search leads" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search sample leads..." className="min-w-0 flex-1 bg-transparent text-xs text-main outline-none placeholder:text-muted" /><button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)} className="rounded p-1 hover-surface"><X size={13} /></button></form> : <button aria-label="Search leads" onClick={() => setSearchOpen(true)} className="surface flex h-9 items-center gap-2 rounded-lg px-2.5 text-muted transition hover-surface sm:w-[180px]"><Search size={15} /><span className="hidden flex-1 text-left text-xs sm:block">Quick search...</span><kbd className="hidden rounded border border-[var(--line)] px-1 py-0.5 text-[9px] sm:block">⌘ K</kbd></button>}<button aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded-lg p-2 text-muted transition hover-surface hover:text-main">{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button><div className="hidden h-7 w-px bg-[var(--line)] sm:block" /><div className="hidden items-center gap-2 text-xs font-medium text-soft md:flex">{profile?.photoURL ? <img src={profile.photoURL} alt="" className="h-7 w-7 rounded-full object-cover" /> : <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-blue-500 text-[9px] font-bold text-white">{initials || 'U'}</div>}<span className="max-w-28 truncate">{displayName}</span><span className="hidden max-w-40 truncate text-[10px] text-muted xl:block">{email}</span></div></div>
    </header>
  )
}
