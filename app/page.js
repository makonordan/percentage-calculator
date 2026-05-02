import Link from 'next/link'
import AdBanner from '@/components/AdBanner'
import HomeQuickCalc from '@/components/HomeQuickCalc'

export const metadata = {
  title: 'Percentage Calculator - All Percentage Calculations | Free & Instant',
  description:
    'Free percentage calculators for every use case. Calculate percentages, discounts, tips, taxes, profit margins, grades, and more. Step-by-step working shown for every calculation.',
  keywords: [
    'percentage calculator',
    'percent calculator',
    'how to calculate percentage',
    'percentage formula',
    'discount calculator',
    'tip calculator',
    'tax calculator',
    'profit margin calculator',
    'grade calculator',
  ],
  alternates: { canonical: 'https://percentcalc.com' },
  openGraph: {
    title: 'Percentage Calculator — Every Calculation You\'ll Ever Need',
    description:
      '12 free percentage tools for students, shoppers, and businesses. Instant results with step-by-step formulas.',
    url: 'https://percentcalc.com',
  },
}

// ─── Tool definitions ─────────────────────────────────────────────────────────

const TOOLS = [
  // Group 1 — Core math
  {
    href: '/tools/percentage-of',
    icon: '%',
    name: 'What is X% of Y?',
    desc: 'The most common percentage calculation',
    example: 'What is 15% of 200? → 30',
    style: { icon: 'bg-indigo-100 text-indigo-700', border: 'hover:border-indigo-300', bg: 'hover:bg-indigo-50/40', link: 'text-indigo-600' },
  },
  {
    href: '/tools/what-percent-of',
    icon: '🔢',
    name: 'X is What % of Y?',
    desc: 'Find the percentage one number is of another',
    example: '25 is what % of 200? → 12.5%',
    style: { icon: 'bg-blue-100 text-blue-700', border: 'hover:border-blue-300', bg: 'hover:bg-blue-50/40', link: 'text-blue-600' },
  },
  {
    href: '/tools/percentage-change',
    icon: '↕️',
    name: 'Percentage Change',
    desc: 'Calculate increase or decrease between values',
    example: '50 → 75: what % change? → +50%',
    style: { icon: 'bg-violet-100 text-violet-700', border: 'hover:border-violet-300', bg: 'hover:bg-violet-50/40', link: 'text-violet-600' },
  },
  {
    href: '/tools/percentage-difference',
    icon: '↔️',
    name: 'Percentage Difference',
    desc: 'Compare two values symmetrically',
    example: '80 vs 100: % difference? → 22.2%',
    style: { icon: 'bg-purple-100 text-purple-700', border: 'hover:border-purple-300', bg: 'hover:bg-purple-50/40', link: 'text-purple-600' },
  },
  // Group 2 — Money
  {
    href: '/tools/discount-calculator',
    icon: '🏷️',
    name: 'Discount Calculator',
    desc: 'Find the final price after any discount',
    example: '£120 at 25% off → £90 (save £30)',
    style: { icon: 'bg-orange-100 text-orange-700', border: 'hover:border-orange-300', bg: 'hover:bg-orange-50/40', link: 'text-orange-600' },
  },
  {
    href: '/tools/tip-calculator',
    icon: '💳',
    name: 'Tip Calculator',
    desc: 'Calculate tip and split the bill',
    example: '$85 bill, 15% tip → $12.75 tip',
    style: { icon: 'bg-amber-100 text-amber-700', border: 'hover:border-amber-300', bg: 'hover:bg-amber-50/40', link: 'text-amber-600' },
  },
  {
    href: '/tools/tax-calculator',
    icon: '🧾',
    name: 'Tax Calculator',
    desc: 'Add or remove VAT, GST, or sales tax',
    example: '$100 + 20% VAT → $120 total',
    style: { icon: 'bg-yellow-100 text-yellow-700', border: 'hover:border-yellow-300', bg: 'hover:bg-yellow-50/40', link: 'text-yellow-700' },
  },
  {
    href: '/tools/margin-calculator',
    icon: '📊',
    name: 'Profit Margin',
    desc: 'Calculate margin, markup, and gross profit',
    example: 'Cost $80, sell $120 → 33.3% margin',
    style: { icon: 'bg-green-100 text-green-700', border: 'hover:border-green-300', bg: 'hover:bg-green-50/40', link: 'text-green-600' },
  },
  // Group 3 — Life & education
  {
    href: '/tools/grade-calculator',
    icon: '🎓',
    name: 'Grade Calculator',
    desc: 'Convert scores to percentages and GPA',
    example: '78/90 → 86.7% → B+ → 3.3 GPA',
    style: { icon: 'bg-teal-100 text-teal-700', border: 'hover:border-teal-300', bg: 'hover:bg-teal-50/40', link: 'text-teal-600' },
  },
  {
    href: '/tools/ratio-calculator',
    icon: '⚖️',
    name: 'Ratio Calculator',
    desc: 'Convert ratios to percentages and back',
    example: '3:4 ratio → 75%',
    style: { icon: 'bg-cyan-100 text-cyan-700', border: 'hover:border-cyan-300', bg: 'hover:bg-cyan-50/40', link: 'text-cyan-600' },
  },
  {
    href: '/tools/percentage-increase',
    icon: '📈',
    name: 'Percentage Increase',
    desc: 'Find the new value after an increase',
    example: '200 + 25% → 250',
    style: { icon: 'bg-emerald-100 text-emerald-700', border: 'hover:border-emerald-300', bg: 'hover:bg-emerald-50/40', link: 'text-emerald-600' },
  },
  {
    href: '/tools/percentage-increase',
    icon: '📉',
    name: 'Percentage Decrease',
    desc: 'Find the new value after a decrease',
    example: '200 − 25% → 150',
    style: { icon: 'bg-rose-100 text-rose-700', border: 'hover:border-rose-300', bg: 'hover:bg-rose-50/40', link: 'text-rose-600' },
  },
]

