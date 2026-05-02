import Link from 'next/link'

const ALL_TOOLS = [
  { href: '/tools/percentage-of',         label: 'What is X% of Y?'         },
  { href: '/tools/what-percent-of',        label: 'X is What % of Y?'         },
  { href: '/tools/percentage-change',      label: 'Percentage Change'          },
  { href: '/tools/percentage-increase',    label: 'Percentage Increase'        },
  { href: '/tools/percentage-difference',  label: 'Percentage Difference'      },
  { href: '/tools/discount-calculator',    label: 'Discount Calculator'        },
  { href: '/tools/tip-calculator',         label: 'Tip Calculator'             },
  { href: '/tools/tax-calculator',         label: 'Tax Calculator'             },
  { href: '/tools/margin-calculator',      label: 'Margin Calculator'          },
  { href: '/tools/grade-calculator',       label: 'Grade Calculator'           },
  { href: '/tools/ratio-calculator',       label: 'Ratio Calculator'           },
  { href: '/tools/percentage-increase',    label: 'Percentage Decrease'        },
]

const RESOURCES = [
  { href: '/about',   label: 'About'          },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/blog',    label: 'Blog'           },
  { href: '/contact', label: 'Contact'        },
]

export default function Footer() {
  const half = Math.ceil(ALL_TOOLS.length / 2)
  const col1 = ALL_TOOLS.slice(0, half)
  const col2 = ALL_TOOLS.slice(half)

  return (
    <footer style={{ backgroundColor: '#0f172a' }} className="text-gray-400 mt-16">
      <div className="max-w-5xl mx-auto px-4 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">

          {/* ── About column ─────────────────────────────────────────────── */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <span
                className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-base leading-none select-none"
                aria-hidden="true"
              >
                %
              </span>
              <span className="font-extrabold text-white text-base">PercentCalc</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Free, fast, and accurate percentage calculators for everyday
              math — no sign-up, no ads popups, no clutter.
            </p>
            <p className="text-xs text-gray-500 mt-4">
              12 free calculators covering discounts, tips, taxes, grades,
              margins, ratios, and more.
            </p>
          </div>

          {/* ── Calculators column (2 sub-columns) ───────────────────────── */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">
              Calculators
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <ul className="space-y-2">
                {col1.map(({ href, label }) => (
                  <li key={href + label}>
                    <Link href={href} className="hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {col2.map(({ href, label }) => (
                  <li key={href + label}>
                    <Link href={href} className="hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Resources column ─────────────────────────────────────────── */}
          <div>
            <p className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">
              Resources
            </p>
            <ul className="space-y-2 text-sm">
              {RESOURCES.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ── Bottom bar ─────────────────────────────────────────────────── */}
        <div className="border-t border-white/10 pt-6 text-xs text-center text-gray-500">
          © 2026 PercentCalc · Free percentage calculators for everyone
        </div>

      </div>
    </footer>
  )
}
