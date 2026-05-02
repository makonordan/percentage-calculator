import RatioCalculator from '@/components/RatioCalculator'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Ratio to Percentage Calculator | Convert Ratio to % Free',
  description:
    'Convert any ratio (part : total) to a percentage, or convert a percentage back to its simplified ratio. GCD simplification shown step by step.',
  keywords: [
    'ratio to percentage',
    'percentage to ratio',
    'convert ratio to percent',
    'fraction to percentage',
    'ratio calculator',
    'simplify ratio',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/ratio-calculator' },
  openGraph: {
    title: 'Ratio to Percentage Calculator — Convert Ratio ↔ %',
    description:
      'Two modes: convert a Part:Total ratio to a percentage, or convert any percentage back to its simplified ratio using GCD.',
    url: 'https://percentcalc.com/tools/ratio-calculator',
  },
}

// ─── Common ratios reference table ───────────────────────────────────────────

const COMMON = [
  { ratio: '1 : 2',  pct: '50%',    note: 'Half'               },
  { ratio: '1 : 3',  pct: '33.33%', note: 'One third'          },
  { ratio: '1 : 4',  pct: '25%',    note: 'One quarter'        },
  { ratio: '2 : 3',  pct: '66.67%', note: 'Two thirds'         },
  { ratio: '3 : 4',  pct: '75%',    note: 'Three quarters'     },
  { ratio: '1 : 5',  pct: '20%',    note: 'One fifth'          },
  { ratio: '2 : 5',  pct: '40%',    note: 'Two fifths'         },
  { ratio: '3 : 5',  pct: '60%',    note: 'Three fifths'       },
  { ratio: '4 : 5',  pct: '80%',    note: 'Four fifths'        },
  { ratio: '1 : 8',  pct: '12.5%',  note: 'One eighth'         },
  { ratio: '3 : 8',  pct: '37.5%',  note: 'Three eighths'      },
  { ratio: '5 : 8',  pct: '62.5%',  note: 'Five eighths'       },
]

// ─── Related tools ────────────────────────────────────────────────────────────