// ─── Formula reference table ──────────────────────────────────────────────────

const FORMULAS = [
  { calc: 'What is X% of Y?',       formula: '(X ÷ 100) × Y',                            example: '15% of 200 = 30'            },
  { calc: 'X is what % of Y?',      formula: '(X ÷ Y) × 100',                            example: '30 ÷ 200 × 100 = 15%'       },
  { calc: 'Percentage change',       formula: '((New − Old) ÷ |Old|) × 100',              example: '50→75 = +50%'               },
  { calc: 'Percentage difference',   formula: '(|A−B| ÷ ((A+B)÷2)) × 100',               example: '80 vs 100 = 22.2%'          },
  { calc: 'Percentage increase',     formula: 'Original × (1 + %÷100)',                   example: '200 × 1.25 = 250'           },
  { calc: 'Percentage decrease',     formula: 'Original × (1 − %÷100)',                   example: '200 × 0.75 = 150'           },
  { calc: 'Discount sale price',     formula: 'Original × (1 − Disc%÷100)',               example: '£120 × 0.75 = £90'          },
  { calc: 'Add tax',                 formula: 'Price × (1 + Rate÷100)',                   example: '$100 × 1.20 = $120'         },
  { calc: 'Remove tax',              formula: 'Total ÷ (1 + Rate÷100)',                   example: '$120 ÷ 1.20 = $100'         },
  { calc: 'Profit margin',           formula: '((Revenue − Cost) ÷ Revenue) × 100',       example: '(120−80) ÷ 120 = 33.3%'    },
  { calc: 'Markup',                  formula: '((Revenue − Cost) ÷ Cost) × 100',          example: '(120−80) ÷ 80 = 50%'       },
  { calc: 'Tip amount',              formula: 'Bill × (Tip% ÷ 100)',                      example: '$85 × 0.15 = $12.75'        },
  { calc: 'Grade percentage',        formula: '(Score ÷ Total) × 100',                    example: '78÷90 × 100 = 86.7%'        },
  { calc: 'Ratio to percentage',     formula: '(Part ÷ Total) × 100',                     example: '3÷4 × 100 = 75%'            },
]

// ─── Use cases ────────────────────────────────────────────────────────────────

