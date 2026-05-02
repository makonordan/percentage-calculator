import PercentageIncrease from '@/components/PercentageIncrease'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Percentage Increase Calculator - Find New Value | Free',
  description:
    'Calculate the new value after a percentage increase or decrease. Enter the original value and percentage to find the result instantly — with full formula and step-by-step working.',
  keywords: [
    'percentage increase calculator',
    'percentage decrease calculator',
    'new value after percentage',
    'percent increase formula',
    'calculate salary increase',
    'find value after increase',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/percentage-increase' },
  openGraph: {
    title: 'Percentage Increase / Decrease Calculator — Find New Value',
    description:
      'Enter an original value and a percentage to find the new value after an increase or decrease. Includes quick-select presets and step-by-step formula.',
    url: 'https://percentcalc.com/tools/percentage-increase',
  },
}

// ─── Asymmetry examples table ─────────────────────────────────────────────────

const ASYMMETRY = [
  { original: 100, inc: 10,  afterInc: 110, decToRevert: 9.09  },
  { original: 100, inc: 20,  afterInc: 120, decToRevert: 16.67 },
  { original: 100, inc: 25,  afterInc: 125, decToRevert: 20    },
  { original: 100, inc: 50,  afterInc: 150, decToRevert: 33.33 },
  { original: 100, inc: 100, afterInc: 200, decToRevert: 50    },
]

// ─── Related tools ────────────────────────────────────────────────────────────

