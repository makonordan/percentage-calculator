/**
 * Shared card wrapper for every calculator page.
 *
 * Props
 * ─────
 * title        string    Calculator name shown in the card header
 * description  string    One-line description shown below the title
 * icon         string    Emoji icon shown to the left of the title
 * children     node      All calculator content: inputs, results, formula panel.
 *                        Each calculator manages its own result rendering.
 * result       object|null  Any truthy value causes the Reset button to appear.
 *                           Typically the calculation result object.
 * onReset      function  Called when the Reset button is clicked.
 *
 * No 'use client' — this is a layout component.
 * State lives in each individual calculator component.
 */
export default function CalculatorShell({
  title,
  description,
  icon,
  children,
  result = null,
  onReset,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 mb-6">

        {/* Icon + title + description */}
        <div className="flex items-center gap-3 min-w-0">
          {icon && (
            <span
              className="text-4xl leading-none shrink-0 select-none"
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
          <div className="min-w-0">
            <h2 className="text-xl font-bold text-gray-900 leading-snug">
              {title}
            </h2>
            {description && (
              <p className="mt-0.5 text-sm text-gray-500 leading-snug">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Reset button — only visible once a result exists */}
        {result && onReset && (
          <button
            type="button"
            onClick={onReset}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 active:bg-gray-100 transition-colors"
          >
            <span aria-hidden="true" className="text-base leading-none">↺</span>
            Reset
          </button>
        )}
      </div>

      {/* ── All calculator content (inputs + results) ───────────────────── */}
      {children}

    </div>
  )
}
