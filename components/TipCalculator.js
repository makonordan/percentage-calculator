'use client'

import { useState } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { calculateTip } from '@/lib/percentageCalculations'

const CURRENCIES = {
  USD: { symbol: '$',   name: 'US Dollar'         },
  EUR: { symbol: '€',   name: 'Euro'              },
  GBP: { symbol: '£',   name: 'British Pound'      },
  NGN: { symbol: '₦',   name: 'Nigerian Naira'     },
  GHS: { symbol: '₵',   name: 'Ghanaian Cedi'      },
  KES: { symbol: 'KSh', name: 'Kenyan Shilling'    },
  ZAR: { symbol: 'R',   name: 'South African Rand' },
}

const TIP_OPTIONS = [10, 12, 15, 18, 20, 25, 'custom']

const SERVICE_LABELS = {
  10: 'Poor',
  15: 'Standard',
  18: 'Good',
  20: 'Great',
  25: 'Excellent',
}

function fmtMoney(val) {
  if (val === null || val === undefined || isNaN(val)) return '—'
  return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState('')
  const [activeTip, setActiveTip] = useState(15)
  const [customTip, setCustomTip] = useState('')
  const [splitCount, setSplitCount] = useState(1)
  const [currency, setCurrency] = useState('USD')

  const sym = CURRENCIES[currency].symbol
  const billNum = parseFloat(billAmount)
  const tipNum = activeTip === 'custom' ? (parseFloat(customTip) || 0) : activeTip
  const isValid = !isNaN(billNum) && billNum > 0 && tipNum >= 0

  const tipAmount      = isValid ? billNum * (tipNum / 100)           : null
  const totalBill      = isValid ? billNum + tipAmount                 : null
  const perPersonTotal = isValid ? totalBill / splitCount              : null
  const perPersonTip   = isValid ? tipAmount / splitCount              : null
  const lib            = isValid ? calculateTip(billNum, tipNum, splitCount) : null

  // Round-up suggestion: round tip to whole dollar (solo) or round total so
  // per-person is a whole dollar (split), only when the jump is small.
  let roundUpSuggestion = null
  if (isValid && tipAmount !== null) {
    if (splitCount === 1) {
      const roundedTip = Math.ceil(tipAmount)
      if (roundedTip > tipAmount && roundedTip - tipAmount <= 2) {
        const roundedTotal = billNum + roundedTip
        roundUpSuggestion = `Tip ${sym}${fmtMoney(roundedTip)} instead of ${sym}${fmtMoney(tipAmount)} for a rounder total of ${sym}${fmtMoney(roundedTotal)}`
      }
    } else {
      const roundedPerPerson = Math.ceil(perPersonTotal)
      const diff = roundedPerPerson - perPersonTotal
      if (diff > 0.005 && diff <= 1) {
        const roundedTotal = roundedPerPerson * splitCount
        const extraEach = roundedTotal - totalBill
        roundUpSuggestion = `Add ${sym}${fmtMoney(extraEach)} more total — everyone pays a round ${sym}${fmtMoney(roundedPerPerson)}`
      }
    }
  }

  function handleReset() {
    setBillAmount('')
    setActiveTip(15)
    setCustomTip('')
    setSplitCount(1)
    setCurrency('USD')
  }

  return (
    <CalculatorShell
      title="Tip Calculator"
      description="Updates as you type — no button needed."
      icon="🧾"
      result={isValid ? true : null}
      onReset={handleReset}
    >
      {/* ── Bill amount + currency ───────────────────────────────────────── */}
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bill Amount
          </label>
          <div className="relative flex items-center">
            <span
              className="absolute left-3 text-gray-500 font-semibold select-none pointer-events-none text-sm"
              aria-hidden="true"
            >
              {sym}
            </span>
            <input
              type="number"
              inputMode="decimal"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              placeholder="85.00"
              aria-label="Bill amount"
              autoFocus
              className="w-full h-12 pl-9 pr-3 text-xl font-bold border border-gray-300 border-l-4 border-l-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            />
          </div>
        </div>

        <div className="shrink-0">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Currency
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Currency"
            className="h-12 text-sm border border-gray-300 rounded-lg px-2.5 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          >
            {Object.entries(CURRENCIES).map(([code, { symbol }]) => (
              <option key={code} value={code}>
                {symbol} {code}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Tip percentage button grid ───────────────────────────────────── */}
      <div className="mt-5">
        <p className="text-sm font-medium text-gray-700 mb-2" id="tip-group-label">
          Tip Percentage
        </p>
        <div
          className="grid grid-cols-4 sm:grid-cols-7 gap-2"
          role="group"
          aria-labelledby="tip-group-label"
        >
          {TIP_OPTIONS.map((val) => {
            const isActive = activeTip === val
            const label = val === 'custom' ? 'Custom' : `${val}%`
            const quality = val !== 'custom' ? SERVICE_LABELS[val] : null
            return (
              <button
                key={val}
                type="button"
                onClick={() => setActiveTip(val)}
                aria-pressed={isActive}
                className={`flex flex-col items-center justify-center h-14 rounded-xl border transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:text-blue-700'
                }`}
              >
                <span className="text-sm font-bold leading-tight">{label}</span>
                {quality && (
                  <span className={`text-[9px] leading-tight mt-0.5 ${isActive ? 'text-blue-100' : 'text-gray-400'}`}>
                    {quality}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Custom tip input — only shown when Custom is active */}
        {activeTip === 'custom' && (
          <div className="mt-3 flex items-center gap-2">
            <input
              type="number"
              inputMode="decimal"
              value={customTip}
              onChange={(e) => setCustomTip(e.target.value)}
              placeholder="Enter %"
              aria-label="Custom tip percentage"
              autoFocus
              className="w-36 h-10 px-3 text-lg font-bold border border-gray-300 border-l-4 border-l-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            />
            <span className="text-gray-600 font-medium">%</span>
          </div>
        )}
      </div>

      {/* ── Split stepper ────────────────────────────────────────────────── */}
      <div className="mt-5">
        <p className="text-sm font-medium text-gray-700 mb-2">
          Split Between
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSplitCount((c) => Math.max(1, c - 1))}
            disabled={splitCount <= 1}
            aria-label="Fewer people"
            className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-300 text-xl font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors select-none"
          >
            −
          </button>
          <span className="text-lg font-semibold text-gray-900 min-w-[108px] text-center select-none" aria-live="polite">
            {splitCount} {splitCount === 1 ? 'person' : 'people'}
          </span>
          <button
            type="button"
            onClick={() => setSplitCount((c) => Math.min(20, c + 1))}
            disabled={splitCount >= 20}
            aria-label="More people"
            className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-300 text-xl font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors select-none"
          >
            +
          </button>
        </div>
      </div>

      {/* ── Live receipt ──────────────────────────────────────────────────── */}
      {isValid && (
        <>
          <hr className="my-6 border-gray-100" />

          {/* Receipt card */}
          <div
            className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden"
            aria-live="polite"
            aria-label="Bill breakdown"
          >
            {/* Upper section: bill, tip, total */}
            <div className="px-5 py-4 space-y-2.5 font-mono text-sm">
              <div className="flex justify-between items-baseline">
                <span className="text-gray-500">Bill Amount</span>
                <span className="font-semibold text-gray-900">{sym}{fmtMoney(billNum)}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-gray-500">Tip ({tipNum}%)</span>
                <span className="font-semibold text-gray-900">{sym}{fmtMoney(tipAmount)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-2.5 border-t border-gray-300 font-bold text-base text-gray-900">
                <span>Total Bill</span>
                <span>{sym}{fmtMoney(totalBill)}</span>
              </div>
            </div>

            {/* Lower section: per-person split (only when > 1) */}
            {splitCount > 1 && (
              <>
                <div className="mx-5 border-t border-dashed border-gray-300" />
                <div className="px-5 py-4 space-y-2.5 font-mono text-sm bg-white">
                  <div className="flex justify-between items-baseline">
                    <span className="text-gray-500">Per Person Tip</span>
                    <span className="font-semibold text-gray-900">{sym}{fmtMoney(perPersonTip)}</span>
                  </div>
                  <div className="flex justify-between items-baseline font-bold text-base text-blue-700">
                    <span>Each Person Pays</span>
                    <span>{sym}{fmtMoney(perPersonTotal)}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Round-up suggestion */}
          {roundUpSuggestion && (
            <div className="mt-3 flex items-start gap-2 px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
              <span aria-hidden="true" className="shrink-0 mt-0.5">💡</span>
              <span>{roundUpSuggestion}</span>
            </div>
          )}

          <FormulaExplainer
            formula={lib.formula}
            steps={lib.steps}
            isOpen={false}
          />
        </>
      )}
    </CalculatorShell>
  )
}
