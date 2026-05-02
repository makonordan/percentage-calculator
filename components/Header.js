'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

const PRIMARY_NAV = [
  { href: '/',                          label: 'Home'     },
  { href: '/tools/discount-calculator', label: 'Discount' },
  { href: '/tools/tip-calculator',      label: 'Tip'      },
  { href: '/tools/margin-calculator',   label: 'Margin'   },
]

const MORE_TOOLS = [
  { href: '/tools/percentage-of',         label: 'What is X% of Y?'       },
  { href: '/tools/what-percent-of',       label: 'X is What % of Y?'      },
  { href: '/tools/percentage-change',     label: 'Percentage Change'       },
  { href: '/tools/percentage-difference', label: 'Percentage Difference'   },
  { href: '/tools/tax-calculator',        label: 'Tax Calculator'          },
  { href: '/tools/grade-calculator',      label: 'Grade Calculator'        },
  { href: '/tools/ratio-calculator',      label: 'Ratio Calculator'        },
  { href: '/tools/percentage-increase',   label: 'Percentage Increase / Decrease' },
]

export default function Header() {
  const [menuOpen, setMenuOpen]       = useState(false)
  const [dropdownOpen, setDropdown]   = useState(false)
  const dropdownRef                   = useRef(null)

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return
    function handler(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdown(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [dropdownOpen])

  // Close mobile menu on route change (simple version)
  function closeAll() {
    setMenuOpen(false)
    setDropdown(false)
  }

  return (
    <header className="sticky top-0 z-50 shadow-sm">

      {/* ── Top announcement bar ─────────────────────────────────────────── */}
      <div className="bg-indigo-600 text-white text-xs text-center py-1.5 px-4 font-medium">
        📐 Step-by-step formulas shown for every calculation
      </div>

      {/* ── Main header bar ──────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center h-14 gap-6">

            {/* ── Logo ─────────────────────────────────────────────────── */}
            <Link href="/" onClick={closeAll} className="flex items-center gap-2.5 shrink-0">
              <span
                className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-base leading-none select-none"
                aria-hidden="true"
              >
                %
              </span>
              <div className="leading-tight">
                <span className="block font-extrabold text-gray-900 text-base">PercentCalc</span>
                <span className="block text-[10px] text-gray-400 font-normal">12 Free Calculators</span>
              </div>
            </Link>

            {/* ── Desktop nav ──────────────────────────────────────────── */}
            <nav className="hidden md:flex items-center gap-0.5 ml-auto" aria-label="Main navigation">
              {PRIMARY_NAV.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
                >
                  {label}
                </Link>
              ))}

              {/* ── More dropdown ──────────────────────────────────────── */}
              <div ref={dropdownRef} className="relative ml-0.5">
                <button
                  type="button"
                  onClick={() => setDropdown(o => !o)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    dropdownOpen
                      ? 'text-indigo-700 bg-indigo-50'
                      : 'text-gray-600 hover:text-indigo-700 hover:bg-indigo-50'
                  }`}
                >
                  More
                  <span
                    aria-hidden="true"
                    className={`text-[9px] transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
                  >
                    ▾
                  </span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-56 bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden z-50">
                    <div className="py-1">
                      {MORE_TOOLS.map(({ href, label }) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={closeAll}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* ── Mobile hamburger ─────────────────────────────────────── */}
            <button
              type="button"
              onClick={() => setMenuOpen(o => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden ml-auto flex flex-col justify-center gap-1.5 w-8 h-8 p-1 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <span
                className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </button>

          </div>

          {/* ── Mobile menu ──────────────────────────────────────────────── */}
          {menuOpen && (
            <nav
              className="md:hidden border-t border-gray-100 py-3"
              aria-label="Mobile navigation"
            >
              <div className="pb-2 mb-2 border-b border-gray-100">
                {PRIMARY_NAV.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeAll}
                    className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>
              <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                All Calculators
              </p>
              {MORE_TOOLS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeAll}
                  className="block px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
