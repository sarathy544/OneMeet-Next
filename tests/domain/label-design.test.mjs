import test from 'node:test';
import assert from 'node:assert/strict';
import { createLabelDesign } from '../../packages/domain/src/label-design.mjs';

test('creates a canonical label design using millimetres', () => {
  const result = createLabelDesign({
    id: 'design_001',
    name: ' Product Label ',
    width: '50 mm',
    height: '30 mm'
  });

  assert.equal(result.ok, true);
  assert.equal(result.value.name, 'Product Label');
  assert.equal(result.value.widthMm, 50);
  assert.equal(result.value.heightMm, 30);
  assert.equal(result.value.schemaVersion, 1);
  assert.deepEqual(result.value.items, []);
});

test('collects validation errors without creating a partial design', () => {
  const result = createLabelDesign({
    id: '../bad',
    name: ' ',
    width: '0 mm',
    height: 'not a measurement'
  });

  assert.equal(result.ok, false);
  assert.deepEqual(
    result.errors.map((error) => error.field),
    ['id', 'name', 'width', 'height']
  );
});

test('rejects non-object input', () => {
  assert.equal(createLabelDesign(null).errors[0].code, 'invalid-object');
});
