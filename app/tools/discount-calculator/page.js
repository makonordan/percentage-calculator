import DiscountCalculator from '@/components/DiscountCalculator'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Discount Calculator - Calculate Sale Price & Savings | Free',
  description:
    'Find the final price after discount instantly. Enter original price and discount percentage to see your savings. Supports USD, EUR, GBP, NGN, GHS, KES, ZAR and more.',
  keywords: [
    'discount calculator',
    'sale price calculator',
    'percent off calculator',
    'savings calculator',
    'how to calculate discount',
    'discount formula',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/discount-calculator' },
  openGraph: {
    title: 'Discount Calculator — Sale Price & Savings',
    description:
      'Enter any original price and discount percentage to see your final price and exact savings instantly.',
    url: 'https://percentcalc.com/tools/discount-calculator',
  },
}

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'How do I calculate a discount?',
    a: 'Multiply the original price by the discount percentage divided by 100 to get the savings amount, then subtract from the original price. Formula: Final Price = Original Price × (1 − Discount% ÷ 100). For example, 25% off $80: $80 × 0.75 = $60.',
  },
  {
    q: 'What is 20% off $50?',
    a: '20% off $50 is $40. Savings = $50 × 0.20 = $10. Final price = $50 − $10 = $40. You can also multiply directly: $50 × 0.80 = $40.',
  },
  {
    q: 'What is 30% off $100?',
    a: '30% off $100 is $70. Savings = $100 × 0.30 = $30. Final price = $100 − $30 = $70. Quick check: 30% of 100 is always 30, regardless of currency.',
  },
  {
    q: 'What is the formula for calculating a sale price?',
    a: 'Sale Price = Original Price × (1 − Discount ÷ 100). The expression (1 − Discount ÷ 100) is called the multiplier. For a 25% discount the multiplier is 0.75, meaning you pay 75% of the original price.',
  },
  {
    q: 'What is 15% off $80?',
    a: '$80 with 15% off costs $68. Savings = $80 × 0.15 = $12. Final price = $80 − $12 = $68. Alternatively: $80 × 0.85 = $68.',
  },
  {
    q: 'How do stacked or double discounts work?',
    a: 'Stacked discounts are applied sequentially, not added together. A 20% discount followed by a further 10% off is NOT 30% off. It is: apply 20% first ($100 → $80), then 10% of that ($80 × 0.90 = $72). The combined effect is 28% off, not 30%.',
  },
  {
    q: 'Can this calculator handle any currency?',
    a: 'Yes — the calculator supports USD, EUR, GBP, NGN (Nigerian Naira), GHS (Ghanaian Cedi), KES (Kenyan Shilling), and ZAR (South African Rand). The currency selector changes the symbol; the underlying calculation is the same for all currencies.',
  },
  {
    q: 'What is 50% off — is it the same as half price?',
    a: 'Yes. 50% off means you pay exactly half the original price. 50% off $120 = $60. This is the easiest discount to calculate mentally: simply divide the original price by 2.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DiscountCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Discount Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Enter any price and discount percentage to see your final price and
          exact savings — with the formula and step-by-step working shown.
        </p>
      </div>

      <AdBanner slot="5050505050" />

      {/* Calculator */}
      <div className="mt-6">
        <DiscountCalculator />
      </div>

      <AdBanner slot="6060606060" className="mt-8" />

      {/* ── Seasonal callout ────────────────────────────────────────────── */}
      <section className="mt-10" aria-label="Sale season tip">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex gap-4">
          <span className="text-2xl shrink-0" aria-hidden="true">🛍️</span>
          <div>
            <h2 className="text-base font-bold text-amber-900 mb-1">
              Big Sale Season? Know Your Real Savings.
            </h2>
            <p className="text-sm text-amber-800 leading-relaxed">
              Black Friday, end of year sales, clearance pricing — retailers
              stack discounts and use psychological pricing to make deals look
              bigger than they are. Enter the original price and discount
              before you buy so you always know exactly what you&apos;re paying
              and saving.
            </p>
          </div>
        </div>
      </section>

      {/* ── Educational content ─────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="how-to-heading">
        <h2
          id="how-to-heading"
          className="text-2xl font-bold text-gray-900 mb-5"
        >
          How to Calculate a Discount
        </h2>

        <div className="prose prose-gray max-w-none text-gray-600 space-y-4 text-base leading-relaxed">
          <p>
            Whether you&apos;re at a checkout, comparing deals online, or working
            out how much you&apos;ll save in a sale, discount calculations follow
            one straightforward formula. Understanding it lets you verify any
            advertised price in seconds.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            The Formula
          </h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 font-mono text-sm text-green-700 space-y-1">
            <p>Savings = Original Price × (Discount% ÷ 100)</p>
            <p>Final Price = Original Price − Savings</p>
            <p className="text-gray-400 text-xs mt-2">— or combined —</p>
            <p>Final Price = Original Price × (1 − Discount% ÷ 100)</p>
          </div>
          <p>
            The expression <strong>(1 − Discount ÷ 100)</strong> is called the
            price multiplier. For a 25% discount the multiplier is 0.75,
            meaning you pay 75¢ for every dollar of the original price.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Step-by-Step Example: 30% off $120
          </h3>
          <ol className="list-decimal list-inside space-y-2 pl-1">
            <li>Convert 30% to a decimal: 30 ÷ 100 = <strong>0.30</strong></li>
            <li>Calculate savings: $120 × 0.30 = <strong>$36</strong></li>
            <li>Subtract from original: $120 − $36 = <strong>$84</strong></li>
            <li>Answer: final price is <strong>$84</strong>, you save <strong>$36</strong></li>
          </ol>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Mental Math Shortcuts for Common Discounts
          </h3>
          <ul className="list-disc list-inside space-y-2 pl-1">
            <li><strong>10% off</strong> — move the decimal one place left, then subtract (10% of $85 = $8.50, final = $76.50)</li>
            <li><strong>20% off</strong> — find 10%, double it, subtract (10% of $60 = $6 → savings $12 → final $48)</li>
            <li><strong>25% off</strong> — divide by 4 to get savings ($100 ÷ 4 = $25 off → final $75)</li>
            <li><strong>50% off</strong> — divide by 2 (final price is exactly half)</li>
            <li><strong>15% off</strong> — find 10% and 5% (half of 10%), add them ($80: 10% = $8, 5% = $4, total $12 off → $68)</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Stacked Discounts — A Common Trap
          </h3>
          <p>
            When two discounts are applied in sequence, the second discount
            applies to the already-reduced price, not the original. A 20% off
            coupon on top of a 10% sale is <strong>not</strong> 30% off.
          </p>
          <ul className="list-disc list-inside space-y-2 pl-1">
            <li>Original price: $100</li>
            <li>After 10% sale: $100 × 0.90 = $90</li>
            <li>After 20% coupon: $90 × 0.80 = $72</li>
            <li>Combined effect: 28% off — not 30%</li>
          </ul>
          <p>
            To find the combined multiplier for any stack of discounts, multiply
            the individual multipliers together:
            0.90 × 0.80 = 0.72, meaning you pay 72% of the original.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Working Backwards: Find the Original Price
          </h3>
          <p>
            If you know the sale price and the discount but want the original
            price, divide the sale price by (1 − Discount ÷ 100).
            For example, a $75 item after 25% off: $75 ÷ 0.75 = $100 original.
            This is useful when a tag shows only the final price.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Why the Calculator Shows Nearby Discounts
          </h3>
          <p>
            The comparison table below your result shows what the same item
            would cost at slightly higher and lower discount levels. This helps
            you decide whether a slightly better deal is worth waiting for, or
            see at a glance how much a retailer&apos;s stated discount compares
            to a competitor&apos;s offer.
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