const RELATED = [
  { href: '/tools/percentage-change',     label: 'Percentage Change',  desc: 'Measure the % change from old to new' },
  { href: '/tools/discount-calculator',   label: 'Discount Calculator',desc: 'Sale price after a % discount'        },
  { href: '/tools/percentage-of',         label: 'Percentage Of',      desc: 'What is X% of Y?'                     },
  { href: '/tools/percentage-difference', label: '% Difference',       desc: 'Symmetric gap between two values'     },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'What is the formula for percentage increase?',
    a: 'New Value = Original × (1 + Percentage ÷ 100). For example, a 25% increase on 80: New Value = 80 × (1 + 25 ÷ 100) = 80 × 1.25 = 100. The multiplier (1.25 for 25%) is the key — it combines the original and the increase into a single multiplication.',
  },
  {
    q: 'What is the formula for percentage decrease?',
    a: 'New Value = Original × (1 − Percentage ÷ 100). For example, a 20% decrease on 150: New Value = 150 × (1 − 0.20) = 150 × 0.80 = 120. For a 20% decrease the multiplier is 0.80 — you keep 80% of the original.',
  },
  {
    q: 'If I increase by 25% then decrease by 25%, do I get back to the original?',
    a: 'No. After a 25% increase on 100 you have 125. A 25% decrease on 125 gives 125 × 0.75 = 93.75 — not 100. To undo a 25% increase you need to decrease by 20% (not 25%). The exact reversal is: decrease % = increase ÷ (1 + increase ÷ 100) × 100.',
  },
  {
    q: 'How do I reverse a percentage increase?',
    a: 'Divide the new value by (1 + original increase ÷ 100). For example, a price is now £150 after a 25% increase: Original = 150 ÷ 1.25 = £120. This is the same formula used by the "Remove Tax" calculator for VAT-inclusive prices.',
  },
  {
    q: 'How do I calculate a salary increase?',
    a: 'New Salary = Current Salary × (1 + Increase% ÷ 100). Example: £35,000 with a 7% raise → £35,000 × 1.07 = £37,450. The increase amount alone is £35,000 × 0.07 = £2,450.',
  },
  {
    q: 'What is a 100% increase?',
    a: 'A 100% increase doubles the original value. The multiplier is 1 + 1.00 = 2. So a 100% increase on 50 gives 50 × 2 = 100. More generally, a 200% increase triples the value (multiplier = 3), and a 50% increase gives 1.5× the original.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PercentageIncreasePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Percentage Increase Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Find the new value after a percentage increase or decrease. Enter the
          original value, pick a percentage, and see the result instantly — with
          formula and step-by-step working.
        </p>
      </div>

      <AdBanner slot="6060606060" />

      <div className="mt-6">
        <PercentageIncrease />
      </div>

      <AdBanner slot="6161616161" className="mt-8" />

      {/* ── Educational section ──────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="explainer-heading">
        <h2
          id="explainer-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          Understanding Percentage Increase and Decrease
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            Percentage increases and decreases feel intuitive, but they hide a
            subtle asymmetry that catches many people out — in salary negotiations,
            pricing, and investment returns alike.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            The Multiplier Method
          </h3>
          <p>
            The cleanest way to apply a percentage change is to convert it into a
            single multiplier and then multiply. An increase of X% uses the multiplier
            1 + X/100; a decrease uses 1 − X/100.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-emerald-700">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Increase by 30%</p>
              <p>Multiplier = 1 + 0.30 = 1.30</p>
              <p className="text-gray-500 text-xs mt-1">200 × 1.30 = 260</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-rose-700">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Decrease by 30%</p>
              <p>Multiplier = 1 − 0.30 = 0.70</p>
              <p className="text-gray-500 text-xs mt-1">200 × 0.70 = 140</p>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Why Increases and Decreases Are Not Symmetric
          </h3>
          <p>
            A 20% increase followed by a 20% decrease does <em>not</em> return to
            the starting value. After increasing 100 by 20% you have 120. A 20%
            decrease on <em>120</em> gives 96 — not 100. The decrease is applied to
            a larger base, so the absolute loss is greater. To reverse a percentage
            increase exactly, you need a smaller percentage decrease.
          </p>
          <p>
            <strong>Reversal formula:</strong> Decrease needed = Increase ÷ (1 + Increase ÷ 100) × 100.
            For a 25% increase: 25 ÷ 1.25 × 100 = <strong>20% decrease</strong> to return to the original.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Compounding Multiple Changes
          </h3>
          <p>
            When applying several percentage changes in sequence, multiply the
            multipliers together. A salary that increases 10% one year and 8% the
            next grows by a combined factor of 1.10 × 1.08 = 1.188 — an effective
            18.8% total increase, not 18%. The order does not matter; multiplication
            is commutative.
          </p>
        </div>
      </section>

      {/* ── Asymmetry reference table ─────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="asym-heading">
        <h2 id="asym-heading" className="text-2xl font-bold text-gray-900 mb-2">
          Increase vs Reversal Decrease
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          The decrease required to return to the original after each increase — it is always less than the increase.
        </p>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Original</th>
                <th className="text-left px-4 py-3 font-semibold text-emerald-700">Increase</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">After Increase</th>
                <th className="text-left px-4 py-3 font-semibold text-rose-700">Decrease to Revert</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ASYMMETRY.map(({ original, inc, afterInc, decToRevert }) => (
                <tr key={inc} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-900">{original}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">+{inc}%</td>
                  <td className="px-4 py-3 text-gray-900">{afterInc}</td>
                  <td className="px-4 py-3 font-semibold text-rose-700">−{decToRevert}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Related tools ────────────────────────────────────────────── */}
      <section className="mt-12" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-lg font-bold text-gray-900 mb-4">
          Related Calculators
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {RELATED.map(({ href, label, desc }) => (
            <a
              key={href}
              href={href}
              className="group flex flex-col p-3 rounded-xl border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
            >
              <span className="text-sm font-semibold text-gray-900 group-hover:text-emerald-700">
                {label}
              </span>
              <span className="text-xs text-gray-500 mt-0.5">{desc}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl font-bold text-gray-900 mb-5">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQ.map(({ q, a }) => (
            <details
              key={q}
              className="group border border-gray-200 rounded-xl overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-white hover:bg-gray-50 transition-colors select-none">
                <span className="font-semibold text-gray-900 text-sm sm:text-base">{q}</span>
                <span aria-hidden="true" className="shrink-0 text-[10px] text-gray-400 transition-transform duration-200 group-open:rotate-90">▶</span>
              </summary>
              <div className="px-5 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                {a}
              </div>
            </details>
          ))}
        </div>
      </section>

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
