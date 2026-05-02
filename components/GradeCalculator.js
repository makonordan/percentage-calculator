'use client'

import { useState, useRef, useEffect } from 'react'
import CalculatorShell from './CalculatorShell'
import FormulaExplainer from './FormulaExplainer'
import { calculateGrade, formatNumber } from '@/lib/percentageCalculations'

// ─── Constants ────────────────────────────────────────────────────────────────

const TABS = [
  { id: 'grade',  label: 'Grade Calculator' },
  { id: 'gpa',    label: 'GPA Calculator'   },
  { id: 'needed', label: 'Grade Needed'     },
]

// Matches the GRADE_SCALE in the lib (uses Unicode minus −, not hyphen -)
const GRADE_GPA = {
  'A+': 4.0, 'A': 4.0, 'A−': 3.7,
  'B+': 3.3, 'B': 3.0, 'B−': 2.7,
  'C+': 2.3, 'C': 2.0, 'C−': 1.7,
  'D+': 1.3, 'D': 1.0, 'D−': 0.7,
  'F':  0.0,
}

const GRADE_OPTIONS = Object.keys(GRADE_GPA)

const QUICK_EXAMPLES = [
  { label: '50 / 100',  score: '50', total: '100' },
  { label: '85 / 100',  score: '85', total: '100' },
  { label: 'out of 25', score: '',   total: '25'  },
  { label: 'out of 40', score: '',   total: '40'  },
]

const SCENARIO_SCORES = [40, 50, 60, 70, 80, 90, 100]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function letterStyle(letter) {
  if (letter.startsWith('A')) return 'bg-green-100 text-green-800 border-green-300'
  if (letter.startsWith('B')) return 'bg-blue-100 text-blue-800 border-blue-300'
  if (letter.startsWith('C')) return 'bg-amber-100 text-amber-800 border-amber-300'
  if (letter.startsWith('D')) return 'bg-orange-100 text-orange-800 border-orange-300'
  return 'bg-red-100 text-red-800 border-red-300'
}

function letterTextColor(letter) {
  if (letter.startsWith('A')) return 'text-green-600'
  if (letter.startsWith('B')) return 'text-blue-600'
  if (letter.startsWith('C')) return 'text-amber-600'
  if (letter.startsWith('D')) return 'text-orange-600'
  return 'text-red-600'
}

function gpaTextColor(gpa) {
  if (gpa >= 3.5) return 'text-green-600'
  if (gpa >= 3.0) return 'text-blue-600'
  if (gpa >= 2.0) return 'text-amber-600'
  return 'text-red-600'
}

