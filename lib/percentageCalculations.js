// ─── Formatting ──────────────────────────────────────────────────────────────

/**
 * Format a number with thousand-separators and up to 4 decimal places,
 * trimming trailing zeros.
 *   1234.5       → "1,234.5"
 *   0.16666...   → "0.1667"
 *   30           → "30"
 */
export function formatNumber(num) {
  if (typeof num !== 'number' || !isFinite(num)) return '—'
  return num.toLocaleString('en-US', {
    maximumFractionDigits: 4,
    minimumFractionDigits: 0,
  })
}

// ─── Validation ───────────────────────────────────────────────────────────────

/**
 * Validate one or more inputs before passing them to a calculation function.
 *
 * Each argument can be a raw value (primitive) or a descriptor object:
 *   { value, label?, notZero?, nonNegative? }
 *
 * Returns: { valid: boolean, errors: string[] }
 */
export function validateInputs(...inputs) {
  const errors = []

  inputs.forEach((input, index) => {
    const isObj = input !== null && typeof input === 'object'
    const raw = isObj ? input.value : input
    const label = isObj && input.label ? input.label : `Input ${index + 1}`
    const notZero = isObj ? !!input.notZero : false
    const nonNegative = isObj ? !!input.nonNegative : false

    if (raw === '' || raw === null || raw === undefined) {
      errors.push(`${label} is required`)
      return
    }

    const num = Number(raw)

    if (isNaN(num) || !isFinite(num)) {
      errors.push(`${label} must be a valid number`)
      return
    }

    if (nonNegative && num < 0) {
      errors.push(`${label} must be 0 or greater`)
    }

    if (notZero && num === 0) {
      errors.push(`${label} cannot be zero`)
    }
  })

  return { valid: errors.length === 0, errors }
}

// ─── Calculations ─────────────────────────────────────────────────────────────

/**
 * 1. What is X% of Y?
 *    result = (percent / 100) × number
 */
export function calculatePercentageOf(percent, number) {
  const p = Number(percent)
  const n = Number(number)
  const decimal = p / 100
  const result = decimal * n

  return {
    result,
    formula: `${formatNumber(p)} ÷ 100 × ${formatNumber(n)}`,
    explanation: `${formatNumber(p)}% of ${formatNumber(n)} equals ${formatNumber(result)}`,
    steps: [
      `Convert ${formatNumber(p)}% to a decimal: ${formatNumber(p)} ÷ 100 = ${formatNumber(decimal)}`,
      `Multiply by the number: ${formatNumber(decimal)} × ${formatNumber(n)} = ${formatNumber(result)}`,
      `Answer: ${formatNumber(result)}`,
    ],
  }
}

/**
 * 2. X is what percent of Y?
 *    result = (part / whole) × 100
 */
export function calculateWhatPercent(part, whole) {
  const p = Number(part)
  const w = Number(whole)
  const ratio = p / w
  const result = ratio * 100

  return {
    result,
    formula: `(${formatNumber(p)} ÷ ${formatNumber(w)}) × 100`,
    explanation: `${formatNumber(p)} is ${formatNumber(result)}% of ${formatNumber(w)}`,
    steps: [
      `Divide the part by the whole: ${formatNumber(p)} ÷ ${formatNumber(w)} = ${formatNumber(ratio)}`,
      `Multiply by 100 to convert to a percentage: ${formatNumber(ratio)} × 100 = ${formatNumber(result)}`,
      `Answer: ${formatNumber(result)}%`,
    ],
  }
}

/**
 * 3. Percentage increase or decrease from X to Y
 *    result = ((newValue - oldValue) / |oldValue|) × 100
 */
export function calculatePercentageChange(oldValue, newValue) {
  const o = Number(oldValue)
  const n = Number(newValue)
  const absoluteChange = n - o
  const ratio = absoluteChange / Math.abs(o)
  const result = ratio * 100
  const direction = result > 0 ? 'increase' : result < 0 ? 'decrease' : 'no change'
  const absResult = Math.abs(result)

  return {
    result,
    direction,
    absoluteChange,
    formula: `((${formatNumber(n)} − ${formatNumber(o)}) ÷ |${formatNumber(o)}|) × 100`,
    explanation:
      direction === 'no change'
        ? `The value did not change (both values are ${formatNumber(o)})`
        : `Value ${direction === 'increase' ? 'increased' : 'decreased'} by ${formatNumber(absResult)}% from ${formatNumber(o)} to ${formatNumber(n)}`,
    steps: [
      `Find the change: ${formatNumber(n)} − ${formatNumber(o)} = ${formatNumber(absoluteChange)}`,
      `Divide by the absolute original value: ${formatNumber(absoluteChange)} ÷ |${formatNumber(o)}| = ${formatNumber(ratio)}`,
      `Multiply by 100: ${formatNumber(ratio)} × 100 = ${formatNumber(result)}%`,
      `Answer: ${formatNumber(absResult)}% ${direction}`,
    ],
  }
}

