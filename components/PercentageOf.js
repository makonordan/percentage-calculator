'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import ResultDisplay from './ResultDisplay'
import FormulaExplainer from './FormulaExplainer'
import {
  calculatePercentageOf,
  validateInputs,
  formatNumber,
} from '@/lib/percentageCalculations'

const QUICK_PERCENTS = [10, 15, 20, 25, 30, 50, 75]

// Reference table rows always shown once a number is entered
const REFERENCE_PERCENTS = [10, 20, 25, 50, 75]

export default function PercentageOf() {
  const [percent, setPercent] = useState('')
  const [number, setNumber] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const percentRef = useRef(null)

  useEffect(() => {
    percentRef.current?.focus()
  }, [])

  // pOverride / nOverride let quick-percent buttons pass a value before
  // React has flushed the corresponding state update.
  function calculate(pOverride, nOverride) {
    const p = pOverride ?? percent
    const n = nOverride ?? number

    const { valid, errors } = validateInputs(
      { value: p, label: 'Percentage', nonNegative: true },
      { value: n, label: 'Number' }
    )
    if (!valid) {
      setError(errors[0])
      setResult(null)
      return
    }
    setError('')

    const pNum = parseFloat(p)
    const nNum = parseFloat(n)
    const lib = calculatePercentageOf(pNum, nNum)

    setResult({
      ...lib,
      pNum,
      nNum,
      primaryResult: formatNumber(lib.result),
      primaryLabel: `is ${formatNumber(pNum)}% of ${formatNumber(nNum)}`,
      secondaryResults: [
        {
          label: 'As a fraction',
          value: `${formatNumber(pNum)}/100 × ${formatNumber(nNum)}`,
        },
        {
          label: 'Decimal multiplier',
          value: formatNumber(pNum / 100),
        },
        {
          label: 'Remaining amount',
          value: formatNumber(nNum - lib.result),
        },
        {
          label: 'Remaining %',
          value: `${formatNumber(100 - pNum)}%`,
        },
      ],
      resultColor: 'blue',
    })
  }

  function handleQuickPercent(val) {
    const next = String(val)
    setPercent(next)
    setError('')
    if (number) calculate(next, number)
  }

  function handleReset() {
    setPercent('')
    setNumber('')
    setResult(null)
    setError('')
    percentRef.current?.focus()
  }

  function handleSubmit(e) {
    e.preventDefault()
    calculate()
  }

  return (
    <CalculatorShell
      title="What is X% of Y?"
      description="Find any percentage of any number — instantly."
      icon="✕"
      result={result}
      onReset={handleReset}
    >
      {/* ── Input form ──────────────────────────────────────────────────── */}
      <form onSubmit={handleSubmit} noValidate>

        {/* Sentence-style input row */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
          <span className="text-gray-600 font-medium text-base">What is</span>

          <input
            ref={percentRef}
            type="number"
            inputMode="decimal"
            value={percent}
            onChange={(e) => { setPercent(e.target.value); setError('') }}
            placeholder="15"
            aria-label="Percentage"
            className="w-28 h-12 px-3 text-xl font-bold border border-gray-300 border-l-4 border-l-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />

          <span className="text-gray-600 font-medium text-base">% of</span>

          <input
            type="number"
            inputMode="decimal"
            value={number}
            onChange={(e) => { setNumber(e.target.value); setError('') }}
            placeholder="200"
            aria-label="Number"
            className="w-36 h-12 px-3 text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />

          <span className="text-gray-600 font-medium text-base">?</span>
        </div>

        {/* Quick-percent buttons */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Quick percentages">
          {QUICK_PERCENTS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => handleQuickPercent(val)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                percent === String(val)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-700'
              }`}
            >
              {val}%
            </button>
          ))}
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
          className="mt-5 w-full h-12 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-base font-semibold rounded-lg transition-colors"
        >
          Calculate
        </button>
      </form>

      {/* ── Results ─────────────────────────────────────────────────────── */}
      {result && (
        <>
          <hr className="my-6 border-gray-100" />

          <ResultDisplay
            primaryResult={result.primaryResult}
            primaryLabel={result.primaryLabel}
            secondaryResults={result.secondaryResults}
            resultColor={result.resultColor}
          />

          {/* Reference table — "Other percentages of Y" */}
          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">
              Other percentages of {formatNumber(result.nNum)}:
            </p>
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Percentage
                    </th>
                    <th className="text-right px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Result
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {REFERENCE_PERCENTS.map((p) => {
                    const isMatch = p === result.pNum
                    return (
                      <tr
                        key={p}
                        className={isMatch ? 'bg-blue-50' : 'hover:bg-gray-50'}
                      >
                        <td className={`px-4 py-2.5 ${isMatch ? 'font-semibold text-blue-700' : 'text-gray-700'}`}>
                          {p}%
                          {isMatch && (
                            <span className="ml-2 text-xs text-blue-500">(your value)</span>
                          )}
                        </td>
                        <td className={`px-4 py-2.5 text-right font-mono ${isMatch ? 'font-bold text-blue-700' : 'text-gray-900'}`}>
                          {formatNumber((p / 100) * result.nNum)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <FormulaExplainer
            formula={result.formula}
            steps={result.steps}
            relatedTool={{
              text: 'Find what percentage one number is of another',
              href: '/tools/what-percent-of',
            }}
          />
        </>
      )}
    </CalculatorShell>
  )
}
