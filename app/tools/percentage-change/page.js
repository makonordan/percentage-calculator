import PercentageChange from '@/components/PercentageChange'
import AdBanner from '@/components/AdBanner'
import { calculatePercentageChange, formatNumber } from '@/lib/percentageCalculations'

export const metadata = {
  title: 'Percentage Change Calculator - Increase & Decrease | Free',
  description:
    'Calculate the percentage increase or decrease between any two values. Get instant results with step-by-step working. Perfect for price changes, salary raises, weight loss, and more.',
  keywords: [
    'percentage change calculator',
    'percentage increase calculator',
    'percentage decrease calculator',
    'percent change formula',
    'how to calculate percentage change',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/percentage-change' },
  openGraph: {
    title: 'Percentage Change Calculator — Increase & Decrease',
    description:
      'Enter any two values to find the percentage change instantly, with the formula and step-by-step working shown.',
    url: 'https://percentcalc.com/tools/percentage-change',
  },
}

// ─── Use-case example cards (computed at build time) ─────────────────────────

const USE_CASE_DATA = [
  { title: 'Stock Price',   emoji: '📈', oldVal: 150,   newVal: 198,   context: 'Bought at $150, now worth $198'          },
  { title: 'Salary Raise',  emoji: '💼', oldVal: 45000, newVal: 52000, context: '$45,000 → $52,000 annual salary'          },
  { title: 'Weight Loss',   emoji: '⚖️', oldVal: 220,   newVal: 185,   context: 'Down from 220 lbs to 185 lbs'            },
  { title: 'Monthly Sales', emoji: '🛍️', oldVal: 8500,  newVal: 11050, context: 'Revenue up from $8,500 to $11,050'        },
  { title: 'Monthly Rent',  emoji: '🏠', oldVal: 1200,  newVal: 1380,  context: 'Rent increased from $1,200 to $1,380'     },
  { title: 'Sale Price',    emoji: '🏷️', oldVal: 80,    newVal: 52,    context: '$80 item on sale for $52'                },
]

const USE_CASES = USE_CASE_DATA.map(({ oldVal, newVal, ...rest }) => {
  const lib = calculatePercentageChange(oldVal, newVal)
  return {
    ...rest,
    oldVal,
    newVal,
    result: lib.result,
    direction: lib.direction,
    absResult: Math.abs(lib.result),
  }
})

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'What is percentage change?',
    a: 'Percentage change measures how much a value has increased or decreased relative to its original value, expressed as a percentage. A positive result means an increase; a negative result means a decrease.',
  },
  {
    q: 'What is the formula for percentage change?',
    a: 'Percentage Change = ((New Value − Old Value) ÷ |Old Value|) × 100. You divide by the absolute value of the original to ensure the sign of the result reflects the direction of change.',
  },
  {
    q: 'How do I calculate a percentage increase?',
    a: 'Subtract the original value from the new value to get the absolute change, divide by the original value, then multiply by 100. For example, from 80 to 100: (100 − 80) ÷ 80 × 100 = 25% increase.',
  },
  {
    q: 'How do I calculate a percentage decrease?',
    a: 'Use the same formula: ((New − Old) ÷ |Old|) × 100. When the new value is smaller, the result will be negative. For example, from 200 to 150: (150 − 200) ÷ 200 × 100 = −25% (a 25% decrease).',
  },
  {
    q: 'What is the difference between percentage change and percentage difference?',
    a: 'Percentage change has a clear direction — it compares a new value to a defined original. Percentage difference is symmetric — it compares two values when neither is the reference, using their average as the denominator. Use percentage change for before/after comparisons; use percentage difference when the two values are equally valid starting points.',
  },
  {
    q: 'Can percentage change be more than 100%?',
    a: 'Yes. If a value doubles, that is a 100% increase. If it triples, that is a 200% increase. There is no upper limit on percentage increase. Percentage decrease, however, is capped at −100% (the value reaching zero).',
  },
  {
    q: 'What is the percentage change from 50 to 75?',
    a: '(75 − 50) ÷ 50 × 100 = 50% increase. The value grew by 25, which is half (50%) of the original value of 50.',
  },
  {
    q: 'What does a 25% decrease from 200 give you?',
    a: 'A 25% decrease from 200 gives 150. To calculate: 200 × (1 − 0.25) = 200 × 0.75 = 150. Alternatively, find 25% of 200 (= 50) and subtract: 200 − 50 = 150.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PercentageChangePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Percentage Change Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Enter any two values to find the percentage increase or decrease — with
          the formula and full step-by-step working shown below.
        </p>
      </div>

      <AdBanner slot="3030303030" />

      {/* Calculator */}
      <div className="mt-6">
        <PercentageChange />
      </div>

      <AdBanner slot="4040404040" className="mt-8" />

      {/* ── Use-case example cards ───────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="examples-heading">
        <h2
          id="examples-heading"
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          Real-World Examples
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          Six common scenarios — each answer calculated using the same formula.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {USE_CASES.map(({ title, emoji, oldVal, newVal, context, result, direction, absResult }) => {
            const isIncrease = direction === 'increase'
            const isDecrease = direction === 'decrease'
            return (
              <div
                key={title}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl" aria-hidden="true">{emoji}</span>
                  <span className="font-semibold text-gray-900 text-sm">{title}</span>
                </div>
                <p className="text-xs text-gray-500 mb-3">{context}</p>
                <div className={`text-2xl font-bold ${isIncrease ? 'text-green-600' : isDecrease ? 'text-red-600' : 'text-gray-700'}`}>
                  {isIncrease ? '+' : isDecrease ? '−' : ''}{formatNumber(absResult)}%
                </div>
                <div className={`mt-1 text-xs font-medium ${isIncrease ? 'text-green-600' : isDecrease ? 'text-red-600' : 'text-gray-500'}`}>
                  {isIncrease ? '↑ Increase' : isDecrease ? '↓ Decrease' : '→ No Change'}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Educational content ─────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="how-to-heading">
        <h2
          id="how-to-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          How to Calculate Percentage Change
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            Percentage change tells you how much a value has grown or shrunk compared
            to where it started. The formula always divides by the original value —
            this is what makes it a <em>relative</em> comparison rather than an
            absolute one.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            The Formula
          </h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-indigo-700">
            % Change = ((New Value − Old Value) ÷ |Old Value|) × 100
          </div>
          <p>
            The vertical bars around Old Value denote the absolute value. Dividing
            by a negative original would flip the sign unexpectedly, so the absolute
            value keeps the direction unambiguous.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Step-by-Step Example: Price change from $80 to $100
          </h3>
          <ol className="list-decimal list-inside space-y-2 pl-1">
            <li>Find the change: $100 − $80 = <strong>$20</strong></li>
            <li>Divide by the original: $20 ÷ $80 = <strong>0.25</strong></li>
            <li>Multiply by 100: 0.25 × 100 = <strong>25%</strong></li>
            <li>Answer: <strong>25% increase</strong></li>
          </ol>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Percentage Change vs. Percentage Difference
          </h3>
          <p>
            These two concepts are often confused but answer different questions:
          </p>

          {/* Comparison table */}
          <div className="overflow-hidden rounded-xl border border-gray-200 mt-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-1/3"></th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Percentage Change</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Percentage Difference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-600">Question answered</td>
                  <td className="px-4 py-3 text-gray-700">How much did X change from before to after?</td>
                  <td className="px-4 py-3 text-gray-700">How different are X and Y from each other?</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-600">Reference point</td>
                  <td className="px-4 py-3 text-gray-700">The original (old) value</td>
                  <td className="px-4 py-3 text-gray-700">The average of both values</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-600">Directional?</td>
                  <td className="px-4 py-3 text-gray-700">Yes — result can be positive or negative</td>
                  <td className="px-4 py-3 text-gray-700">No — always a positive distance</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-600">Best used for</td>
                  <td className="px-4 py-3 text-gray-700">Before/after comparisons (price, salary, weight)</td>
                  <td className="px-4 py-3 text-gray-700">Comparing two equal peers (two prices, two readings)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-600">Formula denominator</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-700">|Old Value|</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-700">(Value₁ + Value₂) ÷ 2</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Common Mistakes
          </h3>
          <ul className="list-disc list-inside space-y-2 pl-1">
            <li>
              <strong>Swapping old and new.</strong> The order matters — a price
              rising from $100 to $120 is a 20% increase, but the same values
              reversed (from $120 to $100) is a 16.7% decrease.
            </li>
            <li>
              <strong>Confusing absolute change with percentage change.</strong> A
              salary going from $30,000 to $33,000 increased by $3,000 in absolute
              terms, but by 10% in relative terms. The percentage is usually
              more meaningful for comparisons.
            </li>
            <li>
              <strong>Starting from zero.</strong> If the original value is 0,
              percentage change is undefined — you cannot divide by zero. Use
              absolute change instead in that case.
            </li>
          </ul>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {FAQ.map(({ q, a }) => (
            <details
              key={q}
              className="group border border-gray-200 rounded-xl overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-white hover:bg-gray-50 transition-colors select-none">
                <span className="font-semibold text-gray-900 text-sm sm:text-base">
                  {q}
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-[10px] text-gray-400 transition-transform duration-200 group-open:rotate-90"
                >
                  ▶
                </span>
              </summary>
              <div className="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                {a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* JSON-LD FAQ schema for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }),
        }}
      />

    </div>
  )
}
