'use client'

import { useState, useId } from 'react'
import Link from 'next/link'

/**
 * Collapsible formula + step-by-step working panel.
 *
 * Props
 * ─────
 * formula       string      The mathematical formula (e.g. "(Part ÷ Whole) × 100")
 * steps         string[]    Each line of working; the final entry is styled as the answer
 * isOpen        boolean     Initial open/closed state (default: true)
 * explanation   string?     Optional prose note shown below the formula box
 * relatedTool   object?     Cross-link shown at the bottom
 *               { text: string, href: string }
 *               e.g. { text: 'Calculate the sale price after a discount', href: '/tools/discount-calculator' }
 */
export default function FormulaExplainer({
  formula,
  steps = [],
  isOpen: defaultOpen = true,
  explanation,
  relatedTool,
}) {
  const [open, setOpen] = useState(defaultOpen)
  const [copied, setCopied] = useState(false)
  const contentId = useId()

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formula)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable (non-HTTPS, permissions denied)
    }
  }

  return (
    <div className="mt-6 border border-gray-200 rounded-xl overflow-hidden">

      {/* ── Toggle header ───────────────────────────────────────────────── */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={contentId}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-gray-50 hover:bg-gray-100 active:bg-gray-200 transition-colors text-left select-none"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          <span aria-hidden="true">📐</span>
          How this is calculated
        </span>

        {/* ▶ rotates 90° to point down when open */}
        <span
          aria-hidden="true"
          className={`text-[10px] text-gray-400 transition-transform duration-300 inline-block ${
            open ? 'rotate-90' : ''
          }`}
        >
          ▶
        </span>
      </button>

      {/* ── Collapsible body (CSS Grid height trick) ─────────────────────
          Outer div: grid with grid-template-rows transitioning 0fr ↔ 1fr.
          Inner div: overflow-hidden so content is clipped at 0fr.
          This avoids the max-height hack and needs no JS measurement.
      ─────────────────────────────────────────────────────────────────── */}
      <div
        id={contentId}
        role="region"
        className={`grid ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        style={{ transition: 'grid-template-rows 0.3s ease' }}
      >
        <div className="overflow-hidden">
          <div className="px-4 py-5 space-y-5 border-t border-gray-200">

            {/* ── Formula box ─────────────────────────────────────────── */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
              <div className="flex items-start justify-between gap-4">

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-1.5">
                    Formula
                  </p>
                  <pre className="font-mono text-sm text-gray-800 whitespace-pre-wrap break-all leading-relaxed">
                    {formula}
                  </pre>
                  {explanation && (
                    <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                      {explanation}
                    </p>
                  )}
                </div>

                {/* Copy button */}
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? 'Formula copied' : 'Copy formula to clipboard'}
                  className={`shrink-0 self-start inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors ${
                    copied
                      ? 'border-green-300 bg-green-50 text-green-700'
                      : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {copied ? (
                    <>
                      <span aria-hidden="true">✓</span>
                      Copied!
                    </>
                  ) : (
                    <>
                      <span aria-hidden="true" className="text-[11px]">⎘</span>
                      Copy
                    </>
                  )}
                </button>

              </div>
            </div>

            {/* ── Step-by-step working ─────────────────────────────────── */}
            {steps.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">
                  Step-by-step working
                </p>
                <ol className="space-y-3">
                  {steps.map((step, index) => {
                    const isAnswer = index === steps.length - 1
                    return (
                      <li key={index} className="flex items-start gap-3">

                        {/* Blue circle badge */}
                        <span
                          aria-hidden="true"
                          className="shrink-0 inline-flex items-center justify-center w-5 h-5 mt-0.5 rounded-full bg-blue-600 text-white text-[11px] font-bold leading-none"
                        >
                          {index + 1}
                        </span>

                        {/* Step text — final step is bold green (the answer) */}
                        <span
                          className={`text-[15px] leading-snug ${
                            isAnswer
                              ? 'font-bold text-green-700'
                              : 'text-gray-700'
                          }`}
                        >
                          {step}
                        </span>

                      </li>
                    )
                  })}
                </ol>
              </div>
            )}

            {/* ── Cross-link to related tool ───────────────────────────── */}
            {relatedTool && (
              <p className="text-sm text-gray-500 pt-3 border-t border-gray-100">
                Also useful:{' '}
                <Link
                  href={relatedTool.href}
                  className="font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  {relatedTool.text}
                  <span aria-hidden="true"> →</span>
                </Link>
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
