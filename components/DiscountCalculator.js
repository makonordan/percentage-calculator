'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import {
  calculateDiscount,
  validateInputs,
  formatNumber,
} from '@/lib/percentageCalculations'

const CURRENCIES = {
  USD: { symbol: '$',   name: 'US Dollar'          },
  EUR: { symbol: '€',   name: 'Euro'               },
  GBP: { symbol: '£',   name: 'British Pound'       },
  NGN: { symbol: '₦',   name: 'Nigerian Naira'      },
  GHS: { symbol: '₵',   name: 'Ghanaian Cedi'       },
  KES: { symbol: 'KSh', name: 'Kenyan Shilling'     },
  ZAR: { symbol: 'R',   name: 'South African Rand'  },
}

const QUICK_DISCOUNTS = [5, 10, 15, 20, 25, 30, 40, 50, 70]

function fmtMoney(val) {
  if (val === null || val === undefined || isNaN(val)) return '—'
  return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function getNearbyDiscounts(disc) {
  const step = disc <= 15 ? 2 : disc <= 50 ? 5 : 10
  return [
    disc - 2 * step,
    disc - step,
    disc,
    disc + step,
    disc + 2 * step,
  ].filter((v) => v > 0 && v <= 99)
}

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState('')
  const [discountPercent, setDiscountPercent] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const priceRef = useRef(null)

  useEffect(() => {
    priceRef.current?.focus()
  }, [])

  const sym = CURRENCIES[currency].symbol

  function calculate(pOverride, dOverride) {
    const p = pOverride ?? originalPrice
    const d = dOverride ?? discountPercent

    const { valid, errors } = validateInputs(
      { value: p, label: 'Original price', nonNegative: true },
      { value: d, label: 'Discount percentage', nonNegative: true }
    )
    if (!valid) {
      setError(errors[0])
      setResult(null)
      return
    }

    const dNum = parseFloat(d)
    if (dNum > 100) {
      setError('Discount percentage cannot exceed 100%')
      setResult(null)
      return
    }

    setError('')

    const pNum = parseFloat(p)
    const lib = calculateDiscount(pNum, dNum)

    setResult({
      ...lib,
      price: pNum,
      disc: dNum,
    })
  }

  function handleQuickDiscount(val) {
    const next = String(val)
    setDiscountPercent(next)
    setError('')
    if (originalPrice) calculate(originalPrice, next)
  }

  function handleReset() {
    setOriginalPrice('')
    setDiscountPercent('')
    setResult(null)
    setError('')
    priceRef.current?.focus()
  }

  function handleSubmit(e) {
    e.preventDefault()
    calculate()
  }

  const nearbyDiscounts = result ? getNearbyDiscounts(result.disc) : []

  return (
    <CalculatorShell
      title="Discount Calculator"
      description="Enter a price and discount to see your exact savings instantly."
      icon="🏷️"
      result={result}
      onReset={handleReset}
    >
      {/* ── Currency selector ───────────────────────────────────────────── */}
      <div className="flex justify-end mb-5">
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          aria-label="Currency"
          className="text-sm border border-gray-300 rounded-lg px-2.5 py-1.5 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        >
          {Object.entries(CURRENCIES).map(([code, { symbol }]) => (
            <option key={code} value={code}>
              {symbol} {code}
            </option>
          ))}
        </select>
      </div>

      {/* ── Input form ──────────────────────────────────────────────────── */}
      <form onSubmit={handleSubmit} noValidate>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Original price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Original Price
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-gray-500 font-semibold select-none pointer-events-none text-sm">
                {sym}
              </span>
              <input
                ref={priceRef}
                type="number"
                inputMode="decimal"
                value={originalPrice}
                onChange={(e) => { setOriginalPrice(e.target.value); setError('') }}
                placeholder="120.00"
                aria-label="Original price"
                className="w-full h-12 pl-9 pr-3 text-xl font-bold border border-gray-300 border-l-4 border-l-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
              />
            </div>
          </div>

          {/* Discount percent */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Discount
            </label>
            <div className="relative flex items-center">
              <input
                type="number"
                inputMode="decimal"
                value={discountPercent}
                onChange={(e) => { setDiscountPercent(e.target.value); setError('') }}
                placeholder="25"
                aria-label="Discount percentage"
                className="w-full h-12 pl-3 pr-9 text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
              />
              <span className="absolute right-3 text-gray-500 font-semibold select-none pointer-events-none">
                %
              </span>
            </div>
          </div>

        </div>

        {/* Quick-discount buttons */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Quick discount percentages">
          {QUICK_DISCOUNTS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => handleQuickDiscount(val)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                discountPercent === String(val)
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-green-400 hover:text-green-700'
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
          className="mt-5 w-full h-12 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white text-base font-semibold rounded-lg transition-colors"
        >
          Calculate Savings
        </button>
      </form>

      {/* ── Results ─────────────────────────────────────────────────────── */}
      {result && (
        <>
          <hr className="my-6 border-gray-100" />

          {/* Big savings + price comparison card */}
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

            {/* "You Save" banner */}
            <div className="bg-green-500 text-white px-6 py-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
                You Save
              </p>
              <p className="text-5xl font-extrabold mt-1 leading-none">
                {sym}{fmtMoney(result.savings)}
              </p>
            </div>

            {/* Price comparison row */}
            <div className="bg-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">

              {/* Original — strikethrough */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                  Original
                </p>
                <p className="text-2xl font-semibold text-gray-400 line-through">
                  {sym}{fmtMoney(result.price)}
                </p>
              </div>

              <span className="text-2xl text-gray-200 hidden sm:block" aria-hidden="true">
                →
              </span>

              {/* Final price */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                  Final Price
                </p>
                <p className="text-3xl font-extrabold text-green-600">
                  {sym}{fmtMoney(result.finalPrice)}
                </p>
              </div>

              {/* −X% OFF store-label badge */}
              <div className="bg-red-500 text-white rounded-xl px-3 py-2.5 text-center min-w-[68px] shrink-0">
                <p className="text-xl font-extrabold leading-none">−{result.disc}%</p>
                <p className="text-[11px] font-bold mt-0.5 tracking-widest">OFF</p>
              </div>

            </div>
          </div>

          {/* Secondary results grid */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { label: 'Amount Saved',  value: `${sym}${fmtMoney(result.savings)}`                  },
              { label: 'Final Price',   value: `${sym}${fmtMoney(result.finalPrice)}`                },
              { label: 'Discount Rate', value: `${result.disc}%`                                     },
              { label: 'You Pay',       value: `${formatNumber(100 - result.disc)}% of original`     },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm font-semibold text-gray-900 break-all">{value}</p>
              </div>
            ))}
          </div>

          {/* Compare multiple discounts table */}
          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">
              Compare nearby discounts on {sym}{fmtMoney(result.price)}:
            </p>
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Discount
                    </th>
                    <th className="text-right px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      You Save
                    </th>
                    <th className="text-right px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Final Price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {nearbyDiscounts.map((d) => {
                    const isMatch = d === result.disc
                    const s = result.price * (d / 100)
                    const fp = result.price - s
                    return (
                      <tr key={d} className={isMatch ? 'bg-green-50' : 'hover:bg-gray-50'}>
                        <td className={`px-4 py-2.5 ${isMatch ? 'font-bold text-green-700' : 'text-gray-700'}`}>
                          {d}%
                          {isMatch && (
                            <span className="ml-2 text-xs text-green-500">(yours)</span>
                          )}
                        </td>
                        <td className={`px-4 py-2.5 text-right font-mono ${isMatch ? 'font-bold text-green-700' : 'text-gray-900'}`}>
                          {sym}{fmtMoney(s)}
                        </td>
                        <td className={`px-4 py-2.5 text-right font-mono ${isMatch ? 'font-bold text-green-700' : 'text-gray-900'}`}>
                          {sym}{fmtMoney(fp)}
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
              text: 'Calculate percentage change between two prices',
              href: '/tools/percentage-change',
            }}
          />
        </>
      )}
    </CalculatorShell>
  )
}
