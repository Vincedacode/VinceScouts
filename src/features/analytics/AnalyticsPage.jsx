import { lazy, Suspense } from 'react'
import { ArrowUpRight, BriefcaseBusiness, MailCheck, Target, Users } from 'lucide-react'
import { PageHeader } from '../../components/ui/PageHeader.jsx'
import { StatCard } from '../../components/ui/StatCard.jsx'

const AnalyticsCharts = lazy(() => import('./AnalyticsCharts.jsx').then((module) => ({ default: module.AnalyticsCharts })))

export function AnalyticsPage() {
  return <>
    <PageHeader eyebrow="Performance" title="Analytics" description="Understand how your sample pipeline is moving from discovery to reply." />
    <div className="mb-5 flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/[.06] px-3.5 py-2.5 text-[11px] text-amber-300"><span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">Sample</span> Every metric and chart is illustrative sample data.</div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Leads discovered" value="114" change="12.8%" icon={Users} tone="blue" subtext="Last 7 days" />
      <StatCard label="Outreach sent" value="68" change="8.2%" icon={MailCheck} tone="violet" subtext="Last 7 days" />
      <StatCard label="Reply rate" value="24.6%" change="3.1%" icon={Target} tone="emerald" subtext="Sample response rate" />
      <StatCard label="Projects won" value="5" change="1" icon={BriefcaseBusiness} tone="amber" subtext="Illustrative pipeline" />
    </div>
    <Suspense fallback={<div className="mt-5 h-[440px] animate-pulse rounded-xl bg-[var(--panel-2)]" />}><AnalyticsCharts /></Suspense>
    <section className="surface mt-4 flex flex-wrap items-center gap-3 rounded-xl p-4"><span className="rounded-lg bg-blue-500/10 p-2 text-blue-400"><ArrowUpRight size={16} /></span><p className="flex-1 text-xs text-muted">These charts are powered by local sample values for the Phase 1 preview. Analytics will reflect real records after the data layer is implemented.</p></section>
  </>
}
