'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import ResultDisplay from './ResultDisplay'
import FormulaExplainer from './FormulaExplainer'
import {
  calculatePercentageChange,
  validateInputs,
  formatNumber,
} from '@/lib/percentageCalculations'

const TABS = [
  {
    id: 'general',
    label: 'General',
    oldLabel: 'Original Value',
    newLabel: 'New Value',
    oldPlaceholder: '100',
    newPlaceholder: '120',
    btnText: 'Calculate',
  },
  {
    id: 'price',
    label: 'Price Change',
    oldLabel: 'Original Price',
    newLabel: 'New Price',
    oldPlaceholder: '50',
    newPlaceholder: '65',
    btnText: 'Calculate Change',
  },
  {
    id: 'weight',
    label: 'Weight Loss',
    oldLabel: 'Starting Weight',
    newLabel: 'Current Weight',
    oldPlaceholder: '200',
    newPlaceholder: '185',
    btnText: 'Calculate Change',
  },
  {
    id: 'salary',
    label: 'Salary',
    oldLabel: 'Old Salary',
    newLabel: 'New Salary',
    oldPlaceholder: '50000',
    newPlaceholder: '55000',
    btnText: 'Calculate Change',
  },
  {
    id: 'sales',
    label: 'Sales',
    oldLabel: 'Last Period',
    newLabel: 'This Period',
    oldPlaceholder: '10000',
    newPlaceholder: '12500',
    btnText: 'Calculate Change',
  },
]

export default function PercentageChange() {
  const [activeTab, setActiveTab] = useState(0)
  const [oldValue, setOldValue] = useState('')
  const [newValue, setNewValue] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const oldRef = useRef(null)

  useEffect(() => {
    oldRef.current?.focus()
  }, [])

  const tab = TABS[activeTab]

  function handleTabChange(index) {
    setActiveTab(index)
    setOldValue('')
    setNewValue('')
    setResult(null)
    setError('')
  }

  function calculate() {
    const { valid, errors } = validateInputs(
      { value: oldValue, label: tab.oldLabel, notZero: true },
      { value: newValue, label: tab.newLabel }
    )
    if (!valid) {
      setError(errors[0])
      setResult(null)
      return
    }
    setError('')

    const oNum = parseFloat(oldValue)
    const nNum = parseFloat(newValue)
    const lib = calculatePercentageChange(oNum, nNum)
    const absResult = Math.abs(lib.result)
    const isIncrease = lib.direction === 'increase'
    const isDecrease = lib.direction === 'decrease'

    const sign = isIncrease ? '+' : isDecrease ? '−' : ''
    const color = isIncrease ? 'green' : isDecrease ? 'red' : 'blue'

    setResult({
      ...lib,
      oNum,
      nNum,
      absResult,
      primaryResult: `${sign}${formatNumber(absResult)}%`,
      primaryLabel: isIncrease
        ? `increase from ${formatNumber(oNum)} to ${formatNumber(nNum)}`
        : isDecrease
        ? `decrease from ${formatNumber(oNum)} to ${formatNumber(nNum)}`
        : `no change (both values are ${formatNumber(oNum)})`,
      secondaryResults: [
        {
          label: 'Absolute Change',
          value: `${lib.absoluteChange >= 0 ? '+' : '−'}${formatNumber(Math.abs(lib.absoluteChange))}`,
        },
        {
          label: 'Original Value',
          value: formatNumber(oNum),
        },
        {
          label: 'New Value',
          value: formatNumber(nNum),
        },
        {
          label: 'Change Direction',
          value: isIncrease ? 'Increase ↑' : isDecrease ? 'Decrease ↓' : 'No Change →',
        },
      ],
      resultColor: color,
    })
  }

  function handleReset() {
    setOldValue('')
    setNewValue('')
    setResult(null)
    setError('')
    oldRef.current?.focus()
  }

  function handleSubmit(e) {
    e.preventDefault()
    calculate()
  }

  return (
    <CalculatorShell
      title="Percentage Change Calculator"
      description="Find the percentage increase or decrease between two values."
      icon="↕"
      result={result}
      onReset={handleReset}
    >
      {/* ── Tab bar ─────────────────────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Use case"
        className="flex flex-wrap gap-1.5 mb-6"
      >
        {TABS.map((t, i) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={activeTab === i}
            type="button"
            onClick={() => handleTabChange(i)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
              activeTab === i
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400 hover:text-indigo-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Input form ──────────────────────────────────────────────────── */}
      <form onSubmit={handleSubmit} noValidate>

        {/* Responsive two-input row: stacked on mobile, side-by-side on sm+ */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-3">

          {/* Old value */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {tab.oldLabel}
            </label>
            <input
              ref={oldRef}
              type="number"
              inputMode="decimal"
              value={oldValue}
              onChange={(e) => { setOldValue(e.target.value); setError('') }}
              placeholder={tab.oldPlaceholder}
              aria-label={tab.oldLabel}
              className="w-full h-12 px-3 text-xl font-bold border border-gray-300 border-l-4 border-l-indigo-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
          </div>

          {/* Arrow — ↓ on mobile, → on sm+ */}
          <div className="flex items-center justify-center sm:pb-3 text-2xl text-gray-400 select-none" aria-hidden="true">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:block">→</span>
          </div>

          {/* New value */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {tab.newLabel}
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={newValue}
              onChange={(e) => { setNewValue(e.target.value); setError('') }}
              placeholder={tab.newPlaceholder}
              aria-label={tab.newLabel}
              className="w-full h-12 px-3 text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
          </div>

        </div>

        {/* Validation error */}
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Calculate button */}
        <button
          type="submit"
          className="mt-5 w-full h-12 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-base font-semibold rounded-lg transition-colors"
        >
          {tab.btnText}
        </button>
      </form>

      {/* ── Results ─────────────────────────────────────────────────────── */}
      {result && (
        <>
          <hr className="my-6 border-gray-100" />

          {/* Direction indicator badge */}
          <div className="flex justify-center mb-4">
            <span
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold ${
                result.direction === 'increase'
                  ? 'bg-green-100 text-green-700'
                  : result.direction === 'decrease'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              <span className="text-xl" aria-hidden="true">
                {result.direction === 'increase' ? '↑' : result.direction === 'decrease' ? '↓' : '→'}
              </span>
              {result.direction === 'increase'
                ? 'Increase'
                : result.direction === 'decrease'
                ? 'Decrease'
                : 'No Change'}
            </span>
          </div>

          <ResultDisplay
            primaryResult={result.primaryResult}
            primaryLabel={result.primaryLabel}
            secondaryResults={result.secondaryResults}
            resultColor={result.resultColor}
          />

          <FormulaExplainer
            formula={result.formula}
            steps={result.steps}
            relatedTool={{
              text: 'Calculate the percentage difference between two values',
              href: '/tools/percentage-difference',
            }}
          />
        </>
      )}
    </CalculatorShell>
  )
}
