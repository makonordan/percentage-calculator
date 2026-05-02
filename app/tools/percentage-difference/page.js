import PercentageDifference from '@/components/PercentageDifference'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Percentage Difference Calculator | Find % Difference Free',
  description:
    'Calculate the percentage difference between any two numbers. Symmetric formula — order does not matter. Includes step-by-step working and the difference vs. change distinction explained.',
  keywords: [
    'percentage difference calculator',
    'percent difference',
    'difference between two numbers percentage',
    'symmetric percentage',
    'percentage difference formula',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/percentage-difference' },
  openGraph: {
    title: 'Percentage Difference Calculator — Symmetric % Between Two Values',
    description:
      'Find the percentage difference between any two values. Unlike percentage change, order does not matter — swapping the values gives the same result.',
    url: 'https://percentcalc.com/tools/percentage-difference',
  },
}

// ─── Related tools ────────────────────────────────────────────────────────────

const RELATED = [
  { href: '/tools/percentage-change',  label: 'Percentage Change',  desc: 'Directional old → new change'        },
  { href: '/tools/what-percent-of',    label: 'What Percent Of',    desc: 'X is what % of Y?'                   },
  { href: '/tools/percentage-increase',label: 'Increase/Decrease',  desc: 'New value after applying a %'        },
  { href: '/tools/ratio-calculator',   label: 'Ratio Calculator',   desc: 'Convert ratios to percentages'       },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'What is percentage difference?',
    a: 'Percentage difference measures how far apart two values are, expressed as a percentage of their average. It is symmetric — unlike percentage change, neither value is treated as "old" or "new." Formula: |V1 − V2| ÷ ((V1 + V2) ÷ 2) × 100.',
  },
  {
    q: 'How is percentage difference different from percentage change?',
    a: 'Percentage change is directional: it measures how much a value changed from a specific starting point. Formula: (New − Old) ÷ |Old| × 100. Percentage difference is symmetric: it measures the gap between two values using their average as the reference. Use percentage change when one value is clearly "before" and the other is "after." Use percentage difference when the two values are independent measurements.',
  },
  {
    q: 'Can percentage difference be more than 100%?',
    a: 'Yes. If one value is close to zero and the other is large, the difference can exceed 100%. For example, comparing 1 and 100: |1 − 100| ÷ ((1 + 100) ÷ 2) × 100 = 99 ÷ 50.5 × 100 ≈ 196%. There is no upper theoretical limit.',
  },
  {
    q: 'Why does the formula divide by the average instead of one of the values?',
    a: 'Using the average (midpoint) ensures the result is the same regardless of which value you call V1 or V2. If you divided by V1, swapping V1 and V2 would give different answers — which is misleading when neither value is the natural reference point. The average treats both values equally.',
  },
  {
    q: 'How do I calculate the percentage difference between two prices?',
    a: 'Use the formula: |Price1 − Price2| ÷ ((Price1 + Price2) ÷ 2) × 100. For example, comparing a £35 and a £45 product: |35 − 45| ÷ ((35 + 45) ÷ 2) × 100 = 10 ÷ 40 × 100 = 25%. This tells you the prices differ by 25% relative to their average.',
  },
  {
    q: 'What does a 0% percentage difference mean?',
    a: 'A 0% percentage difference means the two values are identical. The absolute difference in the numerator is zero (|V1 − V2| = 0), so the result is 0 regardless of the denominator. This confirms the values are equal.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PercentageDifferencePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Percentage Difference Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Find the symmetric percentage difference between any two values — order
          does not matter. Enter both numbers and get the result with full
          step-by-step working.
        </p>
      </div>

      <AdBanner slot="4040404040" />

      <div className="mt-6">
        <PercentageDifference />
      </div>

      <AdBanner slot="4141414141" className="mt-8" />

      {/* ── Educational section ──────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="explainer-heading">
        <h2
          id="explainer-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          Percentage Difference vs Percentage Change
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            These two measures are frequently confused, but they serve very different
            purposes. Choosing the wrong one can produce misleading results.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            When to Use Percentage Difference
          </h3>
          <p>
            Use percentage difference when you are comparing two independent values
            and neither is the natural reference point. Classic examples:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-1">
            <li>Comparing prices at two different stores</li>
            <li>Measuring the spread between two survey results</li>
            <li>Scientific experiments where two instruments give different readings</li>
            <li>Comparing salaries at two companies without knowing which is &ldquo;correct&rdquo;</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            When to Use Percentage Change
          </h3>
          <p>
            Use percentage change when there is a clear &ldquo;before&rdquo; (old value) and
            &ldquo;after&rdquo; (new value). The old value is the reference point:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-1">
            <li>Stock price last year vs. this year</li>
            <li>Your weight before and after a diet</li>
            <li>Sales figures from Q1 to Q2</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            The Symmetry Property
          </h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-violet-700">
            |V1 − V2| ÷ ((V1 + V2) ÷ 2) × 100
          </div>
          <p>
            Because the formula uses the <strong>average</strong> of the two values as its
            denominator, swapping V1 and V2 produces the same result. This is the defining
            property of percentage difference. Percentage change is <em>not</em> symmetric —
            going from 80 to 100 is a +25% change, but going from 100 to 80 is a −20% change.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Interpreting Large Values
          </h3>
          <p>
            When one value is close to zero, percentage difference can become very
            large or even undefined (if both values are zero, the denominator
            collapses). In practice, a result above 100% simply means the two values
            differ by more than their average — a meaningful signal that the gap
            is substantial relative to either value.
          </p>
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
              className="group flex flex-col p-3 rounded-xl border border-gray-200 hover:border-violet-300 hover:bg-violet-50 transition-colors"
            >
              <span className="text-sm font-semibold text-gray-900 group-hover:text-violet-700">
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
