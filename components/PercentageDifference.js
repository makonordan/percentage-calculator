'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { calculatePercentageDifference, formatNumber } from '@/lib/percentageCalculations'

export default function PercentageDifference() {
  const [val1, setVal1] = useState('')
  const [val2, setVal2] = useState('')
  const val1Ref = useRef(null)

  useEffect(() => { val1Ref.current?.focus() }, [])

  const num1 = parseFloat(val1)
  const num2 = parseFloat(val2)
  const isValid = !isNaN(num1) && !isNaN(num2) && (num1 + num2) !== 0

  const diff    = isValid ? (Math.abs(num1 - num2) / ((num1 + num2) / 2)) * 100 : null
  const absDiff = isValid ? Math.abs(num1 - num2) : null
  const avg     = isValid ? (num1 + num2) / 2 : null
  const lib     = isValid ? calculatePercentageDifference(num1, num2) : null

  function handleReset() {
    setVal1('')
    setVal2('')
    val1Ref.current?.focus()
  }

  return (
    <CalculatorShell
      title="Percentage Difference"
      description="Find the symmetric % difference between any two values."
      icon="↔️"
      result={isValid ? true : null}
      onReset={handleReset}
    >
      {/* ── Inputs ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Value 1', value: val1, onChange: setVal1, ref: val1Ref, ph: '80'  },
          { label: 'Value 2', value: val2, onChange: setVal2, ref: null,    ph: '100' },
        ].map(({ label, value, onChange, ref, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
              ref={ref}
              type="number"
              inputMode="decimal"
              value={value}
              onChange={e => onChange(e.target.value)}
              placeholder={ph}
              aria-label={label}
              className="w-full h-12 px-4 text-xl font-bold border border-gray-300 border-l-4 border-l-violet-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
            />
          </div>
        ))}
      </div>

      {/* ── Symmetric note ──────────────────────────────────────────────── */}
      <div className="mt-4 flex items-start gap-2.5 bg-violet-50 border border-violet-100 rounded-xl px-4 py-3">
        <span aria-hidden="true" className="text-base shrink-0 mt-0.5">ℹ️</span>
        <p className="text-sm text-violet-800">
          <strong>Percentage difference is symmetric</strong> — swapping Value 1 and Value 2
          gives the same result. Neither value is &ldquo;old&rdquo; or &ldquo;new&rdquo;.
        </p>
      </div>

      {/* ── Results ─────────────────────────────────────────────────────── */}
      {isValid && (
        <>
          <hr className="my-6 border-gray-100" />

          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6 text-center mb-4">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-wider mb-1">
              Percentage Difference
            </p>
            <p className="text-5xl font-extrabold text-violet-700 leading-none">
              {formatNumber(diff)}%
            </p>
            <p className="mt-2 text-sm text-violet-500">
              between {formatNumber(num1)} and {formatNumber(num2)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Absolute Diff', value: formatNumber(absDiff)       },
              { label: 'Midpoint',      value: formatNumber(avg)            },
              { label: 'Value 1 : 2',   value: `${formatNumber(num1)} : ${formatNumber(num2)}` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 border border-gray-100 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm font-bold text-gray-900">{value}</p>
              </div>
            ))}
          </div>

          <FormulaExplainer
            formula={lib?.formula ?? `(|${formatNumber(num1)} − ${formatNumber(num2)}| ÷ ((${formatNumber(num1)} + ${formatNumber(num2)}) ÷ 2)) × 100`}
            steps={lib?.steps ?? []}
            isOpen={false}
            relatedTool={{ text: 'Need directional change instead? Use Percentage Change', href: '/tools/percentage-change' }}
          />
        </>
      )}
    </CalculatorShell>
  )
}
