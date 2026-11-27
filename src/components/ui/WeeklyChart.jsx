import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { sampleWeekly } from '../../data/sampleData.js'

export function WeeklyChart() {
  return <div className="h-[218px] w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={sampleWeekly} margin={{ top: 8, right: 0, left: -24, bottom: 0 }} barGap={4}><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 5" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} dy={10} /><Tooltip cursor={{ fill: 'rgba(148,163,184,.06)' }} contentStyle={{ background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 10, color: 'var(--text)', fontSize: 12 }} /><Bar dataKey="found" name="Found" fill="#3787ff" radius={[4, 4, 0, 0]} maxBarSize={13} /><Bar dataKey="contacted" name="Contacted" fill="#7967ef" radius={[4, 4, 0, 0]} maxBarSize={13} /></BarChart></ResponsiveContainer></div>
}

