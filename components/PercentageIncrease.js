'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { formatNumber } from '@/lib/percentageCalculations'

const PRESETS = [5, 10, 15, 20, 25, 50, 75, 100]

export default function PercentageIncrease() {
  const [mode, setMode]           = useState('increase')
  const [original, setOriginal]   = useState('')
  const [pct, setPct]             = useState('')
  const [activePreset, setPreset] = useState(null)
  const origRef = useRef(null)

  useEffect(() => { origRef.current?.focus() }, [mode])

  const origNum = parseFloat(original)
  const pctNum  = parseFloat(pct)
  const isValid = !isNaN(origNum) && !isNaN(pctNum) && pctNum >= 0

  const multiplier = isValid
    ? (mode === 'increase' ? 1 + pctNum / 100 : 1 - pctNum / 100)
    : null

  const newValue = isValid ? origNum * multiplier : null
  const delta    = isValid ? Math.abs(newValue - origNum) : null

  const isIncrease = mode === 'increase'
  const accent     = isIncrease
    ? { border: 'border-l-emerald-500', ring: 'focus:ring-emerald-400', active: 'bg-emerald-500 border-emerald-500', hover: 'hover:border-emerald-400 hover:text-emerald-700', result: 'bg-emerald-50 border-emerald-100', txt: 'text-emerald-700', sub: 'text-emerald-400', badge: 'bg-emerald-100 text-emerald-700' }
    : { border: 'border-l-rose-500',    ring: 'focus:ring-rose-400',    active: 'bg-rose-500 border-rose-500',       hover: 'hover:border-rose-400 hover:text-rose-700',       result: 'bg-rose-50 border-rose-100',       txt: 'text-rose-700',    sub: 'text-rose-400',    badge: 'bg-rose-100 text-rose-700'    }

  function handlePreset(val) {
    setPreset(val)
    setPct(String(val))
  }

  function handleModeChange(m) {
    setMode(m)
    setOriginal('')
    setPct('')
    setPreset(null)
  }

  function handleReset() {
    setOriginal('')
    setPct('')
    setPreset(null)
    origRef.current?.focus()
  }

  const formula = isIncrease
    ? 'New Value = Original × (1 + Percentage ÷ 100)'
    : 'New Value = Original × (1 − Percentage ÷ 100)'

  const steps = isValid ? [
    `Original value: ${formatNumber(origNum)}`,
    `Multiplier: 1 ${isIncrease ? '+' : '−'} ${pctNum} ÷ 100 = ${formatNumber(multiplier)}`,
    `New value: ${formatNumber(origNum)} × ${formatNumber(multiplier)} = ${formatNumber(newValue)}`,
    `${isIncrease ? 'Increase' : 'Decrease'} amount: ${formatNumber(delta)}`,
  ] : []

  return (
    <CalculatorShell
      title="Percentage Increase / Decrease"
      description="Find the new value after applying a percentage increase or decrease."
      icon="📈"
      result={isValid ? true : null}
      onReset={handleReset}
    >
      {/* ── Mode toggle ─────────────────────────────────────────────────── */}
      <div className="flex rounded-xl border border-gray-200 bg-gray-50 p-1 gap-1 mb-6">
        {[
          { id: 'increase', icon: '▲', label: 'Increase' },
          { id: 'decrease', icon: '▼', label: 'Decrease' },
        ].map(({ id, icon, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleModeChange(id)}
            aria-pressed={mode === id}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              mode === id
                ? `bg-white shadow-sm border border-gray-200 ${id === 'increase' ? 'text-emerald-700' : 'text-rose-700'}`
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span aria-hidden="true">{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {/* ── Original value ───────────────────────────────────────────────── */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">Original Value</label>
        <input
          ref={origRef}
          type="number"
          inputMode="decimal"
          value={original}
          onChange={e => setOriginal(e.target.value)}
          placeholder="200"
          aria-label="Original value"
          className={`w-full h-12 px-4 text-xl font-bold border border-gray-300 border-l-4 ${accent.border} rounded-lg focus:outline-none focus:ring-2 ${accent.ring} focus:border-transparent`}
        />
      </div>

      {/* ── Percentage quick-select ──────────────────────────────────────── */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">
          {isIncrease ? 'Increase By' : 'Decrease By'}
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-3">
          {PRESETS.map(val => (
            <button
              key={val}
              type="button"
              onClick={() => handlePreset(val)}
              aria-pressed={activePreset === val}
              className={`h-10 rounded-xl border text-sm font-bold transition-colors ${
                activePreset === val
                  ? `${accent.active} text-white`
                  : `bg-white text-gray-700 border-gray-300 ${accent.hover}`
              }`}
            >
              {val}%
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            inputMode="decimal"
            value={pct}
            onChange={e => { setPct(e.target.value); setPreset(null) }}
            placeholder="e.g. 12.5"
            aria-label={`${isIncrease ? 'Increase' : 'Decrease'} by %`}
            className={`w-36 h-10 px-3 text-lg font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${accent.ring} focus:border-transparent`}
          />
          <span className="text-gray-600 font-medium">%</span>
        </div>
      </div>

      {/* ── Results ─────────────────────────────────────────────────────── */}
      {isValid && (
        <>
          <hr className="my-6 border-gray-100" />

          <div className={`border rounded-2xl p-6 text-center mb-4 ${accent.result}`}>
            <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${accent.sub}`}>
              New Value
            </p>
            <p className={`text-5xl font-extrabold leading-none ${accent.txt}`}>
              {formatNumber(newValue)}
            </p>
            <p className={`mt-2 text-sm ${accent.sub}`}>
              {formatNumber(origNum)} {isIncrease ? '+' : '−'} {formatNumber(delta)} ={' '}
              <strong>{formatNumber(newValue)}</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: isIncrease ? 'Amount Added' : 'Amount Removed', value: formatNumber(delta)   },
              { label: 'Original Value',                                value: formatNumber(origNum) },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm font-bold text-gray-900">{value}</p>
              </div>
            ))}
          </div>

          <FormulaExplainer formula={formula} steps={steps} isOpen={false} />
        </>
      )}
    </CalculatorShell>
  )
}
