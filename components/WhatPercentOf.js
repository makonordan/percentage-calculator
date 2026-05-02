'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { calculateWhatPercent, formatNumber } from '@/lib/percentageCalculations'

const TABS = [
  { id: 'general', label: 'General',      partLabel: 'Part',         totalLabel: 'Whole',        partPh: '25',    totalPh: '200'   },
  { id: 'test',    label: 'Test Scores',  partLabel: 'Your Score',   totalLabel: 'Total Points', partPh: '78',    totalPh: '100'   },
  { id: 'budget',  label: 'Budget',       partLabel: 'Amount Spent', totalLabel: 'Total Budget', partPh: '350',   totalPh: '1200'  },
  { id: 'sales',   label: 'Sales Target', partLabel: 'Achieved',     totalLabel: 'Target',       partPh: '42000', totalPh: '50000' },
]

function gcd(a, b) {
  a = Math.abs(Math.round(a))
  b = Math.abs(Math.round(b))
  while (b) { const t = b; b = a % b; a = t }
  return a || 1
}

export default function WhatPercentOf() {
  const [tab, setTab]     = useState('general')
  const [part, setPart]   = useState('')
  const [total, setTotal] = useState('')
  const partRef = useRef(null)

  const currentTab = TABS.find(t => t.id === tab)

  useEffect(() => { partRef.current?.focus() }, [tab])

  const partNum  = parseFloat(part)
  const totalNum = parseFloat(total)
  const isValid  = !isNaN(partNum) && !isNaN(totalNum) && totalNum !== 0

  const pct     = isValid ? (partNum / totalNum) * 100 : null
  const decimal = isValid ? partNum / totalNum : null
  const lib     = isValid ? calculateWhatPercent(partNum, totalNum) : null

  let fracStr = null
  if (isValid && Number.isInteger(partNum) && Number.isInteger(totalNum)) {
    const g = gcd(Math.abs(partNum), Math.abs(totalNum))
    fracStr = `${partNum / g} / ${totalNum / g}`
  }

  function handleTabChange(id) {
    setTab(id)
    setPart('')
    setTotal('')
  }

  function handleReset() {
    setPart('')
    setTotal('')
    partRef.current?.focus()
  }

  return (
    <CalculatorShell
      title="What Percent Calculator"
      description="X is what percent of Y? Enter both values to find out."
      icon="🔢"
      result={isValid ? true : null}
      onReset={handleReset}
    >
      {/* ── Tab strip ───────────────────────────────────────────────────── */}
      <div className="flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1 mb-6">
        {TABS.map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => handleTabChange(t.id)}
            aria-pressed={tab === t.id}
            className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              tab === t.id
                ? 'bg-white text-indigo-700 shadow-sm border border-gray-200'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Inputs ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {currentTab.partLabel}
          </label>
          <input
            ref={partRef}
            type="number"
            inputMode="decimal"
            value={part}
            onChange={e => setPart(e.target.value)}
            placeholder={currentTab.partPh}
            aria-label={currentTab.partLabel}
            className="w-full h-12 px-4 text-xl font-bold border border-gray-300 border-l-4 border-l-indigo-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
        </div>

        <div className="shrink-0 flex items-center justify-center pb-0 sm:pb-2">
          <span className="text-gray-400 font-medium text-sm whitespace-nowrap">is what % of</span>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {currentTab.totalLabel}
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={total}
            onChange={e => setTotal(e.target.value)}
            placeholder={currentTab.totalPh}
            aria-label={currentTab.totalLabel}
            className="w-full h-12 px-4 text-xl font-bold border border-gray-300 border-l-4 border-l-indigo-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
        </div>
      </div>

      {/* ── Results ─────────────────────────────────────────────────────── */}
      {isValid && (
        <>
          <hr className="my-6 border-gray-100" />

          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 text-center mb-4">
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">Answer</p>
            <p className="text-5xl font-extrabold text-indigo-700 leading-none">
              {formatNumber(pct)}%
            </p>
            <p className="mt-2 text-sm text-indigo-500">
              {formatNumber(partNum)} is <strong>{formatNumber(pct)}%</strong> of {formatNumber(totalNum)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'As a decimal',  value: formatNumber(decimal)                    },
              { label: 'As a fraction', value: fracStr ?? `${partNum}/${totalNum}`       },
              { label: 'Remaining',     value: `${formatNumber(100 - pct)}%`             },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm font-bold text-gray-900">{value}</p>
              </div>
            ))}
          </div>

          <FormulaExplainer
            formula={lib?.formula ?? `(${formatNumber(partNum)} ÷ ${formatNumber(totalNum)}) × 100`}
            steps={lib?.steps ?? []}
            isOpen={false}
          />
        </>
      )}
    </CalculatorShell>
  )
}
