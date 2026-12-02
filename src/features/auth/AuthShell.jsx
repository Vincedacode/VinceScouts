import { Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

export function AuthShell({ eyebrow, title, description, children, footer }) {
  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
    <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[110px]" />
    <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[110px]" />
    <div className="relative w-full max-w-[430px]">
      <Link to="/login" className="mb-8 flex items-center justify-center gap-3" aria-label="VinceScouts sign in">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 text-white shadow-lg shadow-blue-900/30"><Zap size={20} fill="currentColor" /></span>
        <span className="font-display text-lg font-extrabold tracking-tight text-main">vince<span className="text-blue-400">scouts</span></span>
      </Link>
      <section className="surface rounded-2xl p-6 shadow-2xl shadow-black/20 sm:p-8">
        <div className="mb-6 text-center">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.18em] text-blue-400">{eyebrow}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-main">{title}</h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
        </div>
        {children}
      </section>
      {footer && <p className="mt-5 text-center text-xs text-muted">{footer}</p>}
      <p className="mt-8 text-center text-[10px] text-muted">VinceScouts · Client acquisition workspace</p>
    </div>
  </main>
}

export function AuthField({ label, id, error, ...inputProps }) {
  return <div className="space-y-1.5">
    {label && <label htmlFor={id} className="block text-xs font-semibold text-soft">{label}</label>}
    <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`w-full rounded-lg border bg-[var(--panel-2)] px-3.5 py-3 text-sm text-main outline-none transition placeholder:text-muted focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10 ${error ? 'border-rose-500/60' : 'border-[var(--line)]'}`} {...inputProps} />
    {error && <p id={`${id}-error`} className="text-xs text-rose-400">{error}</p>}
  </div>
}

export function AuthError({ children }) {
  if (!children) return null
  return <div role="alert" className="rounded-lg border border-rose-500/20 bg-rose-500/[.07] px-3.5 py-3 text-xs leading-relaxed text-rose-300">{children}</div>
}

export function GoogleSignInButton({ onClick, disabled, busy }) {
  return <button type="button" onClick={onClick} disabled={disabled || busy} className="flex w-full items-center justify-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--panel-2)] px-4 py-3 text-sm font-semibold text-main transition hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-60">
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white font-display text-[13px] font-extrabold text-blue-600">G</span>
    {busy ? 'Connecting to Google…' : 'Continue with Google'}
  </button>
}

export function AuthSubmitButton({ children, busy, disabled }) {
  return <button type="submit" disabled={disabled || busy} className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60">
    {busy && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}{busy ? 'Please wait…' : children}
  </button>
}
