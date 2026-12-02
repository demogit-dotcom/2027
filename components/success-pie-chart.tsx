'use client'

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

const data = [
  { name: 'Developers & Real Estate', value: 300, color: '#76aa3d' },
  { name: 'Commercial Buildings', value: 95, color: '#171727' },
  { name: 'Banking Services', value: 98, color: '#748276' },
  { name: 'Institutional', value: 100, color: '#b5c9a0' },
]

const total = data.reduce((sum, item) => sum + item.value, 0)

export function SuccessPieChart() {
  return (
    <div className="mt-8 grid items-center gap-8 border border-slate-200 bg-white p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-10">
      <div className="h-64 w-full sm:h-72" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius="58%" outerRadius="85%" paddingAngle={2}>
              {data.map((item) => <Cell key={item.name} fill={item.color} />)}
            </Pie>
            <Tooltip formatter={(value) => `${value} (${((Number(value) / total) * 100).toFixed(2)}%)`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="flex flex-col gap-4" aria-label="Organizations served by sector">
        {data.map((item) => (
          <li key={item.name} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 text-sm text-slate-700 last:border-0 last:pb-0">
            <span className="flex items-center gap-3"><span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: item.color }} aria-hidden="true" />{item.name}</span>
            <span className="shrink-0 font-medium text-slate-900">{item.value} <span className="font-normal text-slate-500">({((item.value / total) * 100).toFixed(2)}%)</span></span>
          </li>
        ))}
      </ul>
    </div>
  )
}
