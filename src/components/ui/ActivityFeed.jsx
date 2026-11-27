import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { sampleActivity } from '../../data/sampleData.js'

const icons = { lead: MapPin, reply: Mail, sent: ArrowUpRight }

export function ActivityFeed() {
  return <div className="divide-y divide-[var(--line)]">{sampleActivity.map((item) => { const Icon = icons[item.type]; return <div key={item.title} className="flex gap-3 py-3.5 first:pt-1 last:pb-0"><span className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${item.color}/10 text-soft`}><Icon size={14} /></span><div className="min-w-0 flex-1"><p className="text-xs font-semibold text-main">{item.title}</p><p className="mt-1 truncate text-[11px] text-muted">{item.detail}</p></div><span className="whitespace-nowrap pt-0.5 text-[10px] text-muted">{item.time}</span></div> })}</div>
}