/**
 * 4. Percentage difference between X and Y (symmetric — neither value is the reference)
 *    result = (|value1 - value2| / ((value1 + value2) / 2)) × 100
 */
export function calculatePercentageDifference(value1, value2) {
  const a = Number(value1)
  const b = Number(value2)
  const absDiff = Math.abs(a - b)
  const avg = (a + b) / 2
  const ratio = absDiff / avg
  const result = ratio * 100

  return {
    result,
    formula: `(|${formatNumber(a)} − ${formatNumber(b)}| ÷ ((${formatNumber(a)} + ${formatNumber(b)}) ÷ 2)) × 100`,
    explanation: `The percentage difference between ${formatNumber(a)} and ${formatNumber(b)} is ${formatNumber(result)}%`,
    steps: [
      `Absolute difference: |${formatNumber(a)} − ${formatNumber(b)}| = ${formatNumber(absDiff)}`,
      `Average (midpoint): (${formatNumber(a)} + ${formatNumber(b)}) ÷ 2 = ${formatNumber(avg)}`,
      `Divide: ${formatNumber(absDiff)} ÷ ${formatNumber(avg)} = ${formatNumber(ratio)}`,
      `Multiply by 100: ${formatNumber(ratio)} × 100 = ${formatNumber(result)}%`,
      `Answer: ${formatNumber(result)}%`,
    ],
  }
}

/**
 * 5. Discount — sale price and savings
 *    finalPrice = originalPrice × (1 − discountPercent / 100)
 */
export function calculateDiscount(originalPrice, discountPercent) {
  const price = Number(originalPrice)
  const disc = Number(discountPercent)
  const discountAmount = price * (disc / 100)
  const finalPrice = price - discountAmount

  return {
    result: finalPrice,
    discountAmount,
    finalPrice,
    savings: discountAmount,
    formula: `Final Price = ${formatNumber(price)} × (1 − ${formatNumber(disc)} ÷ 100)`,
    steps: [
      `Discount amount: ${formatNumber(price)} × (${formatNumber(disc)} ÷ 100) = ${formatNumber(discountAmount)}`,
      `Final price: ${formatNumber(price)} − ${formatNumber(discountAmount)} = ${formatNumber(finalPrice)}`,
      `You save: ${formatNumber(discountAmount)}`,
    ],
  }
}

/**
 * 6. Tip — amount, totals, and per-person split
 */
export function calculateTip(billAmount, tipPercent, splitCount = 1) {
  const bill = Number(billAmount)
  const tip = Number(tipPercent)
  const split = Math.max(1, Math.round(Number(splitCount)))
  const tipAmount = bill * (tip / 100)
  const totalBill = bill + tipAmount
  const perPersonTotal = totalBill / split
  const perPersonTip = tipAmount / split

  return {
    result: tipAmount,
    tipAmount,
    totalBill,
    perPersonTotal,
    perPersonTip,
    formula: `Tip = ${formatNumber(bill)} × (${formatNumber(tip)} ÷ 100)`,
    steps: [
      `Tip amount: ${formatNumber(bill)} × (${formatNumber(tip)} ÷ 100) = ${formatNumber(tipAmount)}`,
      `Total bill: ${formatNumber(bill)} + ${formatNumber(tipAmount)} = ${formatNumber(totalBill)}`,
      ...(split > 1
        ? [
            `Split ${split} ways: ${formatNumber(totalBill)} ÷ ${split} = ${formatNumber(perPersonTotal)} per person`,
            `Per-person tip: ${formatNumber(tipAmount)} ÷ ${split} = ${formatNumber(perPersonTip)}`,
          ]
        : []),
      `Answer: Tip = ${formatNumber(tipAmount)}, Total = ${formatNumber(totalBill)}`,
    ],
  }
}

/**
 * 7. Tax — tax amount and total price
 *    taxAmount = priceBeforeTax × (taxRate / 100)
 */
export function calculateTax(priceBeforeTax, taxRate) {
  const price = Number(priceBeforeTax)
  const rate = Number(taxRate)
  const taxAmount = price * (rate / 100)
  const totalPrice = price + taxAmount

  return {
    result: totalPrice,
    taxAmount,
    totalPrice,
    formula: `Tax = ${formatNumber(price)} × (${formatNumber(rate)} ÷ 100)`,
    steps: [
      `Tax amount: ${formatNumber(price)} × (${formatNumber(rate)} ÷ 100) = ${formatNumber(taxAmount)}`,
      `Total price: ${formatNumber(price)} + ${formatNumber(taxAmount)} = ${formatNumber(totalPrice)}`,
      `Answer: Tax = ${formatNumber(taxAmount)}, Total = ${formatNumber(totalPrice)}`,
    ],
  }
}

