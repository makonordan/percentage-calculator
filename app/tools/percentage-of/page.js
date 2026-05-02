import PercentageOf from '@/components/PercentageOf'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Percentage Calculator — What is X% of Y? | Free & Instant',
  description:
    'Calculate what percentage of a number is instantly. What is 15% of 200? Find any percentage of any number with step-by-step working shown.',
  keywords: [
    'percentage calculator',
    'what is x percent of y',
    'percent of a number',
    'percentage of number calculator',
    'how to calculate percentage',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/percentage-of' },
  openGraph: {
    title: 'What is X% of Y? — Percentage Calculator',
    description:
      'Enter any percentage and any number to get the answer instantly, with the formula and step-by-step working.',
    url: 'https://percentcalc.com/tools/percentage-of',
  },
}

// ─── FAQ data ────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'What is X% of Y, and how do I calculate it?',
    a: 'To find X% of Y, convert the percentage to a decimal by dividing by 100, then multiply by Y. For example, 15% of 200 = (15 ÷ 100) × 200 = 0.15 × 200 = 30.',
  },
  {
    q: 'What is the formula for finding a percentage of a number?',
    a: 'Result = (Percentage ÷ 100) × Number. This works for any percentage and any number. Enter your values above for an instant answer.',
  },
  {
    q: 'What is 15% of 200?',
    a: '15% of 200 is 30. To check: 15 ÷ 100 = 0.15, then 0.15 × 200 = 30.',
  },
  {
    q: 'What is 10% of a number?',
    a: 'To find 10% of any number, simply move the decimal point one place to the left. For example, 10% of 350 = 35, and 10% of 1,250 = 125.',
  },
  {
    q: 'What is 25% of 400?',
    a: '25% of 400 is 100. Because 25% = ¼, you can also find this by dividing 400 by 4. Dividing by 4 is the quickest mental-math shortcut for 25%.',
  },
  {
    q: 'How do I calculate 20% of a number quickly?',
    a: 'Find 10% first (move the decimal point one place left), then double it. For example, 20% of 85: 10% = 8.5, doubled = 17. So 20% of 85 = 17.',
  },
  {
    q: 'What is 30% of 90?',
    a: '30% of 90 is 27. Using the formula: (30 ÷ 100) × 90 = 0.30 × 90 = 27. Alternatively, find 10% (= 9) and multiply by 3.',
  },
  {
    q: 'Can I use this calculator for any percentage or number?',
    a: 'Yes — this calculator works for any non-negative percentage and any number, including decimals and large values. Enter your values and press Calculate for an instant result with working shown.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PercentageOfPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Percentage of a Number Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Type any percentage and any number. Get the answer instantly with the
          formula and full step-by-step working shown below.
        </p>
      </div>

      <AdBanner slot="1010101010" />

      {/* Calculator */}
      <div className="mt-6">
        <PercentageOf />
      </div>

      <AdBanner slot="2020202020" className="mt-8" />

      {/* ── Educational content ─────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="how-to-heading">
        <h2
          id="how-to-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          How to Calculate a Percentage of a Number
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            Finding a percentage of a number is one of the most common calculations in
            everyday life — from working out a restaurant tip to understanding a sale
            discount. The good news: it always follows the same simple formula.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            The Formula
          </h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-indigo-700">
            Result = (Percentage ÷ 100) × Number
          </div>
          <p>
            Dividing by 100 converts the percentage into a decimal (its true
            mathematical form), and multiplying by the number gives you the portion
            represented by that percentage.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Step-by-Step Example: What is 15% of 200?
          </h3>
          <ol className="list-decimal list-inside space-y-2 pl-1">
            <li>Convert 15% to a decimal: 15 ÷ 100 = <strong>0.15</strong></li>
            <li>Multiply by 200: 0.15 × 200 = <strong>30</strong></li>
            <li>Answer: 15% of 200 = <strong>30</strong></li>
          </ol>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Mental Math Shortcuts for Common Percentages
          </h3>
          <p>
            For quick estimates without a calculator, these shortcuts are invaluable:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-1">
            <li><strong>1%</strong> — move the decimal two places left (1% of 350 = 3.5)</li>
            <li><strong>10%</strong> — move the decimal one place left (10% of 250 = 25)</li>
            <li><strong>5%</strong> — find 10%, then halve it (5% of 250 = 12.5)</li>
            <li><strong>20%</strong> — find 10%, then double it (20% of 250 = 50)</li>
            <li><strong>25%</strong> — divide by 4 (25% of 200 = 50)</li>
            <li><strong>50%</strong> — divide by 2 (50% of 200 = 100)</li>
            <li><strong>75%</strong> — find 50% + 25% (75% of 200 = 100 + 50 = 150)</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Real-World Uses
          </h3>
          <ul className="list-disc list-inside space-y-2 pl-1">
            <li>
              <strong>Shopping discounts</strong> — &ldquo;25% off a $120 jacket&rdquo;
              means you save 0.25 × 120 = $30, paying only $90.
            </li>
            <li>
              <strong>Restaurant tips</strong> — an 18% tip on a $65 bill is
              0.18 × 65 = $11.70.
            </li>
            <li>
              <strong>Sales tax</strong> — 8.5% tax on a $200 purchase adds
              0.085 × 200 = $17 to your total.
            </li>
            <li>
              <strong>Exam scores</strong> — scoring 87% on a 120-point exam means
              0.87 × 120 = 104.4 points needed to achieve that grade.
            </li>
            <li>
              <strong>Investment returns</strong> — a 7% annual return on $10,000
              earns 0.07 × 10,000 = $700 in the first year.
            </li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Why the Calculator Shows Its Working
          </h3>
          <p>
            Every result on this site includes the formula and numbered steps so you
            can verify the answer yourself and understand the underlying math. This
            matters especially when explaining a calculation to someone else —
            whether it&apos;s a student, a colleague, or a customer.
          </p>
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
                {/* Chevron rotates when open via group-open */}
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
