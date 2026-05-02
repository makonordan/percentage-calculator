'use client'

'use client'

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer,
} from 'recharts'

// ─── Pie: inline percentage label inside each segment ────────────────────────

const RADIAN = Math.PI / 180

function PieLabel({ cx, cy, midAngle, innerRadius, outerRadius, percent }) {
  if (percent < 0.07) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text
      x={x} y={y} fill="white"
      textAnchor="middle" dominantBaseline="central"
      fontSize={12} fontWeight={700}
    >
      {(percent * 100).toFixed(1)}%
    </text>
  )
}

// ─── Bar: value label above each bar ─────────────────────────────────────────

function BarValueLabel({ x, y, width, value, unit }) {
  if (value == null) return null
  return (
    <text
      x={x + width / 2} y={y - 5}
      textAnchor="middle" fontSize={11}
      fill="#374151" fontWeight={600}
    >
      {value}{unit}
    </text>
  )
}

// ─── Shared tooltip style ─────────────────────────────────────────────────────

const tooltipStyle = {
  fontSize: 13,
  borderRadius: 8,
  border: '1px solid #e5e7eb',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
}

// ─── Type 1: Pie ──────────────────────────────────────────────────────────────

function PieChartView({ data, title, unit }) {
  return (
    <div>
      {title && (
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center mb-3">
          {title}
        </p>
      )}
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={95}
            paddingAngle={data.length > 1 ? 2 : 0}
            dataKey="value"
            labelLine={false}
            label={PieLabel}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value}${unit}`, name]}
            contentStyle={tooltipStyle}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Custom legend: shows both name and value */}
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 mt-1">
        {data.map((entry, i) => (
          <div key={i} className="flex items-center gap-1.5 text-sm text-gray-600">
            <span
              className="w-3 h-3 rounded-sm shrink-0"
              style={{ backgroundColor: entry.color }}
              aria-hidden="true"
            />
            <span>{entry.name}:</span>
            <span className="font-semibold text-gray-900">{entry.value}{unit}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Type 2: Bar ──────────────────────────────────────────────────────────────

function BarChartView({ data, title, unit }) {
  return (
    <div>
      {title && (
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center mb-3">
          {title}
        </p>
      )}
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 22, right: 12, left: 12, bottom: 4 }}>
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis hide />
          <Tooltip
            formatter={(value, name) => [`${value}${unit}`, name]}
            contentStyle={tooltipStyle}
            cursor={{ fill: 'rgba(0,0,0,0.04)' }}
          />
          <Bar
            dataKey="value"
            radius={[4, 4, 0, 0]}
            label={<BarValueLabel unit={unit} />}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

// ─── Type 3: Comparison ───────────────────────────────────────────────────────

function ComparisonView({ data, title, unit }) {
  if (data.length < 2) return null

  const [before, after] = data
  const maxVal = Math.max(Math.abs(before.value), Math.abs(after.value), 1)
  const diff = after.value - before.value
  const relativePct = before.value !== 0
    ? (diff / Math.abs(before.value)) * 100
    : null

  return (
    <div>
      {title && (
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          {title}
        </p>
      )}

      <div className="space-y-4">
        {data.slice(0, 2).map((entry, i) => (
          <div key={i}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-gray-600">{entry.name}</span>
              <span className="text-sm font-bold" style={{ color: entry.color }}>
                {entry.value}{unit}
              </span>
            </div>
            <div className="h-7 bg-gray-100 rounded-lg overflow-hidden" aria-hidden="true">
              <div
                className="h-full rounded-lg transition-all duration-500"
                style={{
                  width: `${(Math.abs(entry.value) / maxVal) * 100}%`,
                  backgroundColor: entry.color,
                  minWidth: entry.value !== 0 ? 4 : 0,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Difference callout */}
      <div
        className={`mt-4 flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold ${
          diff > 0 ? 'bg-green-50 text-green-700' :
          diff < 0 ? 'bg-red-50 text-red-700' :
          'bg-gray-50 text-gray-600'
        }`}
      >
        <span aria-hidden="true" className="text-base leading-none">
          {diff > 0 ? '▲' : diff < 0 ? '▼' : '●'}
        </span>
        <span>
          {diff > 0 ? '+' : ''}{diff}{unit} change
          {relativePct !== null && (
            <span className="font-normal ml-1 opacity-75">
              ({diff > 0 ? '+' : ''}{relativePct.toFixed(1)}% relative)
            </span>
          )}
        </span>
      </div>
    </div>
  )
}

// ─── Public API ───────────────────────────────────────────────────────────────

export default function PercentageChart({ type = 'pie', data, title, unit = '%' }) {
  if (!data || data.length === 0) return null

  if (type === 'pie')        return <PieChartView   data={data} title={title} unit={unit} />
  if (type === 'bar')        return <BarChartView   data={data} title={title} unit={unit} />
  if (type === 'comparison') return <ComparisonView data={data} title={title} unit={unit} />
  return null
}
