import GradeCalculator from '@/components/GradeCalculator'
import AdBanner from '@/components/AdBanner'

export const metadata = {
  title: 'Grade Calculator - Score to Percentage & GPA | Free',
  description:
    'Convert exam scores to percentages, letter grades and GPA. Calculate your semester GPA or find what grade you need on your final exam.',
  keywords: [
    'grade calculator',
    'exam grade calculator',
    'letter grade calculator',
    'GPA calculator',
    'grade needed calculator',
    'test score percentage',
    'how to calculate GPA',
  ],
  alternates: { canonical: 'https://percentcalc.com/tools/grade-calculator' },
  openGraph: {
    title: 'Grade Calculator — Score to Percentage, Letter Grade & GPA',
    description:
      'Three tools in one: convert a raw score to a percentage and letter grade, calculate your semester GPA, or find what you need on your final exam.',
    url: 'https://percentcalc.com/tools/grade-calculator',
  },
}

// ─── Grading scale data ───────────────────────────────────────────────────────

const US_SCALE = [
  { range: '90–100%', letter: 'A',  gpa: '4.0', description: 'Excellent'       },
  { range: '80–89%',  letter: 'B',  gpa: '3.0', description: 'Above Average'   },
  { range: '70–79%',  letter: 'C',  gpa: '2.0', description: 'Average'         },
  { range: '60–69%',  letter: 'D',  gpa: '1.0', description: 'Below Average'   },
  { range: '0–59%',   letter: 'F',  gpa: '0.0', description: 'Failing'         },
]

const UK_SCALE = [
  { range: '70–100%', grade: 'First (1st)',              description: 'Highest honours class'   },
  { range: '60–69%',  grade: 'Upper Second (2:1)',        description: 'Most competitive jobs'   },
  { range: '50–59%',  grade: 'Lower Second (2:2)',        description: 'Solid pass'              },
  { range: '40–49%',  grade: 'Third (3rd)',               description: 'Minimum honours degree'  },
  { range: '0–39%',   grade: 'Fail / Ordinary Degree',   description: 'Below honours threshold' },
]

const WAEC_SCALE = [
  { range: '75–100%', grade: 'A1',    description: 'Distinction / Excellent' },
  { range: '70–74%',  grade: 'B2',    description: 'Very Good'               },
  { range: '65–69%',  grade: 'B3',    description: 'Good'                    },
  { range: '60–64%',  grade: 'C4',    description: 'Credit'                  },
  { range: '55–59%',  grade: 'C5',    description: 'Credit'                  },
  { range: '50–54%',  grade: 'C6',    description: 'Credit'                  },
  { range: '45–49%',  grade: 'D7',    description: 'Pass'                    },
  { range: '40–44%',  grade: 'E8',    description: 'Pass'                    },
  { range: '0–39%',   grade: 'F9',    description: 'Fail'                    },
]