const RELATED = [
  { href: '/tools/what-percent-of',    label: 'What Percent Of',   desc: 'X is what % of Y?'              },
  { href: '/tools/percentage-of',      label: 'Percentage Of',     desc: 'What is X% of Y?'               },
  { href: '/tools/percentage-difference', label: '% Difference',   desc: 'Symmetric gap between two values' },
  { href: '/tools/percentage-increase',label: 'Increase/Decrease', desc: 'New value after applying a %'  },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'How do I convert a ratio to a percentage?',
    a: 'Divide the part by the total (denominator), then multiply by 100. For example, the ratio 3:4 means 3 out of every 4 parts, so (3 ÷ 4) × 100 = 75%. The formula is: Percentage = (Part ÷ Total) × 100.',
  },
  {
    q: 'How do I convert a percentage to a ratio?',
    a: 'Express the percentage as a fraction over 100, then simplify using the GCD. For example, 75% = 75/100. GCD(75, 100) = 25, so divide both by 25 to get 3/4, meaning the simplified ratio is 3:4.',
  },
  {
    q: 'What is the ratio equivalent of 75%?',
    a: '75% = 75/100. Dividing both by GCD(75, 100) = 25 gives 3/4, so the ratio is 3:4. This means 3 parts out of every 4 total parts, or equivalently, 3 parts for every 1 non-part (3:1 in part-to-part notation).',
  },
  {
    q: 'What is the difference between a part-to-part and part-to-whole ratio?',
    a: 'A part-to-whole ratio (like 3:4) compares a part to the entire group — 3 out of 4 total. This converts directly to a percentage. A part-to-part ratio (like 3:1) compares two parts to each other — 3 of one thing for every 1 of another. To convert a part-to-part ratio to a percentage, first find the total: 3 + 1 = 4, then 3/4 = 75%. This calculator uses part-to-whole notation.',
  },
  {
    q: 'How do I simplify a ratio?',
    a: 'Find the GCD (Greatest Common Divisor) of both numbers, then divide each by it. For example, to simplify 12:16, GCD(12, 16) = 4, so 12 ÷ 4 = 3 and 16 ÷ 4 = 4, giving 3:4. To find the GCD manually, list the factors of each number and identify the largest common one.',
  },
  {
    q: 'Is a ratio the same as a fraction?',
    a: 'A ratio is closely related to a fraction. A ratio A:B can be written as the fraction A/B. However, a ratio compares two quantities while a fraction represents a part of a whole. When the denominator of the fraction equals the total (A + B or just B in part-to-whole notation), the fraction directly converts to a percentage by multiplying by 100.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RatioCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Ratio to Percentage Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Convert a Part&nbsp;:&nbsp;Total ratio to a percentage — or enter a
          percentage to get its simplified ratio. GCD simplification shown at every
          step.
        </p>
      </div>

      <AdBanner slot="5050505050" />

      <div className="mt-6">
        <RatioCalculator />
      </div>

      <AdBanner slot="5151515151" className="mt-8" />

      {/* ── Educational section ──────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="explainer-heading">
        <h2
          id="explainer-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          Ratios, Fractions, and Percentages
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            A ratio describes a proportional relationship between two quantities.
            The ratio 3:4 says &ldquo;3 parts for every 4 total parts.&rdquo; A
            percentage says the same thing on a scale of 100. Both representations
            are equivalent — they are different languages for the same idea.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Part-to-Whole vs Part-to-Part Ratios
          </h3>
          <p>
            There are two kinds of ratios, and confusing them is a common source of
            errors. A <strong>part-to-whole</strong> ratio (3:4) compares a subset
            to the entire group. This converts directly to a percentage: 3 ÷ 4 × 100
            = 75%. A <strong>part-to-part</strong> ratio (3:1) compares two subsets
            to each other. To convert it, first calculate the total: 3 + 1 = 4, then
            3 ÷ 4 = 75% for the first part. This calculator uses part-to-whole ratios.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Simplifying Ratios with the GCD
          </h3>
          <p>
            Any ratio can be simplified by dividing both numbers by their Greatest
            Common Divisor. For example, 75:100 — the GCD of 75 and 100 is 25.
            Dividing both by 25 gives 3:4. The simplified ratio is mathematically
            identical to the original; it is simply easier to read and communicate.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Real-World Uses
          </h3>
          <ul className="list-disc list-inside space-y-1 pl-1">
            <li><strong>Maps:</strong> a scale of 1:50,000 means 1 cm on the map = 50,000 cm in reality</li>
            <li><strong>Recipes:</strong> a 2:1 flour-to-butter ratio helps scale quantities up or down</li>
            <li><strong>Finance:</strong> a 60:40 equity-to-bond portfolio split equals 60% stocks</li>
            <li><strong>Exams:</strong> passing 36 out of 45 questions is a 4:5 ratio = 80%</li>
          </ul>
        </div>
      </section>

      {/* ── Common ratios table ───────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="table-heading">
        <h2 id="table-heading" className="text-2xl font-bold text-gray-900 mb-2">
          Common Ratios and Their Percentages
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          Part-to-whole ratios (Part : Total) — quick reference.
        </p>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Ratio (Part : Total)</th>
                <th className="text-left px-4 py-3 font-semibold text-teal-700">Percentage</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {COMMON.map(({ ratio, pct, note }) => (
                <tr key={ratio} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono font-medium text-gray-900">{ratio}</td>
                  <td className="px-4 py-3 font-semibold text-teal-700">{pct}</td>
                  <td className="px-4 py-3 text-gray-500">{note}</td>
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
              className="group flex flex-col p-3 rounded-xl border border-gray-200 hover:border-teal-300 hover:bg-teal-50 transition-colors"
            >
              <span className="text-sm font-semibold text-gray-900 group-hover:text-teal-700">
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
