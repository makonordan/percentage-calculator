import Link from 'next/link'

export const metadata = {
  title: 'About PercentCalc - Free Percentage Calculators',
  description:
    'PercentCalc offers 12 free percentage calculators for students, shoppers, and businesses. Every result includes the full formula and step-by-step working.',
  alternates: { canonical: 'https://percentcalc.com/about' },
}

const CATEGORIES = [
  {
    heading: 'Core Percentage Calculators',
    colorBar: 'bg-indigo-500',
    accent: 'text-indigo-700',
    tools: [
      { href: '/tools/percentage-of',        label: 'What is X% of Y?',      desc: 'Find any percentage of any number — the most common calculation on the site.'         },
      { href: '/tools/what-percent-of',       label: 'X is What % of Y?',     desc: 'Given a part and a total, work backwards to find the percentage.'                     },
      { href: '/tools/percentage-change',     label: 'Percentage Change',     desc: 'Measure how much something has grown or shrunk between two values.'                   },
      { href: '/tools/percentage-increase',   label: 'Increase / Decrease',   desc: 'Apply a percentage to find the new value after an increase or decrease.'              },
      { href: '/tools/percentage-difference', label: 'Percentage Difference', desc: 'Find the symmetric gap between two values — neither is treated as the "original".'   },
    ],
  },
  {
    heading: 'Finance & Shopping',
    colorBar: 'bg-emerald-500',
    accent: 'text-emerald-700',
    tools: [
      { href: '/tools/discount-calculator', label: 'Discount Calculator', desc: 'See the sale price and total saving for any discount percentage.'            },
      { href: '/tools/tip-calculator',      label: 'Tip Calculator',      desc: 'Calculate tips and split a bill across any number of diners.'               },
      { href: '/tools/tax-calculator',      label: 'Tax Calculator',      desc: 'Add tax to a pre-tax price, or strip tax from a tax-inclusive total.'       },
      { href: '/tools/margin-calculator',   label: 'Margin Calculator',   desc: 'Calculate profit margin, markup percentage, and revenue for any product.'  },
    ],
  },
  {
    heading: 'Education & Ratios',
    colorBar: 'bg-amber-500',
    accent: 'text-amber-700',
    tools: [
      { href: '/tools/grade-calculator', label: 'Grade Calculator', desc: 'Convert scores to letter grades across US, UK, Canadian, and WAEC scales.'  },
      { href: '/tools/ratio-calculator', label: 'Ratio Calculator', desc: 'Convert a part:total ratio to a percentage, or any percentage to a simplified ratio.' },
    ],
  },
]

