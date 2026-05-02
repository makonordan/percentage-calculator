'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { calculateTax, formatNumber } from '@/lib/percentageCalculations'

const CURRENCIES = {
  USD: { symbol: '$',   name: 'US Dollar'         },
  EUR: { symbol: '€',   name: 'Euro'              },
  GBP: { symbol: '£',   name: 'British Pound'      },
  NGN: { symbol: '₦',   name: 'Nigerian Naira'     },
  GHS: { symbol: '₵',   name: 'Ghanaian Cedi'      },
  KES: { symbol: 'KSh', name: 'Kenyan Shilling'    },
  ZAR: { symbol: 'R',   name: 'South African Rand' },
}

const QUICK_RATES = [5, 7.5, 10, 12.5, 15, 16, 20, 'custom']

const RATE_LABELS = {
  5:    'Some US states',
  7.5:  'Nigeria VAT',
  10:   'Australia GST',
  16:   'Kenya VAT',
  20:   'UK VAT / EU',
}

function fmtMoney(val) {
  if (val === null || val === undefined || isNaN(val)) return '—'
  return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function TaxCalculator() {
  const [mode, setMode] = useState('add')
  const [price, setPrice] = useState('')
  const [activePreset, setActivePreset] = useState(null)
  const [taxRate, setTaxRate] = useState('')
  const [currency, setCurrency] = useState('USD')
  const priceRef = useRef(null)

  useEffect(() => {
    priceRef.current?.focus()
  }, [])

  const sym = CURRENCIES[currency].symbol
  const priceNum = parseFloat(price)
  const rateNum = parseFloat(taxRate)
  const isValid = !isNaN(priceNum) && priceNum > 0 && !isNaN(rateNum) && rateNum >= 0

  // Mode 1 — add tax
  const taxAmount   = isValid ? priceNum * (rateNum / 100) : null
  const totalPrice  = isValid ? priceNum + taxAmount        : null
  const lib         = isValid ? calculateTax(priceNum, rateNum) : null

  // Mode 2 — remove tax (reverse)
  const divisor    = isValid ? 1 + rateNum / 100 : null
  const priceExTax = isValid ? priceNum / divisor : null
  const removedTax = isValid ? priceNum - priceExTax : null

  function handlePreset(val) {
    setActivePreset(val)
    if (val !== 'custom') setTaxRate(String(val))
    else setTaxRate('')
  }

  function handleModeChange(newMode) {
    setMode(newMode)
    setPrice('')
  }

  function handleReset() {
    setMode('add')
    setPrice('')
    setActivePreset(null)
    setTaxRate('')
    setCurrency('USD')
    priceRef.current?.focus()
  }

  // FormulaExplainer content differs by mode
  const formula = mode === 'add'
    ? lib?.formula ?? ''
    : `Price ex-tax = Total ÷ (1 + Tax Rate ÷ 100)`

  const steps = mode === 'add'
    ? (lib?.steps ?? [])
    : isValid ? [
        `Tax divisor: 1 + ${rateNum} ÷ 100 = ${formatNumber(divisor)}`,
        `Price ex-tax: ${sym}${fmtMoney(priceNum)} ÷ ${formatNumber(divisor)} = ${sym}${fmtMoney(priceExTax)}`,
        `Tax amount: ${sym}${fmtMoney(priceNum)} − ${sym}${fmtMoney(priceExTax)} = ${sym}${fmtMoney(removedTax)}`,
        `Answer: pre-tax price = ${sym}${fmtMoney(priceExTax)}, tax = ${sym}${fmtMoney(removedTax)}`,
      ] : []

  return (
    <CalculatorShell
      title="Tax Calculator"
      description="Add or remove tax from any price — updates as you type."
      icon="🧾"
      result={isValid ? true : null}
      onReset={handleReset}
    >
      {/* ── Mode toggle ─────────────────────────────────────────────────── */}
      <div className="flex rounded-xl border border-gray-200 bg-gray-50 p-1 gap-1 mb-6">
        {[
          { id: 'add',    icon: '+', label: 'Add Tax',    sub: 'I know the pre-tax price'      },
          { id: 'remove', icon: '−', label: 'Remove Tax', sub: 'I know the tax-inclusive price' },
        ].map(({ id, icon, label, sub }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleModeChange(id)}
            aria-pressed={mode === id}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              mode === id
                ? 'bg-white text-blue-700 shadow-sm border border-gray-200'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-base leading-none">{icon}</span>
              {label}
            </span>
            <span className={`text-[10px] font-normal ${mode === id ? 'text-blue-400' : 'text-gray-400'}`}>
              {sub}
            </span>
          </button>
        ))}
      </div>

      {/* ── Currency + Price row ─────────────────────────────────────────── */}
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {mode === 'add' ? 'Price Before Tax' : 'Price Including Tax'}
          </label>
          <div className="relative flex items-center">
            <span
              className="absolute left-3 text-gray-500 font-semibold select-none pointer-events-none text-sm"
              aria-hidden="true"
            >
              {sym}
            </span>
            <input
              ref={priceRef}
              type="number"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="100.00"
              aria-label={mode === 'add' ? 'Price before tax' : 'Price including tax'}
              className="w-full h-12 pl-9 pr-3 text-xl font-bold border border-gray-300 border-l-4 border-l-amber-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
          </div>
        </div>

        <div className="shrink-0">
          <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Currency"
            className="h-12 text-sm border border-gray-300 rounded-lg px-2.5 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          >
            {Object.entries(CURRENCIES).map(([code, { symbol }]) => (
              <option key={code} value={code}>{symbol} {code}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Tax rate quick-select ─────────────────────────────────────────── */}
      <div className="mt-5">
        <p className="text-sm font-medium text-gray-700 mb-2" id="rate-group-label">Tax Rate</p>
        <div
          className="grid grid-cols-4 sm:grid-cols-8 gap-2"
          role="group"
          aria-labelledby="rate-group-label"
        >
          {QUICK_RATES.map((val) => {
            const isActive = activePreset === val
            const label = val === 'custom' ? 'Custom' : `${val}%`
            const sublabel = val !== 'custom' ? RATE_LABELS[val] : null
            return (
              <button
                key={val}
                type="button"
                onClick={() => handlePreset(val)}
                aria-pressed={isActive}
                className={`flex flex-col items-center justify-center h-14 rounded-xl border transition-colors ${
                  isActive
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-amber-400 hover:text-amber-700'
                }`}
              >
                <span className="text-sm font-bold leading-tight">{label}</span>
                {sublabel && (
                  <span className={`text-[9px] leading-tight mt-0.5 ${isActive ? 'text-amber-100' : 'text-gray-400'}`}>
                    {sublabel}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Custom rate input */}
        {activePreset === 'custom' && (
          <div className="mt-3 flex items-center gap-2">
            <input
              type="number"
              inputMode="decimal"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              placeholder="Enter rate"
              aria-label="Custom tax rate"
              autoFocus
              className="w-36 h-10 px-3 text-lg font-bold border border-gray-300 border-l-4 border-l-amber-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
            <span className="text-gray-600 font-medium">%</span>
          </div>
        )}

        {/* Rate input for when no preset is selected */}
        {activePreset === null && (
          <div className="mt-3 flex items-center gap-2">
            <input
              type="number"
              inputMode="decimal"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              placeholder="e.g. 8.5"
              aria-label="Tax rate"
              className="w-36 h-10 px-3 text-lg font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
            <span className="text-gray-600 font-medium">%</span>
          </div>
        )}
      </div>

      {/* ── Live results ──────────────────────────────────────────────────── */}
      {isValid && (
        <>
          <hr className="my-6 border-gray-100" />

          {mode === 'add' ? (
            <>
              {/* Add Tax results */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-center">
                  <p className="text-xs font-semibold text-amber-500 uppercase tracking-wide mb-1">
                    Tax Amount
                  </p>
                  <p className="text-2xl font-extrabold text-amber-700">
                    {sym}{fmtMoney(taxAmount)}
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                  <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-1">
                    Total with Tax
                  </p>
                  <p className="text-2xl font-extrabold text-blue-700">
                    {sym}{fmtMoney(totalPrice)}
                  </p>
                </div>
              </div>

              {/* Secondary grid */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[
                  { label: 'Tax Rate',    value: `${rateNum}%`                                                    },
                  { label: 'Tax Portion', value: `${formatNumber((taxAmount / totalPrice) * 100)}% of total price` },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>

              {/* Visual breakdown bar */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Price Breakdown
                </p>
                <div className="flex h-8 rounded-lg overflow-hidden text-xs font-semibold" aria-hidden="true">
                  <div
                    className="bg-blue-500 flex items-center justify-center text-white transition-all duration-300 overflow-hidden"
                    style={{ width: `${(priceNum / totalPrice) * 100}%` }}
                  >
                    {(priceNum / totalPrice) > 0.25 ? 'Price' : ''}
                  </div>
                  <div
                    className="bg-amber-400 flex items-center justify-center text-white transition-all duration-300 overflow-hidden"
                    style={{ width: `${(taxAmount / totalPrice) * 100}%` }}
                  >
                    {(taxAmount / totalPrice) > 0.08 ? 'Tax' : ''}
                  </div>
                </div>
                <div className="flex justify-between mt-1.5 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-sm bg-blue-500 shrink-0" />
                    Price: {sym}{fmtMoney(priceNum)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-sm bg-amber-400 shrink-0" />
                    Tax: {sym}{fmtMoney(taxAmount)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Remove Tax results */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                  <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-1">
                    Price ex-tax
                  </p>
                  <p className="text-2xl font-extrabold text-blue-700">
                    {sym}{fmtMoney(priceExTax)}
                  </p>
                </div>
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-center">
                  <p className="text-xs font-semibold text-amber-500 uppercase tracking-wide mb-1">
                    Tax Amount
                  </p>
                  <p className="text-2xl font-extrabold text-amber-700">
                    {sym}{fmtMoney(removedTax)}
                  </p>
                </div>
              </div>

              {/* Secondary grid */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[
                  { label: 'Tax-inclusive total',  value: `${sym}${fmtMoney(priceNum)}`                             },
                  { label: 'Effective tax portion', value: `${formatNumber((removedTax / priceNum) * 100)}% of total` },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          <FormulaExplainer formula={formula} steps={steps} isOpen={false} />
        </>
      )}

      {/* ── Tax inclusive vs exclusive explainer ─────────────────────────── */}
      <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
        <h3 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
          <span aria-hidden="true">ℹ️</span>
          Tax-Inclusive vs. Tax-Exclusive Prices
        </h3>
        <div className="text-sm text-amber-900 space-y-2 leading-relaxed">
          <p>
            <strong>Tax-exclusive</strong> (pre-tax, ex-VAT): the displayed price does{' '}
            <em>not</em> include tax — tax is added on top at checkout. Common in
            B2B invoicing and US retail shelf prices. Use <strong>Add Tax</strong> mode.
          </p>
          <p>
            <strong>Tax-inclusive</strong> (inc. VAT, GST-inclusive): the displayed
            price already contains the tax. Standard in UK, Australia, and most of
            Europe. Use <strong>Remove Tax</strong> mode to find the pre-tax amount.
          </p>
        </div>
      </div>
    </CalculatorShell>
  )
}
