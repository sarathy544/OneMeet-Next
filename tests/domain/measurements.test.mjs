import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLengthMm } from '../../packages/domain/src/measurements.mjs';

test('parses supported units into millimetres', () => {
  assert.equal(parseLengthMm('12.5 mm').valueMm, 12.5);
  assert.equal(parseLengthMm('12,5 mm').valueMm, 12.5);
  assert.equal(parseLengthMm('2 cm').valueMm, 20);
  assert.equal(parseLengthMm('1 in').valueMm, 25.4);
  assert.equal(parseLengthMm('72 pt').valueMm, 25.4);
});

test('uses the configured default unit for bare values', () => {
  assert.equal(parseLengthMm('25.4').valueMm, 25.4);
  assert.equal(parseLengthMm('1', { defaultUnit: 'in' }).valueMm, 25.4);
});

test('rejects empty, ambiguous, malformed and out-of-range values', () => {
  for (const value of ['', '   ', '1,2.3 mm', '1e3 mm', '1 px', '0 mm', '-2 mm', '1001 mm']) {
    assert.equal(parseLengthMm(value).ok, false, String(value));
  }
});

test('rejects non-finite values and invalid limits', () => {
  assert.equal(parseLengthMm(Number.NaN).code, 'not-finite');
  assert.equal(parseLengthMm('10', { minMm: 20, maxMm: 10 }).code, 'invalid-limits');
});
