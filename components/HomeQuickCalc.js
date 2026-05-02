'use client'

import { useState } from 'react'
import Link from 'next/link'
import { formatNumber } from '@/lib/percentageCalculations'

const TABS = [
  { id: 0, label: 'X% of Y',   href: '/tools/percentage-of'      },
  { id: 1, label: '% Change',  href: '/tools/percentage-change'   },
  { id: 2, label: 'Discount',  href: '/tools/discount-calculator' },
]

export default function HomeQuickCalc() {
  const [tab, setTab] = useState(0)

  // Tab 0 — What is X% of Y?
  const [pct0, setPct0] = useState('')
  const [num0, setNum0] = useState('')

  // Tab 1 — Percentage Change
  const [old1, setOld1] = useState('')
  const [new1, setNew1] = useState('')

  // Tab 2 — Discount
  const [price2, setPrice2]  = useState('')
  const [disc2,  setDisc2]   = useState('')

  // Results
  const p0 = parseFloat(pct0), n0 = parseFloat(num0)
  const r0 = !isNaN(p0) && !isNaN(n0) ? (p0 / 100) * n0 : null

  const o1 = parseFloat(old1), v1 = parseFloat(new1)
  const r1 = !isNaN(o1) && !isNaN(v1) && o1 !== 0
    ? ((v1 - o1) / Math.abs(o1)) * 100 : null

  const pr2 = parseFloat(price2), d2 = parseFloat(disc2)
  const sale2    = !isNaN(pr2) && !isNaN(d2) ? pr2 * (1 - d2 / 100) : null
  const savings2 = sale2 !== null ? pr2 - sale2 : null

  const INPUT = 'h-10 px-3 font-bold border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent w-full'
  const fullHref = TABS[tab].href

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

      {/* ── Tab bar ─────────────────────────────────────────────────────── */}
      <div className="flex border-b border-gray-100">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              tab === id
                ? 'text-indigo-700 border-b-2 border-indigo-600 bg-indigo-50/60'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <div className="p-5">

        {/* Tab 0 — X% of Y */}
        {tab === 0 && (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500">What is</span>
              <input
                type="number" inputMode="decimal"
                value={pct0} onChange={e => setPct0(e.target.value)}
                placeholder="15" aria-label="Percentage"
                className="w-20 text-center h-10 px-2 font-bold border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              />
              <span className="text-sm text-gray-500">% of</span>
              <input
                type="number" inputMode="decimal"
                value={num0} onChange={e => setNum0(e.target.value)}
                placeholder="200" aria-label="Number"
                className="w-24 text-center h-10 px-2 font-bold border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              />
              <span className="text-sm text-gray-500">?</span>
            </div>
            <div className="mt-4 flex items-end justify-between gap-4">
              {r0 !== null ? (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Answer</p>
                  <p className="text-4xl font-extrabold text-indigo-700 leading-none">
                    {formatNumber(r0)}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">Enter both values to see result</p>
              )}
              <Link href={fullHref} className="shrink-0 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors whitespace-nowrap">
                Full calculator →
              </Link>
            </div>
          </>
        )}

        {/* Tab 1 — % Change */}
        {tab === 1 && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Old Value</label>
                <input type="number" inputMode="decimal" value={old1} onChange={e => setOld1(e.target.value)} placeholder="50" aria-label="Old value" className={INPUT} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">New Value</label>
                <input type="number" inputMode="decimal" value={new1} onChange={e => setNew1(e.target.value)} placeholder="75" aria-label="New value" className={INPUT} />
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between gap-4">
              {r1 !== null ? (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">% Change</p>
                  <p className={`text-4xl font-extrabold leading-none ${r1 >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {r1 > 0 ? '+' : ''}{formatNumber(r1)}%
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">Enter both values to see result</p>
              )}
              <Link href={fullHref} className="shrink-0 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors whitespace-nowrap">
                Full calculator →
              </Link>
            </div>
          </>
        )}

        {/* Tab 2 — Discount */}
        {tab === 2 && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Original Price</label>
                <input type="number" inputMode="decimal" value={price2} onChange={e => setPrice2(e.target.value)} placeholder="120" aria-label="Original price" className={INPUT} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Discount</label>
                <div className="relative">
                  <input type="number" inputMode="decimal" value={disc2} onChange={e => setDisc2(e.target.value)} placeholder="25" aria-label="Discount percentage" className={`${INPUT} pr-7`} />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">%</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between gap-4">
              {sale2 !== null ? (
                <div className="flex gap-5">
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Sale Price</p>
                    <p className="text-3xl font-extrabold text-emerald-600 leading-none">{formatNumber(sale2)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">You Save</p>
                    <p className="text-3xl font-extrabold text-rose-500 leading-none">{formatNumber(savings2)}</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">Enter both values to see result</p>
              )}
              <Link href={fullHref} className="shrink-0 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors whitespace-nowrap">
                Full calculator →
              </Link>
            </div>
          </>
        )}

      </div>
    </div>
  )
}
