import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function StatCard({ label, value, change, icon: Icon, tone = 'blue', subtext }) {
  const tones = { blue: 'bg-blue-500/10 text-blue-400', emerald: 'bg-emerald-500/10 text-emerald-400', violet: 'bg-violet-500/10 text-violet-400', amber: 'bg-amber-500/10 text-amber-400' }
  const positive = !String(change).startsWith('-')
  return (
    <div className="surface rounded-xl p-4 transition duration-200 hover:-translate-y-0.5 hover:border-slate-600 sm:p-5">
      <div className="flex items-start justify-between gap-2"><p className="text-sm font-medium text-muted">{label}</p><span className={`rounded-lg p-2 ${tones[tone]}`}><Icon size={17} /></span></div>
      <div className="mt-4 flex items-baseline gap-2"><p className="font-display text-[26px] font-bold tracking-tight text-main">{value}</p>{change && <span className={`inline-flex items-center text-xs font-semibold ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>{positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{String(change).replace('-', '')}</span>}</div>
      {subtext && <p className="mt-1 text-xs text-muted">{subtext}</p>}
    </div>
  )
}