const USE_CASES = [
  {
    icon: '🎓', title: 'Students',
    items: ['Convert test scores to percentages', 'Calculate semester GPA from grades', 'Find what grade you need on a final exam', 'Understand assignment weight impact'],
    links: [{ href: '/tools/grade-calculator', label: 'Grade Calculator' }, { href: '/tools/what-percent-of', label: 'What % Of' }],
    style: { card: 'border-indigo-100 bg-indigo-50/30', title: 'text-indigo-700', link: 'text-indigo-600 hover:text-indigo-800' },
  },
  {
    icon: '🛒', title: 'Shoppers',
    items: ['Find sale price after a discount', 'Calculate cashback value', 'Check if tax is included in a price', 'Compare percentage savings across deals'],
    links: [{ href: '/tools/discount-calculator', label: 'Discount Calculator' }, { href: '/tools/tax-calculator', label: 'Tax Calculator' }],
    style: { card: 'border-emerald-100 bg-emerald-50/30', title: 'text-emerald-700', link: 'text-emerald-600 hover:text-emerald-800' },
  },
  {
    icon: '💼', title: 'Business',
    items: ['Calculate profit margin and markup', 'Measure revenue growth or decline', 'Add or remove VAT from invoices', 'Track sales target attainment'],
    links: [{ href: '/tools/margin-calculator', label: 'Margin Calculator' }, { href: '/tools/percentage-change', label: '% Change' }],
    style: { card: 'border-blue-100 bg-blue-50/30', title: 'text-blue-700', link: 'text-blue-600 hover:text-blue-800' },
  },
  {
    icon: '💹', title: 'Finance',
    items: ['Measure return on investment', 'Calculate portfolio allocation percentages', 'Compare interest rates as % differences', 'Track value after market increases/drops'],
    links: [{ href: '/tools/percentage-increase', label: 'Increase/Decrease' }, { href: '/tools/percentage-change', label: '% Change' }],
    style: { card: 'border-violet-100 bg-violet-50/30', title: 'text-violet-700', link: 'text-violet-600 hover:text-violet-800' },
  },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'How do I calculate the percentage of a number?',
    a: 'Multiply the number by the percentage and divide by 100. Formula: (Percentage ÷ 100) × Number. For example, 15% of 200 = (15 ÷ 100) × 200 = 0.15 × 200 = 30.',
  },
  {
    q: 'What is percentage change?',
    a: 'Percentage change measures how much a value increased or decreased relative to its original value. Formula: ((New − Old) ÷ |Old|) × 100. A positive result means an increase; negative means a decrease. Example: going from 80 to 100 is a +25% change.',
  },
  {
    q: 'How do I calculate a discount?',
    a: 'Sale Price = Original Price × (1 − Discount% ÷ 100). For a 30% discount on £150: £150 × (1 − 0.30) = £150 × 0.70 = £105. You save £45.',
  },
  {
    q: 'How do I calculate tip at a restaurant?',
    a: 'Tip Amount = Bill × (Tip% ÷ 100). For a 15% tip on a $85 bill: $85 × 0.15 = $12.75. To split equally: divide the total (bill + tip) by the number of people.',
  },
  {
    q: 'What is profit margin vs markup?',
    a: 'Margin expresses profit as a percentage of the selling price (revenue). Markup expresses profit as a percentage of the cost. Same profit in dollars — different base. If cost is $80 and price is $120, margin = ($40÷$120)×100 = 33.3%, markup = ($40÷$80)×100 = 50%.',
  },
  {
    q: 'How do I convert a grade to a percentage?',
    a: 'Divide your score by the total possible marks and multiply by 100. Score ÷ Total × 100. Example: 45 out of 60 = (45÷60)×100 = 75%. A 75% typically corresponds to a C or C+ in the US grading system.',
  },
  {
    q: 'What is percentage difference?',
    a: 'Percentage difference is a symmetric measure of the gap between two values, using their average as the reference. Formula: |V1−V2| ÷ ((V1+V2)÷2) × 100. Unlike percentage change, order does not matter — swapping the values gives the same result.',
  },
  {
    q: 'How do I add tax to a price?',
    a: 'Multiply the pre-tax price by (1 + Tax Rate ÷ 100). For a $100 item at 20% VAT: $100 × 1.20 = $120. The tax amount alone is $100 × 0.20 = $20.',
  },
  {
    q: 'How do I remove tax from a price?',
    a: 'Divide the tax-inclusive price by (1 + Tax Rate ÷ 100). For a $120 total at 20% VAT: $120 ÷ 1.20 = $100 pre-tax price. Tax amount = $120 − $100 = $20. Never multiply by (1 − rate) — that gives the wrong answer.',
  },
  {
    q: 'How do I calculate percentage increase?',
    a: 'New Value = Original × (1 + Percentage ÷ 100). For a 25% increase on 80: 80 × 1.25 = 100. The multiplier method makes it a single step — no need to calculate the increase separately then add it.',
  },
  {
    q: 'How do I calculate percentage decrease?',
    a: 'New Value = Original × (1 − Percentage ÷ 100). For a 20% decrease on 150: 150 × 0.80 = 120. Note: a 20% increase followed by a 20% decrease does not return to the original — decreasing by 20% on a larger base removes more than the original increase added.',
  },
  {
    q: 'What is a good profit margin?',
    a: 'It depends entirely on the industry. Software and SaaS businesses commonly achieve 70–85% gross margins. Retail is typically 25–50%. Restaurants have 60–70% gross margins but only 3–9% net margins after labor and overheads. A "good" margin beats your industry average and covers all fixed costs comfortably.',
  },
  {
    q: 'How do I calculate GPA?',
    a: 'Convert each letter grade to grade points (A=4.0, B=3.0, etc.), multiply each by the course credit hours, sum all the results, then divide by total credit hours. Example: a 3-credit A (4.0×3=12) and a 3-credit B (3.0×3=9) gives GPA = (12+9)÷6 = 3.5.',
  },
  {
    q: 'What grade do I need on my final exam?',
    a: 'Use the formula: Needed Score = (Target Grade − Current Grade × (1 − Exam Weight÷100)) ÷ (Exam Weight÷100). Example: current grade 70%, target 75%, exam is 40% of final grade: (75 − 70×0.60) ÷ 0.40 = (75 − 42) ÷ 0.40 = 82.5%. You need at least 82.5% on the exam.',
  },
  {
    q: 'How do I convert a ratio to a percentage?',
    a: 'Divide the part by the total and multiply by 100. For the ratio 3:4, the calculation is (3÷4)×100 = 75%. If you have a part-to-part ratio like 3:1, first find the total (3+1=4), then 3÷4×100 = 75% for the first part.',
  },
  {
    q: 'What is the difference between percentage and percentile?',
    a: 'A percentage is a proportion expressed out of 100 — your test score is 85%. A percentile is a rank within a distribution — scoring in the 85th percentile means you scored higher than 85% of other test-takers. You could score 60% on a test but be in the 90th percentile if the test was very hard and most others scored lower.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-0">

      {/* ── 1. Hero ──────────────────────────────────────────────────────── */}
      <section className="text-center py-12 sm:py-16 px-4 -mx-4 mb-10 bg-gradient-to-b from-indigo-50 via-white to-transparent">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          Percentage Calculator —<br className="hidden sm:inline" />{' '}
          Every Calculation You&apos;ll Ever Need
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
          12 free percentage tools for students, shoppers, and businesses.
          Instant results with step-by-step formulas shown.
        </p>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {['⚡ Instant', '📐 Formula Shown', '📱 Works on Mobile', '🆓 Always Free'].map(badge => (
            <span
              key={badge}
              className="inline-flex items-center px-4 py-1.5 bg-white rounded-full text-sm font-medium text-gray-700 border border-gray-200 shadow-sm"
            >
              {badge}
            </span>
          ))}
        </div>
      </section>

      {/* ── 2. Quick calculator widget ───────────────────────────────────── */}
      <section className="mb-10" aria-label="Quick percentage calculator">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-900">Quick Calculate</h2>
          <span className="text-xs text-gray-400">No signup — results are instant</span>
        </div>
        <HomeQuickCalc />
      </section>

      {/* ── 3. Ad ────────────────────────────────────────────────────────── */}
      <AdBanner slot="1111111111" />

      {/* ── 4. Tools grid ────────────────────────────────────────────────── */}
      <section className="mt-10" aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="text-2xl font-bold text-gray-900 mb-1">
          All 12 Percentage Calculators
        </h2>
        <p className="text-gray-500 text-sm mb-6">Choose the calculator that matches your question.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href + tool.name}
              href={tool.href}
              className={`group block bg-white rounded-2xl border border-gray-200 p-5 transition-all hover:shadow-md ${tool.style.border} ${tool.style.bg}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`w-10 h-10 flex items-center justify-center rounded-xl text-xl shrink-0 ${tool.style.icon}`}
                  aria-hidden="true"
                >
                  {tool.icon}
                </span>
                <h3 className="font-bold text-gray-900 leading-snug text-sm sm:text-base">
                  {tool.name}
                </h3>
              </div>
              <p className="text-sm text-gray-500 mb-2">{tool.desc}</p>
              <p className="text-xs font-mono text-gray-400 bg-gray-50 rounded-lg px-2.5 py-1.5 mb-3">
                {tool.example}
              </p>
              <span className={`text-xs font-semibold ${tool.style.link} transition-colors`}>
                Use Calculator →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 5. Mid ad ────────────────────────────────────────────────────── */}
      <AdBanner slot="2222222222" className="mt-10" />

      {/* ── 6. Master guide ──────────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="guide-heading">
        <h2 id="guide-heading" className="text-2xl font-bold text-gray-900 mb-5">
          How to Calculate Percentages — Complete Guide
        </h2>

        <div className="space-y-10 text-gray-600 text-base leading-relaxed">

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">What Is a Percentage?</h3>
            <p>
              A percentage is a number expressed as a fraction of 100. The word comes
              from the Latin <em>per centum</em>, meaning &ldquo;out of a hundred.&rdquo;
              Writing 45% is exactly the same as writing 45/100 or 0.45 — three
              equivalent ways to say the same thing. Percentages are used universally
              because they provide a common scale for comparison: whether you&rsquo;re
              looking at exam scores, price discounts, tax rates, or profit margins,
              everything lands on the same 0–100 (or beyond) scale.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              1. Finding X% of Y
              <Link href="/tools/percentage-of" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <p className="mb-3">
              This is the most common percentage calculation — used for tips, tax,
              discounts, commissions, and more.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-indigo-700 mb-3">
              Result = (Percentage ÷ 100) × Number
            </div>
            <p>
              Example: 15% of 200. Divide 15 by 100 to get 0.15, then multiply by
              200: 0.15 × 200 = <strong>30</strong>. A quick mental shortcut: 10% is
              always the number with one decimal place removed (10% of 200 = 20), then
              adjust from there.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              2. X is What Percent of Y?
              <Link href="/tools/what-percent-of" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <p className="mb-3">
              Used for test scores, budget tracking, and sales attainment — any situation
              where you know the part and the whole and need the percentage.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-indigo-700 mb-3">
              Percentage = (Part ÷ Whole) × 100
            </div>
            <p>
              Example: you scored 78 out of 90. 78 ÷ 90 = 0.8667, then × 100 =
              <strong> 86.67%</strong>. The result can exceed 100% — scoring 95 out of
              90 on extra credit gives 105.6%, which is valid and simply means you
              exceeded the target.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              3. Percentage Change
              <Link href="/tools/percentage-change" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <p className="mb-3">
              Measures how much a value changed relative to its starting point. The sign
              tells you the direction: positive = increase, negative = decrease.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-indigo-700 mb-3">
              % Change = ((New − Old) ÷ |Old|) × 100
            </div>
            <p>
              Example: a stock price went from $50 to $75. Change = (75 − 50) ÷ 50 × 100
              = <strong>+50%</strong>. Note the denominator is the <em>absolute</em> original
              value — this handles cases where the original is negative (like a loss turning
              into a gain).
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              4. Percentage Increase and Decrease
              <Link href="/tools/percentage-increase" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <p className="mb-3">
              When you know the original value and want to apply a percentage to find
              the new value, the multiplier method is the cleanest approach.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-emerald-700">
                <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-1">Increase</p>
                New = Original × (1 + %÷100)
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-rose-700">
                <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-1">Decrease</p>
                New = Original × (1 − %÷100)
              </div>
            </div>
            <p>
              A 25% increase on 200: 200 × 1.25 = <strong>250</strong>. A 25% decrease
              on 200: 200 × 0.75 = <strong>150</strong>. Important: a 25% increase
              followed by a 25% decrease does <em>not</em> return to the original
              (200 → 250 → 187.5), because the decrease applies to the larger base.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              5. Discounts and Sale Prices
              <Link href="/tools/discount-calculator" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <p className="mb-3">A discount is just a percentage decrease applied to a price.</p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-indigo-700 mb-3">
              Sale Price = Original × (1 − Discount% ÷ 100)
            </div>
            <p>
              A £120 item at 25% off: £120 × 0.75 = <strong>£90</strong>. You save £30.
              Be careful with &ldquo;stacked&rdquo; discounts — two 20% discounts do not equal
              40% off. They equal 1 − (0.80 × 0.80) = 1 − 0.64 = <strong>36% off</strong>.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              6. Adding and Removing Tax
              <Link href="/tools/tax-calculator" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <p className="mb-3">
              Adding tax (VAT/GST) and removing it from a tax-inclusive price use
              different formulas — a common source of error.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-amber-700">
                <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-1">Add Tax</p>
                Total = Price × (1 + Rate÷100)
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-amber-700">
                <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-1">Remove Tax</p>
                Price = Total ÷ (1 + Rate÷100)
              </div>
            </div>
            <p>
              $100 + 20% VAT = $120. Removing 20% VAT from $120: $120 ÷ 1.20 = $100.
              Never subtract 20% directly from $120 — that would give $96, which is wrong.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              7. Profit Margin and Markup
              <Link href="/tools/margin-calculator" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <p className="mb-3">
              Margin and markup measure the same profit in dollars but express it
              relative to different bases — a critical distinction for pricing decisions.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-green-700">
                <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-1">Margin (÷ Revenue)</p>
                ((Rev − Cost) ÷ Rev) × 100
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-green-700">
                <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-1">Markup (÷ Cost)</p>
                ((Rev − Cost) ÷ Cost) × 100
              </div>
            </div>
            <p>
              Cost $80, sell $120: profit = $40. Margin = 40÷120 × 100 = <strong>33.3%</strong>.
              Markup = 40÷80 × 100 = <strong>50%</strong>. Margin is always lower than markup
              for any positive profit because revenue (the larger number) is the denominator.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              8. Tips and Bill Splitting
              <Link href="/tools/tip-calculator" className="ml-3 text-sm font-normal text-indigo-600 hover:text-indigo-800">Use calculator →</Link>
            </h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 font-mono text-sm text-indigo-700 mb-3">
              Tip = Bill × (Tip% ÷ 100) &nbsp;|&nbsp; Per person = (Bill + Tip) ÷ People
            </div>
            <p>
              A $85 bill with a 20% tip: tip = $85 × 0.20 = $17. Total = $102.
              Split 4 ways: $102 ÷ 4 = $25.50 per person. Standard tipping in the US is
              15–20% for sit-down restaurants; 10% is considered minimal for good service.
            </p>
          </div>

        </div>
      </section>

      {/* ── 7. Formula reference table ───────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="formulas-heading">
        <h2 id="formulas-heading" className="text-2xl font-bold text-gray-900 mb-2">
          Percentage Formula Reference
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          All formulas at a glance — bookmark this page as a reference.
        </p>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Calculation</th>
                <th className="text-left px-4 py-3 font-semibold text-indigo-700">Formula</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 hidden sm:table-cell">Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {FORMULAS.map(({ calc, formula, example }) => (
                <tr key={calc} className="hover:bg-gray-50">
                  <td className="px-4 py-2.5 font-medium text-gray-900 whitespace-nowrap">{calc}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-indigo-700">{formula}</td>
                  <td className="px-4 py-2.5 text-gray-500 hidden sm:table-cell text-xs">{example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 8. Use cases ─────────────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="usecases-heading">
        <h2 id="usecases-heading" className="text-2xl font-bold text-gray-900 mb-5">
          Who Uses These Calculators?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {USE_CASES.map(({ icon, title, items, links, style }) => (
            <div
              key={title}
              className={`rounded-2xl border p-6 ${style.card}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl" aria-hidden="true">{icon}</span>
                <h3 className={`text-lg font-bold ${style.title}`}>{title}</h3>
              </div>
              <ul className="space-y-1.5 mb-4">
                {items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                {links.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`text-xs font-semibold ${style.link} transition-colors`}
                  >
                    {label} →
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 9. FAQ ───────────────────────────────────────────────────────── */}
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

      {/* ── 10. Bottom ad ────────────────────────────────────────────────── */}
      <AdBanner slot="3333333333" className="mt-10 mb-6" />

      {/* ── JSON-LD schemas ───────────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'PercentCalc',
            url: 'https://percentcalc.com',
            description: 'Free percentage calculators for every use case.',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Percentage Calculators',
            numberOfItems: 12,
            itemListElement: TOOLS.map(({ href, name }, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `https://percentcalc.com${href}`,
              name,
            })),
          }),
        }}
      />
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
