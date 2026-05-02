import TaxCalculator from '@/components/TaxCalculator'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Tax Calculator - Add or Remove Tax from Price | Free',
  description:
    'Calculate price with or without tax. Add VAT, GST, or sales tax to any price, or find the pre-tax price from a tax-inclusive amount. Supports all major currencies.',
  keywords: [
    'tax calculator',
    'VAT calculator',
    'GST calculator',
    'sales tax calculator',
    'remove VAT from price',
    'price including tax',
    'price excluding tax',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/tax-calculator' },
  openGraph: {
    title: 'Tax Calculator — Add or Remove Tax from Price',
    description:
      'Add VAT, GST, or sales tax to a price — or reverse-calculate the pre-tax amount from a tax-inclusive total.',
    url: 'https://percentcalc.com/tools/tax-calculator',
  },
}

// ─── Tax rates by country ─────────────────────────────────────────────────────

const TAX_RATES = [
  { country: '🇦🇺 Australia',      name: 'GST',              rate: '10%',       notes: 'Goods and Services Tax; tax-inclusive pricing is standard in retail' },
  { country: '🇨🇦 Canada',         name: 'GST / HST',        rate: '5–15%',     notes: '5% federal GST; combined with provincial HST up to 15%' },
  { country: '🇨🇳 China',          name: 'VAT',              rate: '13%',       notes: 'Standard rate; 9% on agriculture & utilities, 6% on services' },
  { country: '🇫🇷 France',         name: 'TVA',              rate: '20%',       notes: 'Reduced rates: 10% on restaurants, 5.5% on food' },
  { country: '🇩🇪 Germany',        name: 'MwSt / USt',       rate: '19%',       notes: '7% reduced rate on food, books, and public transport' },
  { country: '🇬🇭 Ghana',          name: 'VAT',              rate: '15%',       notes: 'Standard rate; additional levies may apply to some transactions' },
  { country: '🇮🇳 India',          name: 'GST',              rate: '18%',       notes: 'Standard slab; also 5%, 12%, and 28% slabs depending on goods/services' },
  { country: '🇮🇹 Italy',          name: 'IVA',              rate: '22%',       notes: 'Reduced rates: 10% on food/hotels, 4% on essential foods' },
  { country: '🇯🇵 Japan',          name: 'Consumption Tax',  rate: '10%',       notes: '8% reduced rate for food and non-alcoholic drinks' },
  { country: '🇰🇪 Kenya',          name: 'VAT',              rate: '16%',       notes: 'Standard rate; zero-rated for exports and basic foods' },
  { country: '🇲🇽 Mexico',         name: 'IVA',              rate: '16%',       notes: '0% rate applies in northern border zones' },
  { country: '🇳🇿 New Zealand',    name: 'GST',              rate: '15%',       notes: 'Tax-inclusive pricing is the norm; no reduced rates' },
  { country: '🇳🇬 Nigeria',        name: 'VAT',              rate: '7.5%',      notes: 'Raised from 5% in 2020; food, medicine, and education are exempt' },
  { country: '🇸🇦 Saudi Arabia',   name: 'VAT',              rate: '15%',       notes: 'Raised from 5% to 15% in July 2020' },
  { country: '🇸🇬 Singapore',      name: 'GST',              rate: '9%',        notes: 'Raised to 9% in January 2024; financial services exempt' },
  { country: '🇿🇦 South Africa',   name: 'VAT',              rate: '15%',       notes: 'Zero-rated on basic foods (bread, milk, eggs) and farming inputs' },
  { country: '🇸🇪 Sweden',         name: 'Moms',             rate: '25%',       notes: 'One of the highest VAT rates globally; 12% on food, 6% on transport' },
  { country: '🇦🇪 UAE',            name: 'VAT',              rate: '5%',        notes: 'Introduced January 2018; healthcare and education are zero-rated' },
  { country: '🇬🇧 United Kingdom', name: 'VAT',              rate: '20%',       notes: '5% reduced rate for domestic energy; 0% on most food and children\'s clothing' },
  { country: '🇺🇸 USA',            name: 'Sales Tax',        rate: '0–12.5%',   notes: 'No federal rate; set by each state and locality. Oregon charges 0%, Tennessee up to 9.55% + local' },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'What is the difference between a tax-inclusive and tax-exclusive price?',
    a: 'A tax-exclusive price (also called pre-tax or ex-VAT) does not include tax — tax is added on top at checkout. A tax-inclusive price already contains the tax within the displayed amount. In the UK and Australia, prices are usually shown tax-inclusive. In the US, shelf prices are typically tax-exclusive.',
  },
  {
    q: 'How do I calculate the price with VAT?',
    a: 'Multiply the pre-tax price by (1 + VAT rate ÷ 100). For example, a £50 item at 20% VAT: £50 × 1.20 = £60 total. The tax amount alone is £50 × 0.20 = £10.',
  },
  {
    q: 'How do I remove VAT from a price?',
    a: 'Divide the VAT-inclusive price by (1 + VAT rate ÷ 100). For example, a £120 total at 20% VAT: £120 ÷ 1.20 = £100 pre-tax price. The VAT amount is £120 − £100 = £20. This is the "Remove Tax" mode in the calculator above.',
  },
  {
    q: 'What is the formula for reverse tax (removing tax)?',
    a: 'Pre-tax price = Tax-inclusive price ÷ (1 + Tax Rate ÷ 100). For a 15% tax on a $115 total: $115 ÷ 1.15 = $100 pre-tax. A common mistake is to simply multiply by (1 − rate), which gives the wrong answer.',
  },
  {
    q: 'What is the UK VAT rate?',
    a: 'The UK standard VAT rate is 20%. A reduced rate of 5% applies to domestic energy (electricity, gas) and children\'s car seats. Most food, children\'s clothing, books, and medicines are zero-rated (0% VAT).',
  },
  {
    q: 'What is the VAT rate in Nigeria?',
    a: 'Nigeria\'s VAT rate is 7.5%, raised from 5% in February 2020 under the Finance Act. Basic food, agricultural products, pharmaceutical products, and educational materials are exempt from VAT.',
  },
  {
    q: 'How does US sales tax work?',
    a: 'The United States has no federal sales tax. Each state sets its own rate, ranging from 0% in states like Oregon, Montana, and New Hampshire to around 9.55% in Tennessee. Counties and cities can add local taxes on top, making the effective rate as high as 12–13% in some areas.',
  },
  {
    q: 'What is the difference between VAT, GST, and sales tax?',
    a: 'VAT (Value-Added Tax) and GST (Goods and Services Tax) are collected at each stage of production and distribution; the end consumer bears the final cost. They are broadly equivalent — GST is the term used in Australia, Canada, India, and New Zealand. Sales tax (used in the USA) is collected only at the final point of sale and is not embedded in the production chain.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TaxCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Tax Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Add VAT, GST, or sales tax to a price — or reverse-calculate the
          pre-tax amount from a tax-inclusive total. Updates as you type.
        </p>
      </div>

      <AdBanner slot="9090909090" />

      {/* Calculator */}
      <div className="mt-6">
        <TaxCalculator />
      </div>

      <AdBanner slot="1011101110" className="mt-8" />

      {/* ── Tax rates by country ────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="rates-heading">
        <h2
          id="rates-heading"
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          VAT &amp; GST Rates by Country (2025)
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          Standard rates — reduced rates and exemptions vary. Always verify with
          official tax authorities before filing.
        </p>

        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Country</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Tax Type</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Standard Rate</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700 hidden lg:table-cell">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {TAX_RATES.map(({ country, name, rate, notes }) => (
                <tr key={country} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{country}</td>
                  <td className="px-4 py-3 text-gray-600">{name}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900">{rate}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-gray-400">
          Rates correct as of 2025. Reduced rates, zero-rated goods, and exemptions
          are not shown — consult a tax advisor for compliance.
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