function InfoCard({ label, value }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-lg p-3">
      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-gray-900 break-all">{value}</p>
    </div>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function GradeCalculator() {
  const [mode, setMode] = useState('grade')

  // Tab 1 — Grade
  const [score, setScore]       = useState('')
  const [maxScore, setMaxScore] = useState('')
  const scoreRef = useRef(null)

  // Tab 2 — GPA
  const nextId = useRef(5)
  const [courses, setCourses] = useState([
    { id: 1, name: '', grade: 'A',  credits: '3' },
    { id: 2, name: '', grade: 'B+', credits: '3' },
    { id: 3, name: '', grade: 'A−', credits: '3' },
    { id: 4, name: '', grade: 'B',  credits: '3' },
  ])
  const [gpaResult, setGpaResult] = useState(null)

  // Tab 3 — Grade Needed
  const [currentGrade, setCurrentGrade] = useState('')
  const [examWeight, setExamWeight]     = useState('')
  const [targetGrade, setTargetGrade]   = useState('')
  const currentRef = useRef(null)

  useEffect(() => {
    if (mode === 'grade')  scoreRef.current?.focus()
    if (mode === 'needed') currentRef.current?.focus()
  }, [mode])

  // ── Tab 1 live calc ────────────────────────────────────────────────────────
  const scoreNum = parseFloat(score)
  const maxNum   = parseFloat(maxScore)
  const gradeValid = !isNaN(scoreNum) && !isNaN(maxNum) && maxNum > 0
  const gradeLib   = gradeValid ? calculateGrade(scoreNum, maxNum) : null

  // ── Tab 3 live calc ────────────────────────────────────────────────────────
  const currentNum    = parseFloat(currentGrade)
  const examWeightNum = parseFloat(examWeight)
  const targetNum     = parseFloat(targetGrade)
  const neededValid   = !isNaN(currentNum) && !isNaN(examWeightNum) && !isNaN(targetNum) &&
                        examWeightNum > 0 && examWeightNum <= 100

  const courseworkFrac   = neededValid ? (100 - examWeightNum) / 100 : 0
  const examFrac         = neededValid ? examWeightNum / 100 : 0
  const courseworkPoints = neededValid ? currentNum * courseworkFrac : 0
  const neededExamScore  = neededValid ? (targetNum - courseworkPoints) / examFrac : null

  const scenarios = neededValid
    ? SCENARIO_SCORES.map((s) => ({
        examScore: s,
        finalGrade: courseworkPoints + s * examFrac,
      }))
    : []

  const neededColor = neededExamScore === null ? '' :
    neededExamScore <= 0   ? 'text-green-600' :
    neededExamScore <= 100 ? 'text-green-600' :
    neededExamScore <= 110 ? 'text-amber-600' : 'text-red-600'

  const neededMsg = neededExamScore === null ? '' :
    neededExamScore <= 0   ? "You've already achieved your target!" :
    neededExamScore <= 100 ? 'Achievable — good luck!' :
    neededExamScore <= 110 ? 'Very challenging — may require extra credit.' :
    'Not mathematically possible with this exam weight.'

  // ── GPA handlers ───────────────────────────────────────────────────────────
  function updateCourse(id, field, value) {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)))
    setGpaResult(null)
  }

  function addCourse() {
    setCourses((prev) => [...prev, { id: nextId.current++, name: '', grade: 'B', credits: '3' }])
    setGpaResult(null)
  }

  function removeCourse(id) {
    setCourses((prev) => prev.filter((c) => c.id !== id))
    setGpaResult(null)
  }

  function handleCalculateGpa() {
    const valid = courses.filter((c) => c.credits && parseFloat(c.credits) > 0)
    if (valid.length === 0) return
    const totalCredits = valid.reduce((s, c) => s + parseFloat(c.credits), 0)
    const qualityPts   = valid.reduce((s, c) => s + (GRADE_GPA[c.grade] ?? 0) * parseFloat(c.credits), 0)
    setGpaResult({ gpa: qualityPts / totalCredits, totalCredits, qualityPts, courses: valid })
  }

  // ── Reset ──────────────────────────────────────────────────────────────────
  function handleReset() {
    setScore(''); setMaxScore('')
    setCourses([
      { id: 1, name: '', grade: 'A',  credits: '3' },
      { id: 2, name: '', grade: 'B+', credits: '3' },
      { id: 3, name: '', grade: 'A−', credits: '3' },
      { id: 4, name: '', grade: 'B',  credits: '3' },
    ])
    setGpaResult(null)
    setCurrentGrade(''); setExamWeight(''); setTargetGrade('')
    setMode('grade')
  }

  const modeHasResult = (mode === 'grade' && gradeValid) ||
                        (mode === 'gpa' && gpaResult !== null) ||
                        (mode === 'needed' && neededValid)

  return (
    <CalculatorShell
      title="Grade Calculator"
      description="Score to percentage, GPA, and final exam planner."
      icon="🎓"
      result={modeHasResult ? true : null}
      onReset={handleReset}
    >
      {/* ── Tab bar ─────────────────────────────────────────────────────── */}
      <div
        className="flex rounded-xl border border-gray-200 bg-gray-50 p-1 gap-1 mb-6"
        role="tablist"
        aria-label="Calculator mode"
      >
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={`flex-1 py-2 px-1 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              mode === id
                ? 'bg-white text-indigo-700 shadow-sm border border-gray-200'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 1 — GRADE CALCULATOR
      ═══════════════════════════════════════════════════════════════════ */}
      {mode === 'grade' && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Score Achieved</label>
              <input
                ref={scoreRef}
                type="number"
                inputMode="decimal"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                placeholder="87"
                aria-label="Score achieved"
                className="w-full h-12 px-3 text-xl font-bold border border-gray-300 border-l-4 border-l-indigo-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Score</label>
              <input
                type="number"
                inputMode="decimal"
                value={maxScore}
                onChange={(e) => setMaxScore(e.target.value)}
                placeholder="100"
                aria-label="Maximum score"
                className="w-full h-12 px-3 text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              />
            </div>
          </div>

          {/* Quick examples */}
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Quick examples">
            {QUICK_EXAMPLES.map(({ label, score: s, total: t }) => (
              <button
                key={label}
                type="button"
                onClick={() => { setScore(s); setMaxScore(t) }}
                className="px-3 py-1.5 rounded-full text-sm font-medium border border-gray-300 bg-white text-gray-600 hover:border-indigo-400 hover:text-indigo-700 transition-colors"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Results */}
          {gradeValid && gradeLib && (
            <>
              <hr className="my-6 border-gray-100" />

              <div className="flex items-center gap-5">
                {/* Letter badge */}
                <div
                  className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center text-2xl font-extrabold shrink-0 ${letterStyle(gradeLib.letterGrade)}`}
                  aria-label={`Letter grade: ${gradeLib.letterGrade}`}
                >
                  {gradeLib.letterGrade}
                </div>

                <div>
                  <p className={`text-4xl font-extrabold ${letterTextColor(gradeLib.letterGrade)}`}>
                    {formatNumber(gradeLib.percentage)}%
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5">{gradeLib.gradeDescription}</p>
                  <p className="text-sm text-gray-600 mt-0.5">
                    GPA: <strong>{gradeLib.gpa.toFixed(1)}</strong>
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <InfoCard label="Score" value={`${scoreNum} / ${maxNum}`} />
                <InfoCard label="Percentage" value={`${formatNumber(gradeLib.percentage)}%`} />
                <InfoCard label="GPA" value={gradeLib.gpa.toFixed(1)} />
              </div>

              <FormulaExplainer formula={gradeLib.formula} steps={gradeLib.steps} isOpen={false} />
            </>
          )}
        </>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 2 — GPA CALCULATOR
      ═══════════════════════════════════════════════════════════════════ */}
      {mode === 'gpa' && (
        <>
          {/* Column headers */}
          <div className="hidden sm:grid sm:grid-cols-[1fr_80px_72px_32px] gap-2 mb-1 px-0.5">
            <span className="text-xs font-medium text-gray-400">Course Name</span>
            <span className="text-xs font-medium text-gray-400 text-center">Grade</span>
            <span className="text-xs font-medium text-gray-400 text-center">Credits</span>
            <span />
          </div>

          <div className="space-y-2.5">
            {courses.map((course, idx) => (
              <div key={course.id} className="grid grid-cols-[1fr_80px_72px_32px] gap-2 items-center">
                <input
                  type="text"
                  value={course.name}
                  onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                  placeholder={`Course ${idx + 1}`}
                  aria-label={`Course ${idx + 1} name`}
                  className="h-10 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent w-full min-w-0"
                />
                <select
                  value={course.grade}
                  onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                  aria-label={`Course ${idx + 1} grade`}
                  className="h-10 text-sm font-semibold border border-gray-300 rounded-lg px-1 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent w-full"
                >
                  {GRADE_OPTIONS.map((g) => (
                    <option key={g} value={g}>{g} ({GRADE_GPA[g].toFixed(1)})</option>
                  ))}
                </select>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={course.credits}
                  onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                  aria-label={`Course ${idx + 1} credits`}
                  className="h-10 px-2 text-sm text-center font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent w-full"
                />
                <button
                  type="button"
                  onClick={() => removeCourse(course.id)}
                  disabled={courses.length <= 1}
                  aria-label={`Remove course ${idx + 1}`}
                  className="h-10 w-8 flex items-center justify-center text-gray-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={addCourse}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-dashed border-gray-300 text-sm font-medium text-gray-600 hover:border-indigo-400 hover:text-indigo-700 transition-colors"
            >
              <span aria-hidden="true">+</span>
              Add Course
            </button>
            <button
              type="button"
              onClick={handleCalculateGpa}
              className="flex-1 h-10 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Calculate GPA
            </button>
          </div>

          {/* GPA Result */}
          {gpaResult && (
            <>
              <hr className="my-6 border-gray-100" />

              <div className="text-center py-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  Semester GPA
                </p>
                <p className={`text-5xl font-extrabold ${gpaTextColor(gpaResult.gpa)}`}>
                  {gpaResult.gpa.toFixed(2)}
                </p>

                {gpaResult.gpa >= 3.5 ? (
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 border border-green-300 rounded-full text-xs font-semibold text-green-700">
                      🎓 Dean&apos;s List (3.5+ GPA)
                    </span>
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 mt-1.5">
                    Dean&apos;s List requires 3.50 — you need{' '}
                    <strong>{(3.5 - gpaResult.gpa).toFixed(2)}</strong> more points
                  </p>
                )}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <InfoCard label="Total Credits" value={gpaResult.totalCredits} />
                <InfoCard label="Quality Points" value={formatNumber(gpaResult.qualityPts)} />
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-500">Course</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-500">Grade</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-500">Credits</th>
                      <th className="text-right px-3 py-2 text-xs font-semibold text-gray-500">Quality Pts</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {gpaResult.courses.map((c, i) => {
                      const qp = (GRADE_GPA[c.grade] ?? 0) * parseFloat(c.credits)
                      return (
                        <tr key={c.id} className="hover:bg-gray-50">
                          <td className="px-3 py-2.5 text-gray-700">{c.name || `Course ${i + 1}`}</td>
                          <td className={`px-3 py-2.5 text-center font-semibold ${letterTextColor(c.grade)}`}>
                            {c.grade}
                          </td>
                          <td className="px-3 py-2.5 text-center text-gray-700">{c.credits}</td>
                          <td className="px-3 py-2.5 text-right font-mono text-gray-900">{qp.toFixed(2)}</td>
                        </tr>
                      )
                    })}
                    <tr className="bg-gray-50 font-semibold border-t-2 border-gray-200">
                      <td className="px-3 py-2.5 text-gray-900">GPA</td>
                      <td />
                      <td className="px-3 py-2.5 text-center text-gray-900">{gpaResult.totalCredits}</td>
                      <td className={`px-3 py-2.5 text-right font-mono ${gpaTextColor(gpaResult.gpa)}`}>
                        {gpaResult.gpa.toFixed(2)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 3 — GRADE NEEDED
      ═══════════════════════════════════════════════════════════════════ */}
      {mode === 'needed' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Grade</label>
              <div className="relative flex items-center">
                <input
                  ref={currentRef}
                  type="number"
                  inputMode="decimal"
                  value={currentGrade}
                  onChange={(e) => setCurrentGrade(e.target.value)}
                  placeholder="75"
                  aria-label="Current grade percentage"
                  className="w-full h-12 pl-3 pr-9 text-xl font-bold border border-gray-300 border-l-4 border-l-indigo-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                />
                <span className="absolute right-3 text-gray-500 font-semibold pointer-events-none">%</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Final Exam Weight</label>
              <div className="relative flex items-center">
                <input
                  type="number"
                  inputMode="decimal"
                  value={examWeight}
                  onChange={(e) => setExamWeight(e.target.value)}
                  placeholder="40"
                  aria-label="Final exam weight percentage"
                  className="w-full h-12 pl-3 pr-9 text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                />
                <span className="absolute right-3 text-gray-500 font-semibold pointer-events-none">%</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Final Grade</label>
              <div className="relative flex items-center">
                <input
                  type="number"
                  inputMode="decimal"
                  value={targetGrade}
                  onChange={(e) => setTargetGrade(e.target.value)}
                  placeholder="80"
                  aria-label="Target final grade percentage"
                  className="w-full h-12 pl-3 pr-9 text-xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                />
                <span className="absolute right-3 text-gray-500 font-semibold pointer-events-none">%</span>
              </div>
            </div>
          </div>

          {/* Results */}
          {neededValid && neededExamScore !== null && (
            <>
              <hr className="my-6 border-gray-100" />

              <div className="text-center py-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  You Need on Your Final Exam
                </p>
                <p className={`text-5xl font-extrabold ${neededColor}`}>
                  {neededExamScore <= 0 ? '0%' : `${formatNumber(Math.max(0, neededExamScore))}%`}
                </p>
                <p className={`text-sm mt-1.5 font-medium ${neededColor}`}>
                  {neededMsg}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <InfoCard label="Current Grade" value={`${currentNum}%`} />
                <InfoCard label="Exam Weight"   value={`${examWeightNum}%`} />
                <InfoCard label="Target Grade"  value={`${targetNum}%`} />
              </div>

              {/* Scenario table */}
              <div className="mt-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Final grade at each possible exam score:
                </p>
                <div className="overflow-hidden rounded-lg border border-gray-200">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Exam Score</th>
                        <th className="text-right px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Final Grade</th>
                        <th className="text-right px-4 py-2 text-xs font-semibold text-gray-500 uppercase hidden sm:table-cell">Letter</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {scenarios.map(({ examScore, finalGrade }) => {
                        const lib = calculateGrade(finalGrade, 100)
                        const isTarget = finalGrade >= targetNum - 0.05
                        const isFirst  = scenarios.find((s) => s.finalGrade >= targetNum - 0.05)?.examScore === examScore
                        return (
                          <tr
                            key={examScore}
                            className={isFirst ? 'bg-indigo-50' : 'hover:bg-gray-50'}
                          >
                            <td className={`px-4 py-2.5 ${isFirst ? 'font-bold text-indigo-700' : 'text-gray-700'}`}>
                              {examScore}%
                              {isFirst && <span className="ml-2 text-xs text-indigo-400">(≥ target)</span>}
                            </td>
                            <td className={`px-4 py-2.5 text-right font-mono ${isFirst ? 'font-bold text-indigo-700' : 'text-gray-900'}`}>
                              {formatNumber(finalGrade)}%
                            </td>
                            <td className={`px-4 py-2.5 text-right font-semibold hidden sm:table-cell ${letterTextColor(lib.letterGrade)}`}>
                              {lib.letterGrade}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <FormulaExplainer
                formula="Needed Score = (Target − Current × (1 − Exam Weight ÷ 100)) ÷ (Exam Weight ÷ 100)"
                steps={[
                  `Coursework weight: 1 − ${examWeightNum} ÷ 100 = ${formatNumber(courseworkFrac)}`,
                  `Coursework contribution: ${currentNum}% × ${formatNumber(courseworkFrac)} = ${formatNumber(courseworkPoints)}%`,
                  `Remaining needed: ${targetNum}% − ${formatNumber(courseworkPoints)}% = ${formatNumber(targetNum - courseworkPoints)}%`,
                  `Divide by exam fraction: ${formatNumber(targetNum - courseworkPoints)} ÷ ${formatNumber(examFrac)} = ${formatNumber(neededExamScore)}%`,
                ]}
                isOpen={false}
              />
            </>
          )}
        </>
      )}
    </CalculatorShell>
  )
}
