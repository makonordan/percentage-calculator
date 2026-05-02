import MarginCalculator from '@/components/MarginCalculator'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Profit Margin Calculator - Calculate Margin & Markup | Free',
  description:
    'Calculate profit margin, markup, and gross profit instantly. Find selling price from cost and markup, or find the maximum cost that achieves a target margin.',
  keywords: [
    'profit margin calculator',
    'markup calculator',
    'gross margin calculator',
    'margin vs markup',
    'selling price calculator',
    'how to calculate profit margin',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/margin-calculator' },
  openGraph: {
    title: 'Profit Margin Calculator — Margin, Markup & Gross Profit',
    description:
      'Three modes: calculate margin from revenue and cost, find selling price from markup, or find maximum cost from a target margin.',
    url: 'https://percentcalc.com/tools/margin-calculator',
  },
}

// ─── Industry benchmarks ──────────────────────────────────────────────────────

const BENCHMARKS = [
  { industry: 'Software / SaaS',         gross: '70–85%',  net: '15–30%', note: 'High R&D, low variable cost per user'              },
  { industry: 'Consulting / Professional', gross: '40–60%', net: '15–25%', note: 'Labor-driven; varies by seniority mix'             },
  { industry: 'E-commerce (general)',     gross: '30–50%',  net: '2–5%',   note: 'Thin net margins due to shipping and ads'          },
  { industry: 'Retail (general)',         gross: '25–50%',  net: '2–6%',   note: 'Wide range by category; apparel higher than food'  },
  { industry: 'Manufacturing',            gross: '25–40%',  net: '5–15%',  note: 'Volume-dependent; capital-intensive'               },
  { industry: 'Wholesale / Distribution', gross: '15–30%',  net: '2–5%',   note: 'Low margin, high volume model'                    },
  { industry: 'Restaurants / Food Service', gross: '60–70%', net: '3–9%',  note: 'Gross looks high; labor and overhead shrink net'   },
  { industry: 'Grocery / Supermarket',    gross: '20–30%',  net: '1–3%',   note: 'Among the thinnest net margins in retail'         },
  { industry: 'Healthcare / Pharma',      gross: '40–70%',  net: '10–25%', note: 'Highly regulated; branded drugs have high margins' },
  { industry: 'Real Estate (brokerage)',  gross: '80–90%',  net: '10–30%', note: 'Revenue is commission; variable agent pay'        },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'What is the difference between margin and markup?',
    a: 'Margin (profit margin) expresses profit as a percentage of the selling price (revenue). Markup expresses profit as a percentage of the cost. Both measure the same profit in dollars — they just use a different base. A 50% markup is always a 33.3% margin. Margin is typically used in finance and pricing; markup is common in retail and wholesale.',
  },
  {
    q: 'How do I calculate profit margin?',
    a: 'Profit Margin = ((Revenue − Cost) ÷ Revenue) × 100. For example, selling a product for $250 that cost $150: Gross Profit = $100, Margin = ($100 ÷ $250) × 100 = 40%.',
  },
  {
    q: 'What is a good profit margin?',
    a: 'It depends on the industry. Software and SaaS businesses often achieve 70–85% gross margins. Retail typically sees 25–50%. Restaurants have 60–70% gross margins but only 3–9% net after labor and overheads. A "good" margin is one that exceeds your industry average and covers all fixed costs comfortably.',
  },
  {
    q: 'How do I convert markup to margin?',
    a: 'Margin = Markup ÷ (100 + Markup) × 100. For example, a 50% markup: 50 ÷ (100 + 50) × 100 = 33.3% margin. To go the other way: Markup = Margin ÷ (100 − Margin) × 100. A 40% margin: 40 ÷ (100 − 40) × 100 = 66.7% markup.',
  },
  {
    q: 'What is the formula to find selling price from cost and margin?',
    a: 'Selling Price = Cost ÷ (1 − Margin ÷ 100). For example, your cost is $120 and you want a 40% margin: $120 ÷ (1 − 0.40) = $120 ÷ 0.60 = $200. You would sell for $200, earning $80 profit — which is 40% of $200.',
  },
  {
    q: 'What is gross margin vs net margin?',
    a: 'Gross margin is calculated before operating expenses: it only subtracts the direct cost of goods sold (COGS) from revenue. Net margin subtracts all expenses — COGS, operating costs, interest, and taxes. A business can have a 60% gross margin and a 5% net margin if it has high rent, salaries, or advertising costs.',
  },
  {
    q: 'What is a 100% markup?',
    a: 'A 100% markup means you sell the item for double what you paid. If your cost is $50, a 100% markup gives a selling price of $100. The resulting profit margin is 50% — you keep half the revenue as profit.',
  },
  {
    q: 'How do I find the maximum cost to hit a target margin?',
    a: 'Max Cost = Selling Price × (1 − Target Margin ÷ 100). If you want a 30% margin selling at $200: Max Cost = $200 × (1 − 0.30) = $200 × 0.70 = $140. Your cost must stay at or below $140 to achieve that margin. Use the "Find Cost" tab in the calculator above.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MarginCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Profit Margin Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Calculate gross profit, margin %, and markup % from revenue and cost —
          or work backwards to find a selling price or maximum cost. Live results,
          no button needed.
        </p>
      </div>

      <AdBanner slot="1112111211" />

      {/* Calculator */}
      <div className="mt-6">
        <MarginCalculator />
      </div>

      <AdBanner slot="1213121312" className="mt-8" />

      {/* ── Margin vs Markup deep explanation ───────────────────────────── */}
      <section className="mt-14" aria-labelledby="margin-markup-heading">
        <h2
          id="margin-markup-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          Margin vs Markup — What&apos;s the Difference?
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            Margin and markup are two of the most commonly confused terms in
            business pricing — and the confusion is expensive. Using markup when
            you mean margin (or vice versa) can result in pricing that consistently
            undercuts your profitability targets, sometimes by a significant amount.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Profit Margin
          </h3>
          <p>
            Profit margin measures profit as a percentage of <strong>revenue</strong>{' '}
            (the selling price). It answers the question: &ldquo;Of every dollar I
            receive from a customer, how many cents are profit?&rdquo;
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-green-700">
            Margin = ((Revenue − Cost) ÷ Revenue) × 100
          </div>
          <p>
            Example: you sell a product for $200 that cost you $120. Gross profit is
            $80. Margin = ($80 ÷ $200) × 100 = <strong>40%</strong>. This means 40
            cents of every dollar received is profit.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Markup
          </h3>
          <p>
            Markup measures profit as a percentage of <strong>cost</strong>. It
            answers: &ldquo;How much have I added on top of what I paid?&rdquo;
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-purple-700">
            Markup = ((Revenue − Cost) ÷ Cost) × 100
          </div>
          <p>
            Using the same example: $80 profit on a $120 cost. Markup = ($80 ÷
            $120) × 100 = <strong>66.7%</strong>. This means you charged 66.7% more
            than the cost.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Why They&apos;re Different — and Why It Matters
          </h3>
          <p>
            Both numbers describe the same $80 profit on the same transaction, but
            they express it relative to different bases. Margin will always be lower
            than markup for any positive profit, because revenue (the larger number)
            is in the denominator for margin, while cost (the smaller number) is in
            the denominator for markup.
          </p>
          <p>
            <strong>The dangerous mistake:</strong> setting a target of &ldquo;30%
            profit&rdquo; and accidentally applying it as a 30% markup. If your cost
            is $100 and you add a 30% markup, you sell at $130 — but your margin is
            only $30 ÷ $130 = <strong>23.1%</strong>, not 30%. Over thousands of
            transactions, this gap between the target and the actual margin
            compounds into significant revenue loss.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Converting Between the Two
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Markup → Margin</p>
              <p className="text-indigo-700">Margin = Markup ÷ (100 + Markup) × 100</p>
              <p className="text-gray-500 text-xs mt-2">50% markup → 33.3% margin</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-2">Margin → Markup</p>
              <p className="text-indigo-700">Markup = Margin ÷ (100 − Margin) × 100</p>
              <p className="text-gray-500 text-xs mt-2">40% margin → 66.7% markup</p>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Which Should You Use?
          </h3>
          <ul className="list-disc list-inside space-y-2 pl-1">
            <li>
              <strong>Use margin</strong> when talking to investors, accountants,
              and in financial reporting. Gross margin and net margin are the
              standard metrics in P&amp;L statements.
            </li>
            <li>
              <strong>Use markup</strong> when pricing products in retail or
              wholesale where you know the cost and need to set a price. A
              &ldquo;keystone&rdquo; markup (100%) simply doubles the cost.
            </li>
            <li>
              <strong>Always clarify</strong> which measure you mean in internal
              discussions — &ldquo;we need 40% on this product&rdquo; is ambiguous
              without specifying margin or markup.
            </li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Gross Margin vs Net Margin
          </h3>
          <p>
            Gross margin only deducts the direct cost of goods sold (COGS) from
            revenue. Net margin deducts everything — COGS, operating expenses,
            interest, and taxes. A software company might show an 80% gross margin
            but a 15% net margin after salaries, servers, and marketing spend. For
            pricing decisions, gross margin is most relevant. For overall business
            health, net margin is the truer measure.
          </p>
        </div>
      </section>

      {/* ── Industry benchmark margins ───────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="benchmarks-heading">
        <h2
          id="benchmarks-heading"
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          Typical Profit Margins by Industry
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          Industry medians — individual businesses vary widely based on scale,
          efficiency, and market positioning.
        </p>

        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Industry</th>
                <th className="text-left px-4 py-3 font-semibold text-green-700">Gross Margin</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Net Margin</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 hidden lg:table-cell">Key Driver</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {BENCHMARKS.map(({ industry, gross, net, note }) => (
                <tr key={industry} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{industry}</td>
                  <td className="px-4 py-3 font-semibold text-green-700">{gross}</td>
                  <td className="px-4 py-3 text-gray-700">{net}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-gray-400">
          Figures are approximate industry medians. Actual margins depend on company
          size, geography, pricing power, and operational efficiency.
        </p>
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
                <span className="font-semibold text-gray-900 text-sm sm:text-base">{q}</span>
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

      {/* JSON-LD FAQ schema */}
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
