'use client'

import { useState, useRef, useEffect } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { calculateMargin, formatNumber } from '@/lib/percentageCalculations'

const CURRENCIES = {
  USD: { symbol: '$',   name: 'US Dollar'         },
  EUR: { symbol: '€',   name: 'Euro'              },
  GBP: { symbol: '£',   name: 'British Pound'      },
  NGN: { symbol: '₦',   name: 'Nigerian Naira'     },
  GHS: { symbol: '₵',   name: 'Ghanaian Cedi'      },
  KES: { symbol: 'KSh', name: 'Kenyan Shilling'    },
  ZAR: { symbol: 'R',   name: 'South African Rand' },
}

const TABS = [
  { id: 'margin',   label: 'Calculate Margin' },
  { id: 'markup',   label: 'Calculate Markup' },
  { id: 'findcost', label: 'Find Cost'         },
]

// margin = markup / (100 + markup) * 100 — computed once at module level
const MARGIN_MARKUP_TABLE = [10, 25, 50, 100, 150, 200, 300, 400].map((mu) => ({
  markup: mu,
  margin: (mu / (100 + mu)) * 100,
  sellAt: 100 + mu,
}))

function fmtMoney(val) {
  if (val === null || val === undefined || isNaN(val)) return '—'
  return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// Reusable currency-prefix input
function CurrencyInput({ inputRef, label, sym, value, onChange, placeholder, accent = 'green' }) {
  const ring = { green: 'focus:ring-green-400 border-l-green-500', purple: 'focus:ring-purple-400 border-l-purple-500' }[accent] ?? 'focus:ring-green-400 border-l-green-500'
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="relative flex items-center">
        <span className="absolute left-3 text-gray-500 font-semibold select-none pointer-events-none text-sm" aria-hidden="true">
          {sym}
        </span>
        <input
          ref={inputRef}
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={label}
          className={`w-full h-12 pl-9 pr-3 text-xl font-bold border border-gray-300 border-l-4 ${ring} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent`}
        />
      </div>
    </div>
  )
}

// Reusable % suffix input
function PctInput({ inputRef, label, value, onChange, placeholder, accent = 'purple' }) {
  const ring = { green: 'focus:ring-green-400 border-l-green-500', purple: 'focus:ring-purple-400 border-l-purple-500' }[accent] ?? 'focus:ring-purple-400 border-l-purple-500'
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={label}
          className={`w-full h-12 pl-3 pr-9 text-xl font-bold border border-gray-300 border-l-4 ${ring} rounded-lg focus:outline-none focus:ring-2 focus:border-transparent`}
        />
        <span className="absolute right-3 text-gray-500 font-semibold select-none pointer-events-none">%</span>
      </div>
    </div>
  )
}

function StatCard({ label, value, dim = false }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-lg p-3">
      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
      <p className={`text-sm font-semibold break-all ${dim ? 'text-gray-500' : 'text-gray-900'}`}>{value}</p>
    </div>
  )
}