/**
 * 8. Profit margin and markup
 *    Margin = ((revenue - cost) / revenue) × 100
 *    Markup = ((revenue - cost) / cost)   × 100
 */
export function calculateMargin(revenue, cost) {
  const rev = Number(revenue)
  const c = Number(cost)
  const grossProfit = rev - c
  const profitMargin = (grossProfit / rev) * 100
  const markup = (grossProfit / c) * 100

  return {
    result: profitMargin,
    grossProfit,
    profitMargin,
    markup,
    formula: `Margin = ((${formatNumber(rev)} − ${formatNumber(c)}) ÷ ${formatNumber(rev)}) × 100\nMarkup = ((${formatNumber(rev)} − ${formatNumber(c)}) ÷ ${formatNumber(c)}) × 100`,
    explanation: `Selling at ${formatNumber(rev)} with a cost of ${formatNumber(c)} gives a ${formatNumber(profitMargin)}% margin and a ${formatNumber(markup)}% markup.`,
    steps: [
      `Gross profit: ${formatNumber(rev)} − ${formatNumber(c)} = ${formatNumber(grossProfit)}`,
      `Profit margin (profit ÷ revenue): ${formatNumber(grossProfit)} ÷ ${formatNumber(rev)} × 100 = ${formatNumber(profitMargin)}%`,
      `Markup (profit ÷ cost): ${formatNumber(grossProfit)} ÷ ${formatNumber(c)} × 100 = ${formatNumber(markup)}%`,
      `Answer: Margin = ${formatNumber(profitMargin)}%, Markup = ${formatNumber(markup)}%`,
    ],
  }
}

// ─── Grade lookup table ───────────────────────────────────────────────────────

const GRADE_SCALE = [
  { min: 97, letter: 'A+', gpa: 4.0, description: 'Excellent' },
  { min: 93, letter: 'A',  gpa: 4.0, description: 'Excellent' },
  { min: 90, letter: 'A−', gpa: 3.7, description: 'Excellent' },
  { min: 87, letter: 'B+', gpa: 3.3, description: 'Good' },
  { min: 83, letter: 'B',  gpa: 3.0, description: 'Good' },
  { min: 80, letter: 'B−', gpa: 2.7, description: 'Good' },
  { min: 77, letter: 'C+', gpa: 2.3, description: 'Satisfactory' },
  { min: 73, letter: 'C',  gpa: 2.0, description: 'Satisfactory' },
  { min: 70, letter: 'C−', gpa: 1.7, description: 'Satisfactory' },
  { min: 67, letter: 'D+', gpa: 1.3, description: 'Passing' },
  { min: 63, letter: 'D',  gpa: 1.0, description: 'Passing' },
  { min: 60, letter: 'D−', gpa: 0.7, description: 'Passing' },
  { min: 0,  letter: 'F',  gpa: 0.0, description: 'Failing' },
]

/**
 * 9. Grade percentage, letter grade, and GPA equivalent
 *    percentage = (score / total) × 100
 */
export function calculateGrade(score, total) {
  const s = Number(score)
  const t = Number(total)
  const ratio = s / t
  const percentage = ratio * 100
  const grade = GRADE_SCALE.find((g) => percentage >= g.min) ?? GRADE_SCALE[GRADE_SCALE.length - 1]

  return {
    result: percentage,
    percentage,
    letterGrade: grade.letter,
    gpa: grade.gpa,
    gradeDescription: grade.description,
    formula: `(${formatNumber(s)} ÷ ${formatNumber(t)}) × 100`,
    steps: [
      `Divide score by total: ${formatNumber(s)} ÷ ${formatNumber(t)} = ${formatNumber(ratio)}`,
      `Multiply by 100: ${formatNumber(ratio)} × 100 = ${formatNumber(percentage)}%`,
      `Letter grade: ${grade.letter} (${grade.description})`,
      `GPA equivalent: ${grade.gpa}`,
    ],
  }
}

/**
 * 10. Ratio to percentage
 *     percentage = (part / whole) × 100
 */
export function calculateRatioToPercent(part, whole) {
  const p = Number(part)
  const w = Number(whole)
  const ratio = p / w
  const percentage = ratio * 100

  return {
    result: percentage,
    percentage,
    ratio: `${formatNumber(p)}:${formatNumber(w)}`,
    formula: `(${formatNumber(p)} ÷ ${formatNumber(w)}) × 100`,
    steps: [
      `Divide the part by the whole: ${formatNumber(p)} ÷ ${formatNumber(w)} = ${formatNumber(ratio)}`,
      `Multiply by 100: ${formatNumber(ratio)} × 100 = ${formatNumber(percentage)}%`,
      `Answer: ${formatNumber(percentage)}%`,
    ],
  }
}
