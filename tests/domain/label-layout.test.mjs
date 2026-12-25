import test from 'node:test';
import assert from 'node:assert/strict';
import { labelSizeToDots, millimetresToDots, findOutOfBoundsItems } from '../../packages/domain/src/label-layout.mjs';

test('converts physical millimetres to printer dots at the output boundary', () => {
  assert.equal(millimetresToDots(25.4, 203), 203);
  assert.equal(millimetresToDots(25.4, 300), 300);
  assert.deepEqual(labelSizeToDots(50, 30, 203), {
    widthDots: 400,
    heightDots: 240,
    dpi: 203
  });
});

test('rejects invalid physical dimensions and DPI', () => {
  assert.throws(() => millimetresToDots(0, 203), RangeError);
  assert.throws(() => millimetresToDots(10, 0), RangeError);
  assert.throws(() => millimetresToDots(10, 203.5), RangeError);
});

test('finds items outside the label without changing their geometry', () => {
  const design = {
    widthMm: 50,
    heightMm: 30,
    items: [
      { id: 'inside', xMm: 2, yMm: 2, widthMm: 10, heightMm: 10 },
      { id: 'outside', xMm: 45, yMm: 2, widthMm: 10, heightMm: 10 }
    ]
  };

  const findings = findOutOfBoundsItems(design);
  assert.deepEqual(findings.map((finding) => finding.itemId), ['outside']);
  assert.equal(design.items[1].xMm, 45);
});

test('reports malformed null items instead of throwing', () => {
  const findings = findOutOfBoundsItems({ widthMm: 50, heightMm: 30, items: [null] });
  assert.equal(findings[0].code, 'geometry.invalid');
});

test('reports invalid item geometry as a finding', () => {
  const findings = findOutOfBoundsItems({
    widthMm: 50,
    heightMm: 30,
    items: [{ id: 'broken', xMm: Number.NaN, yMm: 0, widthMm: 2, heightMm: 2 }]
  });
  assert.equal(findings[0].code, 'geometry.invalid');
});
