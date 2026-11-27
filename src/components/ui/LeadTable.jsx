import { ArrowUpRight, Globe2 } from 'lucide-react'

const statusStyles = {
  New: 'bg-blue-500/10 text-blue-400 ring-blue-500/20',
  Contacted: 'bg-violet-500/10 text-violet-400 ring-violet-500/20',
  Qualified: 'bg-amber-500/10 text-amber-400 ring-amber-500/20',
  Replied: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20',
}

export function LeadTable({ leads, compact = false }) {
  return (
    <div className="thin-scrollbar overflow-x-auto">
      <table className="w-full min-w-[700px] text-left">
        <thead><tr className="border-b border-[var(--line)] text-[10px] font-bold uppercase tracking-[.12em] text-muted"><th className="px-5 py-3">Business</th><th className="px-3 py-3">Opportunity</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Fit score</th><th className="px-3 py-3">Est. project</th></tr></thead>
        <tbody className="divide-y divide-[var(--line)]">
          {leads.slice(0, compact ? 4 : leads.length).map((lead) => (
            <tr key={lead.name} className="group transition hover:bg-white/[.025]">
              <td className="px-5 py-3.5"><div className="flex items-center gap-3"><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${lead.color} text-sm font-bold text-white`}>{lead.initials}</div><div><p className="text-sm font-semibold text-main">{lead.name}</p><p className="mt-0.5 text-xs text-muted">{lead.category} · {lead.location}</p></div></div></td>
              <td className="px-3 py-3.5"><span className="inline-flex items-center gap-1.5 text-xs text-soft"><Globe2 size={13} className="text-muted" />{lead.website}</span></td>
              <td className="px-3 py-3.5"><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[lead.status] || statusStyles.New}`}>{lead.status}</span></td>
              <td className="px-3 py-3.5"><div className="flex items-center gap-2"><div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-700/50"><div className="h-full rounded-full bg-blue-400" style={{ width: `${lead.score}%` }} /></div><span className="text-xs font-semibold text-soft">{lead.score}</span></div></td>
              <td className="px-3 py-3.5 text-sm font-semibold text-main">{lead.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {leads.length === 0 && <div className="px-5 py-12 text-center text-sm text-muted">No sample leads match this filter.</div>}
      {!compact && leads.length > 0 && <p className="border-t border-[var(--line)] px-5 py-3 text-xs text-muted">Sample data for interface preview · {leads.length} businesses shown <ArrowUpRight size={12} className="ml-1 inline" /></p>}
    </div>
  )
}
