import WhatPercentOf from '@/components/WhatPercentOf'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'X is What Percent of Y? Percentage Calculator | Free',
  description:
    'Find what percentage one number is of another. Enter any part and whole to get the percentage, decimal, and fraction — with step-by-step working.',
  keywords: [
    'x is what percent of y',
    'what percent of calculator',
    'find the percentage',
    'percent of total',
    'what percentage is x of y',
    'test score percentage',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/what-percent-of' },
  openGraph: {
    title: 'X is What Percent of Y? — Instant Percentage Calculator',
    description:
      'Enter any two numbers to find what percentage the first is of the second. Works for test scores, budgets, sales targets, and more.',
    url: 'https://percentcalc.com/tools/what-percent-of',
  },
}

// ─── Related tools ────────────────────────────────────────────────────────────

const RELATED = [
  { href: '/tools/percentage-of',         label: 'Percentage Of',         desc: 'What is X% of Y?'                  },
  { href: '/tools/percentage-change',     label: 'Percentage Change',     desc: 'Change from old to new value'      },
  { href: '/tools/ratio-calculator',      label: 'Ratio Calculator',      desc: 'Convert ratios to percentages'     },
  { href: '/tools/percentage-difference', label: '% Difference',          desc: 'Symmetric difference between two values' },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'What is the formula for "X is what percent of Y"?',
    a: 'The formula is: Percentage = (X ÷ Y) × 100. Divide the part (X) by the whole (Y), then multiply by 100. For example, 25 is what percent of 200? → (25 ÷ 200) × 100 = 12.5%.',
  },
  {
    q: 'How do I calculate what percentage one number is of another without a calculator?',
    a: 'Divide the smaller number by the larger, then multiply by 100. If the numbers are simple, use mental math: 50 out of 200 is the same as 1 out of 4 (divide both by 50), which is 25%. For trickier numbers, convert to an easier ratio — 75 out of 300 is 1 out of 4 = 25%.',
  },
  {
    q: 'What percentage is 78 out of 100?',
    a: '78 out of 100 is simply 78%. When the total is 100, the percentage equals the part directly. For other totals, use the formula: (78 ÷ 90) × 100 = 86.67% for a score of 78 out of 90.',
  },
  {
    q: 'How do I convert a test score to a percentage?',
    a: 'Divide your raw score by the total possible marks, then multiply by 100. Example: score of 45 out of 60 → (45 ÷ 60) × 100 = 75%. Use the "Test Scores" tab above for a dedicated view.',
  },
  {
    q: 'What is the difference between "what percent of" and "percentage change"?',
    a: '"What percent of" expresses a part as a share of a whole at a single point in time — 30 is 60% of 50. "Percentage change" compares an old value to a new value over time — going from 50 to 60 is a 20% increase. They use different formulas and answer different questions.',
  },
  {
    q: 'How do I express a percentage as a fraction?',
    a: 'Divide the percentage by 100 and simplify. For example, 12.5% = 12.5/100 = 125/1000 = 1/8. For whole-number inputs the calculator shows the simplified fraction automatically — find the GCD of the part and whole, then divide both by it.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function WhatPercentOfPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          X is What Percent of Y?
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Enter any part and whole to find the percentage instantly — with the
          decimal, simplified fraction, and step-by-step working shown below.
        </p>
      </div>

      <AdBanner slot="3030303030" />

      <div className="mt-6">
        <WhatPercentOf />
      </div>

      <AdBanner slot="3131313131" className="mt-8" />

      {/* ── Educational section ──────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="explainer-heading">
        <h2
          id="explainer-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          Understanding Percentages as Parts of a Whole
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            The word <em>percent</em> comes from the Latin <em>per centum</em>,
            meaning &ldquo;out of a hundred.&rdquo; When you ask &ldquo;X is what
            percent of Y?&rdquo;, you are expressing the relationship between a
            <strong> part</strong> and a <strong>whole</strong> on a scale of 100.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">The Formula</h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-indigo-700">
            Percentage = (Part ÷ Whole) × 100
          </div>
          <p>
            Example: you scored 78 out of 90 on a test. The calculation is
            (78 ÷ 90) × 100 = <strong>86.7%</strong>. This means you answered
            correctly for 86.7 out of every 100 questions&mdash;even though the
            test only had 90.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Connection to Fractions and Decimals
          </h3>
          <p>
            A percentage is just a fraction with 100 as the denominator. 25% = 25/100
            = 1/4 = 0.25. All three forms express the same value — the choice of form
            depends on context. Decimals suit calculations; fractions communicate
            proportions neatly (&ldquo;one in four&rdquo;); percentages are easiest
            to read at a glance.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Common Applications
          </h3>
          <ul className="list-disc list-inside space-y-2 pl-1">
            <li>
              <strong>Test scores:</strong> (score ÷ max points) × 100 gives the grade percentage.
            </li>
            <li>
              <strong>Budget tracking:</strong> (amount spent ÷ total budget) × 100 shows how much of the budget is consumed.
            </li>
            <li>
              <strong>Sales targets:</strong> (achieved ÷ target) × 100 measures attainment — values above 100% mean over-achievement.
            </li>
            <li>
              <strong>Survey results:</strong> (yes responses ÷ total responses) × 100 converts counts to rates for comparison.
            </li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            When the Result Exceeds 100%
          </h3>
          <p>
            A percentage can exceed 100% when the part is larger than the whole —
            for example, achieving 55,000 against a target of 50,000 gives (55,000 ÷
            50,000) × 100 = <strong>110%</strong>. This is perfectly valid and common
            in sales, production, and performance contexts. It simply means you
            exceeded the reference value.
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
              className="group flex flex-col p-3 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
            >
              <span className="text-sm font-semibold text-gray-900 group-hover:text-indigo-700">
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
