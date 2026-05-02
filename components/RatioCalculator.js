'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { calculateRatioToPercent, formatNumber } from '@/lib/percentageCalculations'

function gcd(a, b) {
  a = Math.abs(Math.round(a))
  b = Math.abs(Math.round(b))
  while (b) { const t = b; b = a % b; a = t }
  return a || 1
}

function pctToRatio(pct) {
  if (pct === 0)   return { n: 0, d: 1, approx: false }
  if (pct === 100) return { n: 1, d: 1, approx: false }
  // Work with up to 4 decimal places of the input
  const str      = String(Math.round(pct * 10000) / 10000)
  const decimals = Math.min((str.split('.')[1] ?? '').length, 4)
  const mult     = Math.pow(10, decimals)
  const rawN     = Math.round(pct * mult)
  const rawD     = 100 * mult
  const g        = gcd(rawN, rawD)
  const n        = rawN / g
  const d        = rawD / g
  // If denominator is huge (irrational input), fall back to integer-rounded version
  if (d > 9999) {
    const ip  = Math.round(pct)
    const g2  = gcd(ip, 100)
    return { n: ip / g2, d: 100 / g2, approx: true }
  }
  return { n, d, approx: false }
}

export default function RatioCalculator() {
  const [mode, setMode]       = useState('toPercent')
  const [part, setPart]       = useState('')
  const [total, setTotal]     = useState('')
  const [pctIn, setPctIn]     = useState('')
  const firstRef = useRef(null)

  useEffect(() => { firstRef.current?.focus() }, [mode])

  // Mode 1 — Ratio → %
  const partNum  = parseFloat(part)
  const totalNum = parseFloat(total)
  const ratioOk  = !isNaN(partNum) && !isNaN(totalNum) && totalNum !== 0
  const ratioPct = ratioOk ? (partNum / totalNum) * 100 : null
  const ratioLib = ratioOk ? calculateRatioToPercent(partNum, totalNum) : null

  // Mode 2 — % → Ratio
  const pctNum  = parseFloat(pctIn)
  const pctOk   = !isNaN(pctNum) && pctNum >= 0 && pctNum <= 100
  const ratio   = pctOk ? pctToRatio(pctNum) : null

  const isValid = mode === 'toPercent' ? ratioOk : pctOk

  function handleModeChange(m) {
    setMode(m)
    setPart(''); setTotal(''); setPctIn('')
  }

  function handleReset() {
    setPart(''); setTotal(''); setPctIn('')
    firstRef.current?.focus()
  }

  return (
    <CalculatorShell
      title="Ratio Calculator"
      description="Convert between ratios and percentages in either direction."
      icon="⚖️"
      result={isValid ? true : null}
      onReset={handleReset}
    >
      {/* ── Mode toggle ─────────────────────────────────────────────────── */}
      <div className="flex rounded-xl border border-gray-200 bg-gray-50 p-1 gap-1 mb-6">
        {[
          { id: 'toPercent', label: 'Ratio → %',  sub: 'Part : Total to percentage'      },
          { id: 'toRatio',   label: '% → Ratio',  sub: 'Percentage to simplified ratio'  },
        ].map(({ id, label, sub }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleModeChange(id)}
            aria-pressed={mode === id}
            className={`flex-1 flex flex-col items-center gap-0.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              mode === id
                ? 'bg-white text-teal-700 shadow-sm border border-gray-200'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {label}
            <span className={`text-[10px] font-normal ${mode === id ? 'text-teal-400' : 'text-gray-400'}`}>
              {sub}
            </span>
          </button>
        ))}
      </div>

      {mode === 'toPercent' ? (
        /* ── Ratio → % inputs ─────────────────────────────────────────── */
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Part</label>
            <input
              ref={firstRef}
              type="number"
              inputMode="decimal"
              value={part}
              onChange={e => setPart(e.target.value)}
              placeholder="3"
              aria-label="Part (numerator)"
              className="w-full h-12 px-4 text-xl font-bold border border-gray-300 border-l-4 border-l-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
            />
          </div>
          <span className="text-2xl font-bold text-gray-300 mb-2.5">:</span>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Total</label>
            <input
              type="number"
              inputMode="decimal"
              value={total}
              onChange={e => setTotal(e.target.value)}
              placeholder="4"
              aria-label="Total (denominator)"
              className="w-full h-12 px-4 text-xl font-bold border border-gray-300 border-l-4 border-l-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
            />
          </div>
        </div>
      ) : (
        /* ── % → Ratio input ──────────────────────────────────────────── */
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Percentage</label>
          <div className="relative flex items-center">
            <input
              ref={firstRef}
              type="number"
              inputMode="decimal"
              value={pctIn}
              onChange={e => setPctIn(e.target.value)}
              placeholder="75"
              aria-label="Percentage to convert"
              min={0}
              max={100}
              className="w-full h-12 pl-4 pr-9 text-xl font-bold border border-gray-300 border-l-4 border-l-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
            />
            <span className="absolute right-3 text-gray-500 font-semibold select-none pointer-events-none">%</span>
          </div>
        </div>
      )}

      {/* ── Results ─────────────────────────────────────────────────────── */}
      {isValid && (
        <>
          <hr className="my-6 border-gray-100" />

          {mode === 'toPercent' ? (
            <>
              <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6 text-center mb-4">
                <p className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-1">Result</p>
                <p className="text-5xl font-extrabold text-teal-700 leading-none">
                  {formatNumber(ratioPct)}%
                </p>
                <p className="mt-2 text-sm text-teal-500">
                  {formatNumber(partNum)} : {formatNumber(totalNum)} = <strong>{formatNumber(ratioPct)}%</strong>
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'As a decimal', value: formatNumber(partNum / totalNum) },
                  { label: 'Remaining',    value: `${formatNumber(100 - ratioPct)}%` },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                    <p className="text-sm font-bold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
              <FormulaExplainer
                formula={ratioLib?.formula ?? `(${formatNumber(partNum)} ÷ ${formatNumber(totalNum)}) × 100`}
                steps={ratioLib?.steps ?? []}
                isOpen={false}
              />
            </>
          ) : (
            <>
              <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6 text-center mb-4">
                <p className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-1">
                  Simplified Ratio
                </p>
                <p className="text-5xl font-extrabold text-teal-700 leading-none">
                  {ratio.n} : {ratio.d}
                </p>
                <p className="mt-2 text-sm text-teal-500">
                  {formatNumber(pctNum)}% = {ratio.n} out of every {ratio.d}
                  {ratio.approx && <span className="ml-1">(approximate)</span>}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'As a fraction',  value: `${ratio.n}/${ratio.d}` },
                  { label: 'Verification',   value: `${formatNumber((ratio.n / ratio.d) * 100)}%` },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                    <p className="text-sm font-bold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
              <FormulaExplainer
                formula={`${pctNum}/100 → simplify by GCD → ${ratio.n}:${ratio.d}`}
                steps={[
                  `Express as fraction: ${pctNum}/100`,
                  `Find GCD to simplify the fraction`,
                  `Simplified ratio: ${ratio.n} : ${ratio.d}`,
                  `Verify: ${ratio.n} ÷ ${ratio.d} × 100 = ${formatNumber((ratio.n / ratio.d) * 100)}%`,
                ]}
                isOpen={false}
              />
            </>
          )}
        </>
      )}
    </CalculatorShell>
  )
}