export default function MarginCalculator() {
  const [mode, setMode] = useState('margin')
  const [revenue, setRevenue]       = useState('')
  const [cost, setCost]             = useState('')
  const [markupCost, setMarkupCost] = useState('')
  const [markupPct, setMarkupPct]   = useState('')
  const [fcPrice, setFcPrice]       = useState('')
  const [fcMargin, setFcMargin]     = useState('')
  const [currency, setCurrency]     = useState('USD')
  const firstRef = useRef(null)

  useEffect(() => { firstRef.current?.focus() }, [mode])

  const sym = CURRENCIES[currency].symbol

  // ── Mode 1: Margin ──────────────────────────────────────────────────────────
  const revNum  = parseFloat(revenue)
  const costNum = parseFloat(cost)
  const marginValid = !isNaN(revNum) && revNum > 0 && !isNaN(costNum) && costNum >= 0
  const marginLib   = marginValid ? calculateMargin(revNum, costNum) : null

  // ── Mode 2: Markup ──────────────────────────────────────────────────────────
  const muCostNum  = parseFloat(markupCost)
  const muPctNum   = parseFloat(markupPct)
  const markupValid    = !isNaN(muCostNum) && muCostNum > 0 && !isNaN(muPctNum) && muPctNum >= 0
  const muSellingPrice = markupValid ? muCostNum * (1 + muPctNum / 100) : null
  const muProfit       = markupValid ? muSellingPrice - muCostNum : null
  const muMarginPct    = markupValid ? (muProfit / muSellingPrice) * 100 : null

  // ── Mode 3: Find Cost ───────────────────────────────────────────────────────
  const fcPriceNum  = parseFloat(fcPrice)
  const fcMarginNum = parseFloat(fcMargin)
  const findCostValid = !isNaN(fcPriceNum) && fcPriceNum > 0 && !isNaN(fcMarginNum) && fcMarginNum >= 0 && fcMarginNum < 100
  const fcMaxCost     = findCostValid ? fcPriceNum * (1 - fcMarginNum / 100) : null
  const fcProfit      = findCostValid ? fcPriceNum - fcMaxCost : null

  const isValid = (mode === 'margin' && marginValid) ||
                  (mode === 'markup' && markupValid) ||
                  (mode === 'findcost' && findCostValid)

  function handleTabChange(id) {
    setMode(id)
  }

  function handleReset() {
    setRevenue(''); setCost('')
    setMarkupCost(''); setMarkupPct('')
    setFcPrice(''); setFcMargin('')
    setCurrency('USD')
    setMode('margin')
  }

  // FormulaExplainer content per mode
  const feFormula = mode === 'margin'
    ? (marginLib?.formula ?? '')
    : mode === 'markup'
    ? 'Selling Price = Cost × (1 + Markup% ÷ 100)'
    : 'Max Cost = Selling Price × (1 − Margin% ÷ 100)'

  const feSteps = mode === 'margin'
    ? (marginLib?.steps ?? [])
    : mode === 'markup' && markupValid
    ? [
        `Markup decimal: ${muPctNum} ÷ 100 = ${formatNumber(muPctNum / 100)}`,
        `Selling price: ${sym}${fmtMoney(muCostNum)} × (1 + ${formatNumber(muPctNum / 100)}) = ${sym}${fmtMoney(muSellingPrice)}`,
        `Profit: ${sym}${fmtMoney(muSellingPrice)} − ${sym}${fmtMoney(muCostNum)} = ${sym}${fmtMoney(muProfit)}`,
        `Resulting margin: ${sym}${fmtMoney(muProfit)} ÷ ${sym}${fmtMoney(muSellingPrice)} × 100 = ${formatNumber(muMarginPct)}%`,
      ]
    : findCostValid
    ? [
        `Cost complement: 1 − ${fcMarginNum} ÷ 100 = ${formatNumber(1 - fcMarginNum / 100)}`,
        `Max cost: ${sym}${fmtMoney(fcPriceNum)} × ${formatNumber(1 - fcMarginNum / 100)} = ${sym}${fmtMoney(fcMaxCost)}`,
        `Profit: ${sym}${fmtMoney(fcPriceNum)} − ${sym}${fmtMoney(fcMaxCost)} = ${sym}${fmtMoney(fcProfit)}`,
        `Verify: ${sym}${fmtMoney(fcProfit)} ÷ ${sym}${fmtMoney(fcPriceNum)} × 100 = ${fcMarginNum}%`,
      ]
    : []

  return (
    <CalculatorShell
      title="Profit Margin Calculator"
      description="Calculate margin, markup, and gross profit — live results."
      icon="📊"
      result={isValid ? true : null}
      onReset={handleReset}
    >
      {/* ── Tab bar + currency ──────────────────────────────────────────── */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="flex-1 flex rounded-xl border border-gray-200 bg-gray-50 p-1 gap-1"
          role="tablist"
          aria-label="Calculation mode"
        >
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={mode === id}
              onClick={() => handleTabChange(id)}
              className={`flex-1 py-2 px-1 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                mode === id
                  ? 'bg-white text-green-700 shadow-sm border border-gray-200'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          aria-label="Currency"
          className="h-10 text-sm border border-gray-300 rounded-lg px-2 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent shrink-0"
        >
          {Object.entries(CURRENCIES).map(([code, { symbol }]) => (
            <option key={code} value={code}>{symbol} {code}</option>
          ))}
        </select>
      </div>

      {/* ── Mode inputs ─────────────────────────────────────────────────── */}
      {mode === 'margin' && (
        <div className="grid grid-cols-2 gap-4">
          <CurrencyInput inputRef={firstRef} label="Revenue (Selling Price)" sym={sym} value={revenue} onChange={setRevenue} placeholder="250.00" accent="green" />
          <CurrencyInput label="Cost" sym={sym} value={cost} onChange={setCost} placeholder="150.00" accent="green" />
        </div>
      )}

      {mode === 'markup' && (
        <div className="grid grid-cols-2 gap-4">
          <CurrencyInput inputRef={firstRef} label="Your Cost" sym={sym} value={markupCost} onChange={setMarkupCost} placeholder="100.00" accent="purple" />
          <PctInput label="Markup %" value={markupPct} onChange={setMarkupPct} placeholder="50" accent="purple" />
        </div>
      )}

      {mode === 'findcost' && (
        <div className="grid grid-cols-2 gap-4">
          <CurrencyInput inputRef={firstRef} label="Selling Price" sym={sym} value={fcPrice} onChange={setFcPrice} placeholder="200.00" accent="green" />
          <PctInput label="Desired Margin %" value={fcMargin} onChange={setFcMargin} placeholder="30" accent="green" />
        </div>
      )}

      {/* ── Live results ──────────────────────────────────────────────────── */}
      {isValid && (
        <>
          <hr className="my-6 border-gray-100" />

          {/* ── Mode 1: Margin ── */}
          {mode === 'margin' && marginLib && (
            <>
              {/* Gross profit banner */}
              <div className="text-center py-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Gross Profit</p>
                <p className={`text-4xl font-extrabold ${marginLib.grossProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {sym}{fmtMoney(marginLib.grossProfit)}
                </p>
              </div>

              {/* Margin vs Markup comparison cards */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="border border-green-200 bg-green-50 rounded-xl p-4">
                  <p className="text-[10px] font-semibold text-green-600 uppercase tracking-wider mb-1">Margin</p>
                  <p className="text-3xl font-extrabold text-green-700">{formatNumber(marginLib.profitMargin)}%</p>
                  <p className="text-xs text-green-700 mt-2">Profit ÷ <strong>Revenue</strong></p>
                  <p className="text-xs text-gray-400 mt-0.5">{sym}{fmtMoney(marginLib.grossProfit)} ÷ {sym}{fmtMoney(revNum)}</p>
                </div>
                <div className="border border-purple-200 bg-purple-50 rounded-xl p-4">
                  <p className="text-[10px] font-semibold text-purple-600 uppercase tracking-wider mb-1">Markup</p>
                  <p className="text-3xl font-extrabold text-purple-700">{formatNumber(marginLib.markup)}%</p>
                  <p className="text-xs text-purple-700 mt-2">Profit ÷ <strong>Cost</strong></p>
                  <p className="text-xs text-gray-400 mt-0.5">{sym}{fmtMoney(marginLib.grossProfit)} ÷ {sym}{fmtMoney(costNum)}</p>
                </div>
              </div>

              {/* Revenue + Cost secondary */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <StatCard label="Revenue" value={`${sym}${fmtMoney(revNum)}`} />
                <StatCard label="Cost" value={`${sym}${fmtMoney(costNum)}`} />
              </div>

              {/* Pie chart — only when profitable */}
              {marginLib.grossProfit > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2" aria-hidden="true">
                    Cost vs Profit
                  </p>
                  <div className="relative" aria-hidden="true">
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Cost',   value: costNum              },
                            { name: 'Profit', value: marginLib.grossProfit },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={52}
                          outerRadius={78}
                          paddingAngle={3}
                          dataKey="value"
                          startAngle={90}
                          endAngle={-270}
                        >
                          <Cell fill="#d1d5db" />
                          <Cell fill="#22c55e" />
                        </Pie>
                        <Tooltip
                          formatter={(v, n) => [`${sym}${fmtMoney(v)}`, n]}
                          contentStyle={{ fontSize: '12px', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Donut center label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <p className="text-xl font-extrabold text-green-700">{formatNumber(marginLib.profitMargin)}%</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide">margin</p>
                    </div>
                  </div>
                  <div className="flex justify-center gap-6 mt-1">
                    <span className="flex items-center gap-1.5 text-xs text-gray-600">
                      <span className="inline-block w-2.5 h-2.5 rounded-sm bg-gray-300 shrink-0" />
                      Cost ({formatNumber((costNum / revNum) * 100)}%)
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-600">
                      <span className="inline-block w-2.5 h-2.5 rounded-sm bg-green-500 shrink-0" />
                      Profit ({formatNumber(marginLib.profitMargin)}%)
                    </span>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── Mode 2: Markup ── */}
          {mode === 'markup' && markupValid && (
            <>
              <div className="text-center py-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Selling Price</p>
                <p className="text-4xl font-extrabold text-green-600">{sym}{fmtMoney(muSellingPrice)}</p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <StatCard label="Profit Amount"    value={`${sym}${fmtMoney(muProfit)}`}         />
                <StatCard label="Resulting Margin" value={`${formatNumber(muMarginPct)}%`}        />
                <StatCard label="Your Cost"        value={`${sym}${fmtMoney(muCostNum)}`}        />
                <StatCard label="Markup Applied"   value={`${muPctNum}%`}                         />
              </div>
            </>
          )}

          {/* ── Mode 3: Find Cost ── */}
          {mode === 'findcost' && findCostValid && (
            <>
              <div className="text-center py-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Maximum Cost Allowed</p>
                <p className="text-4xl font-extrabold text-green-600">{sym}{fmtMoney(fcMaxCost)}</p>
                <p className="text-sm text-gray-500 mt-1">to achieve a {fcMarginNum}% margin at {sym}{fmtMoney(fcPriceNum)}</p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <StatCard label="Selling Price"      value={`${sym}${fmtMoney(fcPriceNum)}`}                          />
                <StatCard label="Profit at Margin"   value={`${sym}${fmtMoney(fcProfit)}`}                            />
                <StatCard label="Target Margin"      value={`${fcMarginNum}%`}                                         />
                <StatCard label="Cost as % of Price" value={`${formatNumber((fcMaxCost / fcPriceNum) * 100)}%`}        />
              </div>
            </>
          )}

          <FormulaExplainer formula={feFormula} steps={feSteps} isOpen={false} />
        </>
      )}

      {/* ── Margin vs Markup reference table (always visible) ────────────── */}
      <div className="mt-6 border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
          <p className="text-sm font-semibold text-gray-700">Margin ↔ Markup Quick Reference</p>
          <p className="text-xs text-gray-500 mt-0.5">Same profit expressed two different ways (assuming $100 cost)</p>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-white">
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-purple-600 uppercase tracking-wide">Markup %</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-green-600 uppercase tracking-wide">Margin %</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-400 uppercase tracking-wide hidden sm:table-cell">$100 cost → sell at</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MARGIN_MARKUP_TABLE.map(({ markup, margin, sellAt }) => (
              <tr key={markup} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-semibold text-purple-700">{markup}%</td>
                <td className="px-4 py-2.5 font-semibold text-green-700">{formatNumber(margin)}%</td>
                <td className="px-4 py-2.5 text-gray-500 hidden sm:table-cell">${sellAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CalculatorShell>
  )
}
