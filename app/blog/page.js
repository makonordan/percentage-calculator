export const metadata = {
  title: 'Blog | PercentCalc - Percentage Guides and Tutorials',
  description:
    'Guides and tutorials on percentage math — Excel formulas, profit margins, tip etiquette, grade calculations, and more. Coming soon.',
  alternates: { canonical: 'https://percentcalc.com/blog' },
}

const COMING_SOON = [
  {
    title: 'How to calculate percentage in Excel',
    category: 'Excel & Spreadsheets',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    dot: 'bg-emerald-400',
  },
  {
    title: 'Percentage vs Percentile: What\'s the difference?',
    category: 'Concepts Explained',
    color: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    dot: 'bg-indigo-400',
  },
  {
    title: 'How to calculate profit margin for your business',
    category: 'Business & Finance',
    color: 'bg-amber-50 border-amber-200 text-amber-700',
    dot: 'bg-amber-400',
  },
  {
    title: 'Tip etiquette by country: How much should you tip?',
    category: 'Everyday Math',
    color: 'bg-rose-50 border-rose-200 text-rose-700',
    dot: 'bg-rose-400',
  },
  {
    title: 'How to calculate your final exam grade',
    category: 'Students & Education',
    color: 'bg-violet-50 border-violet-200 text-violet-700',
    dot: 'bg-violet-400',
  },
]

export default function BlogPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">

      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2">
          Blog
        </h1>
        <p className="text-gray-500 text-base">
          Guides, tutorials, and how-to articles on percentage math — for students,
          shoppers, and business owners.
        </p>
      </div>

      {/* ── Coming soon banner ───────────────────────────────────────────── */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-6 py-5 mb-10 flex items-start gap-4">
        <span className="text-3xl shrink-0" aria-hidden="true">✍️</span>
        <div>
          <p className="font-semibold text-gray-900 mb-1">Articles coming soon</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            The blog is under construction. The articles below are planned and will
            be published shortly. In the meantime, every calculator page already
            includes a detailed formula explanation and FAQ section.
          </p>
        </div>
      </div>

      {/* ── Planned articles grid ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {COMING_SOON.map(({ title, category, color, dot }) => (
          <div
            key={title}
            className={`relative border rounded-xl p-5 ${color.split(' ')[0]} ${color.split(' ')[1]}`}
          >
            {/* Category pill */}
            <div className="flex items-center gap-1.5 mb-3">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} aria-hidden="true" />
              <span className={`text-[10px] font-bold uppercase tracking-widest ${color.split(' ')[2]}`}>
                {category}
              </span>
            </div>

            <h2 className="text-sm font-semibold text-gray-900 leading-snug mb-3">
              {title}
            </h2>

            {/* Coming soon badge */}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/70 border border-gray-200 text-xs font-medium text-gray-500">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 animate-pulse" aria-hidden="true" />
              Coming soon
            </span>
          </div>
        ))}
      </div>

      {/* ── Explore tools nudge ──────────────────────────────────────────── */}
      <div className="mt-12 bg-white border border-gray-200 rounded-2xl px-6 py-6 text-center">
        <p className="text-gray-500 text-sm mb-3">
          While you wait, all 12 calculators are live and include detailed formula guides.
        </p>
        <a
          href="/"
          className="inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          Explore all calculators →
        </a>
      </div>

    </div>
  )
}
