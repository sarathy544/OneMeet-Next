// @ts-check

import { parseLengthMm } from './measurements.mjs';

const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{2,63}$/;
const MAX_NAME_LENGTH = 120;

/**
 * @typedef {object} LabelDesign
 * @property {string} id
 * @property {string} name
 * @property {number} widthMm
 * @property {number} heightMm
 * @property {1} schemaVersion
 * @property {readonly unknown[]} items
 */

/**
 * @param {unknown} input
 * @returns {{ ok: true, value: LabelDesign } | { ok: false, errors: Array<{ field: string, code: string, message: string }> }}
 */
export function createLabelDesign(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      ok: false,
      errors: [{ field: 'design', code: 'invalid-object', message: 'Label design must be an object.' }]
    };
  }

  const value = /** @type {Record<string, unknown>} */ (input);
  const errors = [];

  const id = typeof value.id === 'string' ? value.id.trim() : '';
  if (!ID_PATTERN.test(id)) {
    errors.push({ field: 'id', code: 'invalid-id', message: 'Design ID must be 3–64 safe characters.' });
  }

  const name = typeof value.name === 'string' ? value.name.trim() : '';
  if (!name) {
    errors.push({ field: 'name', code: 'required', message: 'Enter a design name.' });
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.push({ field: 'name', code: 'too-long', message: `Design name cannot exceed ${MAX_NAME_LENGTH} characters.` });
  }

  const widthInput = typeof value.width === 'string' || typeof value.width === 'number' ? value.width : Number.NaN;
  const width = parseLengthMm(widthInput, { minMm: 1, maxMm: 1000 });
  if (!width.ok) {
    errors.push({ field: 'width', code: width.code, message: width.message });
  }

  const heightInput = typeof value.height === 'string' || typeof value.height === 'number' ? value.height : Number.NaN;
  const height = parseLengthMm(heightInput, { minMm: 1, maxMm: 1000 });
  if (!height.ok) {
    errors.push({ field: 'height', code: height.code, message: height.message });
  }

  if (errors.length > 0 || !width.ok || !height.ok) return { ok: false, errors };

  return {
    ok: true,
    value: Object.freeze({
      id,
      name,
      widthMm: width.valueMm,
      heightMm: height.valueMm,
      schemaVersion: 1,
      items: Object.freeze([])
    })
  };
}
