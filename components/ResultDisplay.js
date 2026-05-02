'use client'

// Color scheme → Tailwind class strings (defined as literals so the scanner picks them up)
const SCHEME = {
  green: {
    number:      'text-green-600',
    cardBg:      'bg-green-50',
    cardBorder:  'border-green-100',
    dots: ['#16a34a', '#22c55e', '#86efac', '#4ade80'],
  },
  blue: {
    number:      'text-blue-600',
    cardBg:      'bg-blue-50',
    cardBorder:  'border-blue-100',
    dots: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'],
  },
  red: {
    number:      'text-red-600',
    cardBg:      'bg-red-50',
    cardBorder:  'border-red-100',
    dots: ['#dc2626', '#ef4444', '#f87171', '#fca5a5'],
  },
  amber: {
    number:      'text-amber-600',
    cardBg:      'bg-amber-50',
    cardBorder:  'border-amber-100',
    dots: ['#d97706', '#f59e0b', '#fbbf24', '#fcd34d'],
  },
  purple: {
    number:      'text-purple-600',
    cardBg:      'bg-purple-50',
    cardBorder:  'border-purple-100',
    dots: ['#9333ea', '#a855f7', '#c084fc', '#d8b4fe'],
  },
}

// Four confetti dots: (dx, dy) are the final translated positions in px,
// referenced by --dot-dx / --dot-dy CSS custom properties.
const DOTS = [
  { dx:  34, dy: -42, size: 7, delay: '0ms'  },
  { dx: -38, dy: -34, size: 6, delay: '40ms' },
  { dx: -30, dy:  36, size: 8, delay: '20ms' },
  { dx:  40, dy:  28, size: 6, delay: '60ms' },
]

/**
 * Animated result display used by all calculators.
 *
 * Props
 * ─────
 * primaryResult    string           The main answer (already formatted)
 * primaryLabel     string           What the result represents
 * secondaryResults { label, value }[]  Extra results shown in a 2-col grid
 * resultColor      'green'|'blue'|'red'|'amber'|'purple'
 */
export default function ResultDisplay({
  primaryResult,
  primaryLabel,
  secondaryResults = [],
  resultColor = 'blue',
}) {
  if (!primaryResult) return null

  const scheme = SCHEME[resultColor] ?? SCHEME.blue

  return (
    <>
      {/*
        React 19 hoists <style> tags to <head> and deduplicates by content,
        so defining keyframes here is safe even if the component mounts
        multiple times on a page.
      */}
      <style>{`
        @keyframes result-reveal {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes dot-burst {
          0%   { opacity: 1; transform: translate(0, 0) scale(1);   }
          60%  { opacity: 0.6; }
          100% { opacity: 0; transform: translate(var(--dot-dx), var(--dot-dy)) scale(0.25); }
        }
      `}</style>

      {/*
        key={primaryResult} causes React to unmount + remount this node
        whenever the result changes, restarting all CSS animations from zero.
      */}
      <div
        key={primaryResult}
        style={{ animation: 'result-reveal 0.4s ease-out both' }}
      >

        {/* ── Primary result ─────────────────────────────────────────────── */}
        <div className="relative py-5 text-center">

          {/* Confetti dots — absolutely placed at the centre of this div */}
          {DOTS.map((dot, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{
                position:        'absolute',
                top:             '50%',
                left:            '50%',
                width:           dot.size,
                height:          dot.size,
                marginTop:       -(dot.size / 2),
                marginLeft:      -(dot.size / 2),
                borderRadius:    '50%',
                backgroundColor: scheme.dots[i],
                '--dot-dx':      `${dot.dx}px`,
                '--dot-dy':      `${dot.dy}px`,
                animation:       `dot-burst 0.6s ease-out ${dot.delay} both`,
                pointerEvents:   'none',
              }}
            />
          ))}

          {/* The big number — 48px / weight 700 per spec */}
          <p
            className={`text-5xl font-bold leading-none break-all ${scheme.number}`}
          >
            {primaryResult}
          </p>

          {primaryLabel && (
            <p className="mt-2 text-sm text-gray-500">{primaryLabel}</p>
          )}
        </div>

        {/* ── Secondary results grid ──────────────────────────────────────── */}
        {secondaryResults.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {secondaryResults.map(({ label, value }) => (
              <div
                key={label}
                className={`${scheme.cardBg} ${scheme.cardBorder} border rounded-lg p-3`}
              >
                <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm font-semibold text-gray-900 break-all">{value}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </>
  )
}
