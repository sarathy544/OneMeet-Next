// @ts-check

const UNIT_TO_MM = Object.freeze({
  mm: 1,
  cm: 10,
  in: 25.4,
  pt: 25.4 / 72
});

const LENGTH_PATTERN = /^([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*(mm|cm|in|pt)?$/i;

/**
 * Parse a user-entered physical length into canonical millimetres.
 * Decimal comma and decimal point are accepted; thousands separators and
 * scientific notation are intentionally not accepted in UI measurement fields.
 *
 * @param {string | number} input
 * @param {{ minMm?: number, maxMm?: number, defaultUnit?: keyof typeof UNIT_TO_MM }} [options]
 * @returns {{ ok: true, valueMm: number, unit: string } | { ok: false, code: string, message: string }}
 */
export function parseLengthMm(input, options = {}) {
  const minMm = options.minMm ?? 0.1;
  const maxMm = options.maxMm ?? 1000;
  const defaultUnit = options.defaultUnit ?? 'mm';

  if (!Number.isFinite(minMm) || !Number.isFinite(maxMm) || minMm > maxMm) {
    return { ok: false, code: 'invalid-limits', message: 'Measurement limits are invalid.' };
  }
  if (!Object.hasOwn(UNIT_TO_MM, defaultUnit)) {
    return { ok: false, code: 'invalid-default-unit', message: 'The default unit is not supported.' };
  }

  /** @type {string} */\n  let numericText;\n  /** @type {keyof typeof UNIT_TO_MM} */\n  let unit = defaultUnit;

  if (typeof input === 'number') {
    if (!Number.isFinite(input)) {
      return { ok: false, code: 'not-finite', message: 'Enter a finite measurement.' };
    }
    numericText = String(input);
  } else if (typeof input === 'string') {
    const text = input.trim();
    if (!text) {
      return { ok: false, code: 'empty', message: 'Enter a measurement.' };
    }
    const match = LENGTH_PATTERN.exec(text);
    if (!match) {
      return { ok: false, code: 'invalid-format', message: 'Use a number with mm, cm, in or pt.' };
    }
    numericText = match[1] ?? '';\n    unit = /** @type {keyof typeof UNIT_TO_MM} */ ((match[2] || defaultUnit).toLowerCase());
  } else {
    return { ok: false, code: 'invalid-type', message: 'Measurement must be text or a number.' };
  }

  if (numericText.includes('.') && numericText.includes(',')) {
    return { ok: false, code: 'ambiguous-decimal', message: 'Use either a decimal point or a decimal comma.' };
  }

  const numericValue = Number(numericText.replace(',', '.'));
  if (!Number.isFinite(numericValue)) {
    return { ok: false, code: 'not-finite', message: 'Enter a finite measurement.' };
  }

  const valueMm = numericValue * UNIT_TO_MM[unit];
  if (!Number.isFinite(valueMm) || valueMm < minMm || valueMm > maxMm) {
    return {
      ok: false,
      code: 'out-of-range',
      message: `Measurement must be between ${minMm} mm and ${maxMm} mm.`
    };
  }

  return { ok: true, valueMm, unit };
}
