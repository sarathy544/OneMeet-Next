// @ts-check

/**
 * Convert a physical millimetre value to printer dots at the requested DPI.
 * Rounding is performed only at this output boundary.
 *
 * @param {number} millimetres
 * @param {number} dpi
 * @returns {number}
 */
export function millimetresToDots(millimetres, dpi) {
  if (!Number.isFinite(millimetres) || millimetres <= 0) {
    throw new RangeError('Millimetres must be a positive finite number.');
  }
  if (!Number.isInteger(dpi) || dpi < 72 || dpi > 2400) {
    throw new RangeError('DPI must be an integer between 72 and 2400.');
  }
  return Math.round((millimetres / 25.4) * dpi);
}

/**
 * @param {number} widthMm
 * @param {number} heightMm
 * @param {number} dpi
 */
export function labelSizeToDots(widthMm, heightMm, dpi) {
  return Object.freeze({
    widthDots: millimetresToDots(widthMm, dpi),
    heightDots: millimetresToDots(heightMm, dpi),
    dpi
  });
}

/**
 * Return deterministic findings for items outside the label's physical bounds.
 * Rotation-aware bounds will be added with the canonical editor geometry engine.
 *
 * @param {{ widthMm: number, heightMm: number, items: Array<{ id: string, xMm: number, yMm: number, widthMm: number, heightMm: number }> }} design
 * @returns {Array<{ code: string, itemId: string, message: string }>}
 */
export function findOutOfBoundsItems(design) {
  if (
    !design
    || !Number.isFinite(design.widthMm)
    || !Number.isFinite(design.heightMm)
    || design.widthMm <= 0
    || design.heightMm <= 0
    || !Array.isArray(design.items)
  ) {
    throw new TypeError('A valid design with dimensions and an item array is required.');
  }

  const findings = [];
  for (const item of design.items) {
    if (!item || typeof item !== 'object') {
      findings.push({ code: 'geometry.invalid', itemId: 'unknown', message: 'This item has invalid geometry.' });
      continue;
    }
    const values = [item.xMm, item.yMm, item.widthMm, item.heightMm];
    if (!item.id || values.some((value) => !Number.isFinite(value)) || item.widthMm <= 0 || item.heightMm <= 0) {
      findings.push({
        code: 'geometry.invalid',
        itemId: item.id || 'unknown',
        message: 'This item has invalid geometry.'
      });
      continue;
    }

    const right = item.xMm + item.widthMm;
    const bottom = item.yMm + item.heightMm;
    if (item.xMm < 0 || item.yMm < 0 || right > design.widthMm || bottom > design.heightMm) {
      findings.push({
        code: 'item.outside',
        itemId: item.id,
        message: 'This item extends outside the label boundary.'
      });
    }
  }
  return findings;
}