const CANADA_SCALE = [
  { range: '90–100%', letter: 'A+',  gpa: '4.0', description: 'Exceptional'     },
  { range: '85–89%',  letter: 'A',   gpa: '4.0', description: 'Excellent'       },
  { range: '80–84%',  letter: 'A−',  gpa: '3.7', description: 'Very Good'       },
  { range: '77–79%',  letter: 'B+',  gpa: '3.3', description: 'Good'            },
  { range: '73–76%',  letter: 'B',   gpa: '3.0', description: 'Satisfactory'    },
  { range: '70–72%',  letter: 'B−',  gpa: '2.7', description: 'Satisfactory'    },
  { range: '67–69%',  letter: 'C+',  gpa: '2.3', description: 'Adequate'        },
  { range: '63–66%',  letter: 'C',   gpa: '2.0', description: 'Adequate'        },
  { range: '60–62%',  letter: 'C−',  gpa: '1.7', description: 'Adequate'        },
  { range: '0–59%',   letter: 'F',   gpa: '0.0', description: 'Failing'         },
]

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQ = [
  {
    q: 'How do I calculate my grade percentage?',
    a: 'Divide your score by the total possible points and multiply by 100. For example, if you scored 76 out of 90: (76 ÷ 90) × 100 = 84.4%. That rounds to a B letter grade in the US system.',
  },
  {
    q: 'How is GPA calculated?',
    a: 'Each letter grade is converted to a grade point (A = 4.0, B = 3.0, etc.). Each grade point is then multiplied by the course credit hours to get quality points. GPA = Total Quality Points ÷ Total Credit Hours. For example, a 3-credit A (4.0) and a 3-credit B (3.0) gives (12 + 9) ÷ 6 = 3.5 GPA.',
  },
  {
    q: 'What is a good GPA?',
    a: 'In the US 4.0 scale: 3.5–4.0 is typically Dean\'s List or Honors level; 3.0–3.4 is considered good; 2.5–2.9 is satisfactory; below 2.0 may put you on academic probation. Graduate school admission often requires a 3.0 minimum. Many competitive programs and employers look for 3.5+.',
  },
  {
    q: 'What grade do I need on my final exam?',
    a: 'Use the Grade Needed tab. Enter your current coursework grade, the weight of the final exam (e.g. 40%), and your target final grade. The formula is: Needed Score = (Target − Current × (1 − Exam Weight ÷ 100)) ÷ (Exam Weight ÷ 100). If the result exceeds 100%, you cannot reach the target even with a perfect final exam score.',
  },
  {
    q: 'What do WAEC grades A1–F9 mean?',
    a: 'The West African Examinations Council (WAEC) and NECO use a 9-point scale. A1 (75–100%) and B2–B3 (65–74%) are distinction/very good grades. C4–C6 (50–64%) are Credit grades required for university admission in most Nigerian courses. D7–E8 (40–49%) are passes. F9 (0–39%) is a fail. Most Nigerian universities require five Credits including English and Mathematics for admission.',
  },
  {
    q: 'How does the UK grading system work?',
    a: 'UK universities award degree classifications rather than letter grades. A First Class degree requires 70%+. An Upper Second (2:1) is 60–69% and is the standard requirement for graduate jobs and postgraduate courses. A Lower Second (2:2) is 50–59%. A Third is 40–49%. Below 40% typically results in an Ordinary (unclassified) degree rather than an Honours degree.',
  },
  {
    q: 'What is the difference between weighted and unweighted GPA?',
    a: 'An unweighted GPA treats every course equally on a 0–4.0 scale. A weighted GPA gives bonus points for harder courses — AP or IB classes often count as 5.0 for an A, honors as 4.5. Weighted GPAs can exceed 4.0. Most US college admissions offices recalculate GPA on an unweighted basis for comparison, but a strong weighted GPA signals academic ambition.',
  },
  {
    q: 'How do I convert a percentage to a letter grade in the US system?',
    a: '90–100% = A, 80–89% = B, 70–79% = C, 60–69% = D, below 60% = F. Many schools use plus/minus grades: 93–100 = A, 90–92 = A−, 87–89 = B+, 83–86 = B, 80–82 = B−, and so on in 3-point bands. Always check your institution\'s specific grading policy as cutoffs vary.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function GradeCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
          Grade Calculator
        </h1>
        <p className="mt-2 text-gray-500 text-base">
          Convert a raw score to a percentage and letter grade, calculate your
          semester GPA from multiple courses, or find out exactly what score you
          need on your final exam. Updates as you type.
        </p>
      </div>

      <AdBanner slot="2020202020" />

      {/* Calculator */}
      <div className="mt-6">
        <GradeCalculator />
      </div>

      <AdBanner slot="2121212121" className="mt-8" />

      {/* ── Grading scales ──────────────────────────────────────────────── */}
      <section className="mt-14" aria-labelledby="scales-heading">
        <h2
          id="scales-heading"
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          Grading Scales Around the World
        </h2>
        <p className="text-gray-500 text-sm mb-8">
          The same percentage means different things depending on where you study.
          Here are the four systems most relevant to our users.
        </p>

        {/* US Scale */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            🇺🇸 United States — Letter Grade Scale
          </h3>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Percentage</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Letter Grade</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">GPA Points</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500 hidden sm:table-cell">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {US_SCALE.map(({ range, letter, gpa, description }) => (
                  <tr key={letter} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{range}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-0.5 rounded-lg font-bold text-sm ${
                        letter === 'A' ? 'bg-green-100 text-green-800' :
                        letter === 'B' ? 'bg-blue-100 text-blue-800' :
                        letter === 'C' ? 'bg-amber-100 text-amber-800' :
                        letter === 'D' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>{letter}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{gpa}</td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-400">
            Most schools use plus/minus grades within each band (e.g. A+, A, A−).
            Exact cutoffs vary by institution.
          </p>
        </div>

        {/* Nigeria WAEC/NECO Scale */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            🇳🇬 Nigeria — WAEC / NECO Grade Scale
          </h3>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Percentage</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Grade</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {WAEC_SCALE.map(({ range, grade, description }) => (
                  <tr key={grade} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{range}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-0.5 rounded-lg font-bold text-sm ${
                        grade === 'A1' ? 'bg-green-100 text-green-800' :
                        grade === 'B2' || grade === 'B3' ? 'bg-blue-100 text-blue-800' :
                        grade.startsWith('C') ? 'bg-amber-100 text-amber-800' :
                        grade.startsWith('D') || grade === 'E8' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>{grade}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-400">
            University admission in Nigeria typically requires a minimum of five Credit passes (C4–C6)
            including English Language and Mathematics. Consult JAMB and individual university requirements.
          </p>
        </div>

        {/* UK Scale */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            🇬🇧 United Kingdom — Degree Classification
          </h3>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Percentage</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Classification</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500 hidden sm:table-cell">Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {UK_SCALE.map(({ range, grade, description }) => (
                  <tr key={grade} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{range}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{grade}</td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-400">
            UK universities mark on a percentage scale but award degree classifications rather than
            letter grades. A 2:1 (Upper Second) is the standard benchmark for graduate employment.
          </p>
        </div>

        {/* Canada Scale */}
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            🇨🇦 Canada — Letter Grade & GPA Scale
          </h3>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Percentage</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Letter Grade</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">GPA Points</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500 hidden sm:table-cell">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {CANADA_SCALE.map(({ range, letter, gpa, description }) => (
                  <tr key={letter + range} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{range}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-0.5 rounded-lg font-bold text-sm ${
                        letter.startsWith('A') ? 'bg-green-100 text-green-800' :
                        letter.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                        letter.startsWith('C') ? 'bg-amber-100 text-amber-800' :
                        'bg-red-100 text-red-800'
                      }`}>{letter}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{gpa}</td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-400">
            Grading scales vary by province and institution. The scale above reflects a common
            Canadian university standard; check your institution&apos;s academic calendar for exact cutoffs.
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
