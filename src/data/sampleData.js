// Fictional sample records for the Phase 1 interface only. No live business data.
export const sampleLeads = [
  { name: 'Juniper & Co.', category: 'Independent café', location: 'Austin, TX', status: 'New', score: 94, initials: 'J', color: 'from-amber-500 to-orange-500', website: 'No website found', added: '2 hours ago', value: '$2,400' },
  { name: 'Northstar Dental', category: 'Dental practice', location: 'Austin, TX', status: 'Contacted', score: 89, initials: 'N', color: 'from-blue-500 to-cyan-500', website: 'Outdated site', added: 'Yesterday', value: '$4,800' },
  { name: 'Little Fern Studio', category: 'Florist', location: 'Round Rock, TX', status: 'Qualified', score: 86, initials: 'F', color: 'from-emerald-500 to-teal-500', website: 'No website found', added: 'Yesterday', value: '$1,800' },
  { name: 'Good Day Pilates', category: 'Fitness studio', location: 'Austin, TX', status: 'Replied', score: 82, initials: 'G', color: 'from-fuchsia-500 to-pink-500', website: 'Slow mobile site', added: '2 days ago', value: '$3,200' },
  { name: 'Marlow Home Care', category: 'Home services', location: 'Cedar Park, TX', status: 'New', score: 77, initials: 'M', color: 'from-violet-500 to-indigo-500', website: 'Needs a website', added: '3 days ago', value: '$3,600' },
]

export const sampleActivity = [
  { type: 'lead', title: 'New opportunity found', detail: 'Juniper & Co. · Austin, TX', time: '2 hours ago', color: 'bg-blue-400' },
  { type: 'reply', title: 'Positive reply received', detail: 'Good Day Pilates · “Let’s talk!”', time: '5 hours ago', color: 'bg-emerald-400' },
  { type: 'sent', title: 'Outreach email sent', detail: 'Northstar Dental · Intro sequence', time: 'Yesterday', color: 'bg-violet-400' },
  { type: 'lead', title: 'Lead moved to qualified', detail: 'Little Fern Studio · Round Rock, TX', time: 'Yesterday', color: 'bg-amber-400' },
]

export const sampleWeekly = [
  { day: 'Mon', found: 12, contacted: 7 }, { day: 'Tue', found: 18, contacted: 11 },
  { day: 'Wed', found: 14, contacted: 9 }, { day: 'Thu', found: 24, contacted: 14 },
  { day: 'Fri', found: 20, contacted: 12 }, { day: 'Sat', found: 9, contacted: 5 },
  { day: 'Sun', found: 15, contacted: 8 },
]
