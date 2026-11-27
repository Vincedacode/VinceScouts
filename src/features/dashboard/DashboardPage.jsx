import { ArrowRight, BriefcaseBusiness, Compass, MailCheck, Target, TrendingUp, Users, Zap } from 'lucide-react'
import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { ActivityFeed } from '../../components/ui/ActivityFeed.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { LeadTable } from '../../components/ui/LeadTable.jsx'
import { PageHeader } from '../../components/ui/PageHeader.jsx'
import { ChartLegend } from '../../components/ui/ChartLegend.jsx'
import { StatCard } from '../../components/ui/StatCard.jsx'
import { sampleLeads } from '../../data/sampleData.js'

const WeeklyChart = lazy(() => import('../../components/ui/WeeklyChart.jsx').then((module) => ({ default: module.WeeklyChart })))

export function DashboardPage() {
  return <>
    <PageHeader eyebrow="Friday, November 27, 2026" title="Good morning, Jordan 👋" description="Here's what's happening with your client pipeline today." action={<Link to="/discover"><Button icon={Compass}>Discover businesses</Button></Link>} />
    <div className="mb-6 flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/[.06] px-3.5 py-2.5 text-[11px] text-blue-300"><span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">Preview</span> All businesses and activity below are fictional sample data. No live integrations are connected.</div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Total leads" value="248" change="12.8%" icon={Users} tone="blue" subtext="vs. last 30 days" /><StatCard label="Contacted" value="86" change="8.2%" icon={MailCheck} tone="violet" subtext="34.7% of total leads" /><StatCard label="Reply rate" value="24.6%" change="3.1%" icon={TrendingUp} tone="emerald" subtext="vs. last 30 days" /><StatCard label="Pipeline value" value="$24.8k" change="18.4%" icon={BriefcaseBusiness} tone="amber" subtext="Across 18 active leads" /></div>
    <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-[1.65fr_1fr]">
      <section className="surface rounded-xl p-4 sm:p-5"><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-sm font-semibold text-main">Lead activity</h2><p className="mt-1 text-[11px] text-muted">Prospecting overview · This week</p></div><ChartLegend /></div><Suspense fallback={<div className="h-[218px] animate-pulse rounded-lg bg-[var(--panel-2)]" />}><WeeklyChart /></Suspense><p className="mt-2 text-[10px] text-muted">Sample activity counts for illustration only.</p></section>
      <section className="surface rounded-xl p-4 sm:p-5"><div className="mb-3"><h2 className="text-sm font-semibold text-main">Recent activity</h2><p className="mt-1 text-[11px] text-muted">Latest pipeline updates</p></div><ActivityFeed /></section>
    </div>
    <section className="surface mt-5 overflow-hidden rounded-xl"><div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"><div><h2 className="text-sm font-semibold text-main">Recent leads</h2><p className="mt-1 text-[11px] text-muted">Your latest business opportunities</p></div><Link to="/leads"><Button variant="secondary" className="!px-3 !py-2 text-xs">View all leads <ArrowRight size={13} /></Button></Link></div><LeadTable leads={sampleLeads} compact /></section>
    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2"><Link to="/discover" className="group surface flex items-center gap-4 rounded-xl p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-500/40"><span className="rounded-xl bg-blue-500/10 p-3 text-blue-400"><Target size={20} /></span><span className="flex-1"><span className="block text-sm font-semibold text-main">Find your next client</span><span className="mt-1 block text-xs text-muted">Explore local businesses that need a better website.</span></span><ArrowRight size={16} className="text-muted transition group-hover:translate-x-1 group-hover:text-blue-400" /></Link><Link to="/outreach" className="group surface flex items-center gap-4 rounded-xl p-4 transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/40"><span className="rounded-xl bg-violet-500/10 p-3 text-violet-400"><Zap size={20} /></span><span className="flex-1"><span className="block text-sm font-semibold text-main">Draft a thoughtful outreach</span><span className="mt-1 block text-xs text-muted">Create a personal message for a sample lead.</span></span><ArrowRight size={16} className="text-muted transition group-hover:translate-x-1 group-hover:text-violet-400" /></Link></div>
  </>
}
