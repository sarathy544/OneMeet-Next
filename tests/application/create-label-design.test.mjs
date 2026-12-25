import test from 'node:test';
import assert from 'node:assert/strict';
import { createDesign } from '../../packages/application/src/create-label-design.mjs';

function validInput() {
  return { id: 'design_002', name: 'Shipping label', width: '100 mm', height: '50 mm' };
}

test('creates and persists a valid design through the repository port', async () => {
  const saved = [];
  const repository = {
    async findById() { return null; },
    async save(design) { saved.push(design); }
  };

  const result = await createDesign({ input: validInput(), designRepository: repository });
  assert.equal(result.ok, true);
  assert.equal(saved.length, 1);
  assert.equal(saved[0].id, 'design_002');
});

test('does not overwrite an existing design ID', async () => {
  let saveCalled = false;
  const repository = {
    async findById() { return { id: 'design_002' }; },
    async save() { saveCalled = true; }
  };

  const result = await createDesign({ input: validInput(), designRepository: repository });
  assert.equal(result.code, 'duplicate-id');
  assert.equal(saveCalled, false);
});

test('does not call persistence when input validation fails', async () => {
  let saveCalled = false;
  const repository = {
    async findById() { return null; },
    async save() { saveCalled = true; }
  };

  const result = await createDesign({
    input: { id: 'x', name: '', width: 0, height: 0 },
    designRepository: repository
  });
  assert.equal(result.code, 'validation-failed');
  assert.equal(saveCalled, false);
});

test('returns a safe repository failure result', async () => {
  const repository = {
    async findById() { throw new Error('database path or stack must not escape'); },
    async save() { throw new Error('not reached'); }
  };

  const result = await createDesign({ input: validInput(), designRepository: repository });
  assert.equal(result.code, 'repository-failed');
  assert.equal(JSON.stringify(result).includes('database path'), false);
});

test('maps a persistence duplicate conflict to the domain result', async () => {
  const repository = {
    async findById() { return null; },
    async save() {
      const error = new Error('internal database detail');
      error.code = 'duplicate-id';
      throw error;
    }
  };

  const result = await createDesign({ input: validInput(), designRepository: repository });
  assert.equal(result.code, 'duplicate-id');
  assert.equal(JSON.stringify(result).includes('internal database detail'), false);
});
