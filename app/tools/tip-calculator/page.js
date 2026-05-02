import TipCalculator from '@/components/TipCalculator'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Tip Calculator - Calculate Tip & Split Bill | Free',
  description:
    'Calculate tip amount and split the bill between any number of people. Set your tip percentage and see per-person totals instantly. Works in USD, EUR, GBP, NGN, KES, GHS, ZAR.',
  keywords: [
    'tip calculator',
    'bill splitter',
    'gratuity calculator',
    'split the bill',
    'how much to tip',
    'restaurant tip calculator',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/tip-calculator' },
  openGraph: {
    title: 'Tip Calculator — Calculate Tip & Split Bill',
    description:
      'Enter your bill amount and tip percentage to see the tip, total, and per-person share instantly.',
    url: 'https://percentcalc.com/tools/tip-calculator',
  },
}

// ─── Tipping customs data ─────────────────────────────────────────────────────

const BY_SERVICE = [
  { service: 'Full-service restaurant', typical: '15–20%',     note: 'Based on pre-tax total'            },
  { service: 'Bar / pub',               typical: '15–20%',     note: 'Or $1–2 per drink'                 },
  { service: 'Coffee shop / café',      typical: '10–15%',     note: 'Optional; appreciated'             },
  { service: 'Fast food / counter',     typical: 'Not expected', note: 'Tip jars are optional'           },
  { service: 'Food delivery',           typical: '10–20%',     note: 'Higher for large/complex orders'   },
  { service: 'Taxi / rideshare',        typical: '10–15%',     note: 'Round up for short trips'          },
  { service: 'Hair salon / barber',     typical: '15–20%',     note: 'On the service total'              },
  { service: 'Hotel bellhop',           typical: '$1–2/bag',   note: 'Per bag carried'                   },
  { service: 'Hotel housekeeping',      typical: '$2–5/night', note: 'Left daily, not at checkout'       },
  { service: 'Hotel valet',             typical: '$2–5',       note: 'When car is returned'              },
]

const BY_REGION = [
  {
    region: '🇺🇸 USA & Canada',
    restaurant: '15–20%',
    bar: '15–20%',
    taxi: '10–15%',
    delivery: '10–20%',
    note: 'Tipping is expected; below 15% signals dissatisfaction.',
  },
  {
    region: '🇬🇧 United Kingdom',
    restaurant: '10–15%',
    bar: 'Optional',
    taxi: 'Round up',
    delivery: '10–15%',
    note: 'Check the bill — a service charge may already be included.',
  },
  {
    region: '🇦🇺 Australia',
    restaurant: '10% (optional)',
    bar: 'Not expected',
    taxi: 'Not expected',
    delivery: '$2–5',
    note: 'Minimum wage is high; tipping is a gesture, not an obligation.',
  },
  {
    region: '🇩🇪 Germany',
    restaurant: 'Round up or 5–10%',
    bar: 'Round up',
    taxi: 'Round up',
    delivery: 'Not expected',
    note: 'Tell the server the total you want to pay rather than leaving cash.',
  },
  {
    region: '🇫🇷 France',
    restaurant: 'Service compris',
    bar: 'Optional',
    taxi: 'Round up',
    delivery: 'Not expected',
    note: '"Service compris" on the menu means a service charge is already included.',
  },
  {
    region: '🌍 Nigeria / Kenya / Ghana / S. Africa',
    restaurant: '10%',
    bar: '10%',
    taxi: 'Not expected',
    delivery: '10%',
    note: 'Tipping is appreciated and growing in urban restaurants and delivery.',
  },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'How much should I tip at a restaurant?',
    a: 'In the US and Canada, 15–20% is standard for a full-service restaurant. 15% signals satisfactory service, 18–20% is good to great, and 25%+ is exceptional. In the UK and Australia, 10–15% is common, though tipping is more optional.',
  },
  {
    q: 'How do I calculate a 20% tip quickly?',
    a: 'Find 10% of the bill (move the decimal one place left), then double it. For a $65 bill: 10% = $6.50, doubled = $13.00. That\'s your 20% tip, for a total of $78.00.',
  },
  {
    q: 'Should I tip on the pre-tax or post-tax total?',
    a: 'Either is acceptable. Tipping on the pre-tax amount is technically more accurate — you\'re rewarding service, not the government\'s tax. However, most people tip on the post-tax total shown on the bill for simplicity. The difference is usually under $1.',
  },
  {
    q: 'How do I split a restaurant bill equally?',
    a: 'Use the split counter in the calculator above. Enter the bill amount and tip percentage, then increase the split count to the number of diners. The calculator shows exactly what each person owes, including their share of the tip.',
  },
  {
    q: 'Is tipping mandatory?',
    a: 'In most countries, tipping is voluntary. In the US and Canada, however, not tipping at a full-service restaurant is considered rude — servers rely on tips as a significant part of their income. Always check your bill first, as some restaurants automatically add a service charge for large parties.',
  },
  {
    q: 'What is a good tip for food delivery?',
    a: '10–20% is standard for food delivery, with a minimum of $3–5 for small orders. Tip on the higher end for long-distance deliveries, bad weather, large or complex orders, and great service. Delivery drivers often earn below minimum wage before tips.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TipCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Tip Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Enter your bill and tip percentage to see the tip amount, total, and
          per-person share — updates instantly as you type.
        </p>
      </div>

      <AdBanner slot="7070707070" />

      {/* Calculator */}
      <div className="mt-6">
        <TipCalculator />
      </div>

      <AdBanner slot="8080808080" className="mt-8" />

      {/* ── Tipping customs by service type ────────────────────────────── */}
      <section className="mt-14" aria-labelledby="by-service-heading">
        <h2
          id="by-service-heading"
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          Standard Tip Percentages by Service Type
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          US and Canada norms unless otherwise noted.
        </p>

        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Service</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Typical Tip</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700 hidden sm:table-cell">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {BY_SERVICE.map(({ service, typical, note }) => (
                <tr key={service} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{service}</td>
                  <td className="px-4 py-3 text-gray-700">{typical}</td>
                  <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Tipping customs by region ───────────────────────────────────── */}
      <section className="mt-10" aria-labelledby="by-region-heading">
        <h2
          id="by-region-heading"
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          Tipping Norms by Country
        </h2>
        <p className="text-gray-500 text-sm mb-5">
          What&apos;s expected varies significantly — check before you travel.
        </p>

        <div className="space-y-3">
          {BY_REGION.map(({ region, restaurant, bar, taxi, delivery, note }) => (
            <div key={region} className="border border-gray-200 rounded-xl overflow-hidden">
              <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                <p className="font-semibold text-gray-900 text-sm">{region}</p>
              </div>
              <div className="px-4 py-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm mb-2.5">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Restaurant</p>
                    <p className="font-medium text-gray-800">{restaurant}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Bar</p>
                    <p className="font-medium text-gray-800">{bar}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Taxi</p>
                    <p className="font-medium text-gray-800">{taxi}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Delivery</p>
                    <p className="font-medium text-gray-800">{delivery}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 italic">{note}</p>
              </div>
            </div>
          ))}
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