const WHO = [
  {
    icon: '🎓',
    group: 'Students',
    text: 'Check test scores, convert ratios, understand grade scales, and see the full formula behind every answer — so you learn the method, not just copy the number.',
  },
  {
    icon: '🛍️',
    group: 'Shoppers',
    text: 'Instantly find the real price after a discount, split a restaurant bill fairly, or work out exactly how much tax is included in a price.',
  },
  {
    icon: '💼',
    group: 'Businesses',
    text: 'Calculate profit margins and markups, track percentage changes in revenue or KPIs, and verify tax-inclusive pricing in seconds.',
  },
  {
    icon: '🧮',
    group: 'Anyone doing everyday math',
    text: 'Percentages appear in salary increases, investment returns, nutrition labels, and survey results. PercentCalc covers all of them.',
  },
]

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-3">
          About PercentCalc
        </h1>
        <p className="text-gray-600 text-base leading-relaxed">
          PercentCalc is a collection of 12 free percentage calculators built for
          speed and clarity. Every calculation shows the formula and step-by-step
          working — so you understand the answer, not just see it.
        </p>
      </div>

      {/* ── What we offer ────────────────────────────────────────────────── */}
      <section className="mb-12" aria-labelledby="what-heading">
        <h2 id="what-heading" className="text-xl font-bold text-gray-900 mb-4">
          What PercentCalc Offers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-2xl mb-2" aria-hidden="true">🧮</p>
            <p className="font-semibold text-gray-900 text-sm mb-1">12 Free Calculators</p>
            <p className="text-sm text-gray-500 leading-relaxed">Covering core percentages, finance, shopping, education, and ratios — all in one place.</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-2xl mb-2" aria-hidden="true">📐</p>
            <p className="font-semibold text-gray-900 text-sm mb-1">Formulas Always Shown</p>
            <p className="text-sm text-gray-500 leading-relaxed">Every result displays the full formula and step-by-step working so you can verify and learn the math.</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-2xl mb-2" aria-hidden="true">♾️</p>
            <p className="font-semibold text-gray-900 text-sm mb-1">Free Forever</p>
            <p className="text-sm text-gray-500 leading-relaxed">No accounts, no sign-up, no paywalls. PercentCalc is and will always be free to use.</p>
          </div>
        </div>
      </section>

      {/* ── Who it's for ─────────────────────────────────────────────────── */}
      <section className="mb-12" aria-labelledby="who-heading">
        <h2 id="who-heading" className="text-xl font-bold text-gray-900 mb-4">
          Who It&apos;s For
        </h2>
        <div className="space-y-3">
          {WHO.map(({ icon, group, text }) => (
            <div key={group} className="flex gap-4 bg-white border border-gray-200 rounded-xl p-5">
              <span className="text-2xl shrink-0" aria-hidden="true">{icon}</span>
              <div>
                <p className="font-semibold text-gray-900 text-sm mb-0.5">{group}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Calculator categories ─────────────────────────────────────────── */}
      <section className="mb-12" aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="text-xl font-bold text-gray-900 mb-5">
          The 12 Calculators
        </h2>
        <div className="space-y-5">
          {CATEGORIES.map(({ heading, colorBar, accent, tools }) => (
            <div key={heading} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className={`h-1 ${colorBar}`} />
              <p className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                {heading}
              </p>
              <div className="divide-y divide-gray-100">
                {tools.map(({ href, label, desc }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors group"
                  >
                    <div className="min-w-0 flex-1">
                      <span className={`text-sm font-semibold group-hover:underline ${accent}`}>{label}</span>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                    <span className="shrink-0 text-gray-300 group-hover:text-gray-500 text-sm" aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Free forever commitment ───────────────────────────────────────── */}
      <section className="mb-12 bg-indigo-50 border border-indigo-100 rounded-2xl px-6 py-7" aria-labelledby="commitment-heading">
        <h2 id="commitment-heading" className="text-lg font-bold text-gray-900 mb-2">
          Our Commitment: Free Forever
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          PercentCalc is supported by non-intrusive display advertising, not
          subscriptions or paywalls. Every calculator on this site will remain free
          and accessible to anyone with an internet connection. We will never require
          an account, lock features behind a paywall, or sell your data. See our{' '}
          <Link href="/privacy" className="text-indigo-700 hover:underline font-medium">
            Privacy Policy
          </Link>{' '}
          for full details on what information we do and don&apos;t collect.
        </p>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────────── */}
      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="text-xl font-bold text-gray-900 mb-3">
          Contact
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          Found a bug, have a suggestion, or want to request a new calculator? We&apos;d love
          to hear from you. Reach out at{' '}
          <a
            href="mailto:hello@percentcalc.com"
            className="text-indigo-700 hover:underline font-medium"
          >
            hello@percentcalc.com
          </a>{' '}
          and we&apos;ll aim to reply within a couple of days.
        </p>
        <p className="text-sm text-gray-500">
          For general percentage questions, the{' '}
          <Link href="/blog" className="text-indigo-700 hover:underline font-medium">
            blog
          </Link>{' '}
          covers common how-to guides and formula explanations.
        </p>
      </section>

    </div>
  )
}
