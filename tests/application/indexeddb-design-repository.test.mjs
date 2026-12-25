import test from 'node:test';
import assert from 'node:assert/strict';
import { IndexedDbDesignRepository, PersistenceError } from '../../adapters/persistence/indexeddb/design-repository.mjs';
import { createLabelDesign } from '../../packages/domain/src/label-design.mjs';
import { FakeIndexedDB } from '../support/fake-indexeddb.mjs';

function makeDesign(id = 'design_100') {
  const result = createLabelDesign({
    id,
    name: 'Thermal label',
    width: '50 mm',
    height: '30 mm'
  });
  assert.equal(result.ok, true);
  return result.value;
}

test('creates the versioned store and round-trips a label design', async () => {
  const factory = new FakeIndexedDB();
  const repository = new IndexedDbDesignRepository({
    indexedDBFactory: factory,
    databaseName: 'round-trip-test'
  });

  const design = makeDesign();
  await repository.save(design);
  const loaded = await repository.findById(design.id);

  assert.deepEqual(loaded, design);
  assert.equal(factory.databases.get('round-trip-test').version, 1);
  assert.equal(factory.databases.get('round-trip-test').objectStoreNames.contains('designs'), true);
});

test('returns null when a design does not exist', async () => {
  const repository = new IndexedDbDesignRepository({
    indexedDBFactory: new FakeIndexedDB(),
    databaseName: 'missing-test'
  });

  assert.equal(await repository.findById('design_missing'), null);
});

test('add-only save refuses duplicate IDs rather than overwriting', async () => {
  const repository = new IndexedDbDesignRepository({
    indexedDBFactory: new FakeIndexedDB(),
    databaseName: 'duplicate-test'
  });
  const design = makeDesign('design_duplicate');

  await repository.save(design);
  await assert.rejects(
    repository.save(design),
    (error) => error instanceof PersistenceError && error.code === 'duplicate-id'
  );
  assert.deepEqual(await repository.findById(design.id), design);
});

test('rejects unsupported stored schema instead of silently migrating it', async () => {
  const factory = new FakeIndexedDB();
  const repository = new IndexedDbDesignRepository({
    indexedDBFactory: factory,
    databaseName: 'schema-test'
  });
  await repository.open();
  factory.databases.get('schema-test').stores.get('designs').records.set('design_old', {
    schemaVersion: 99,
    id: 'design_old',
    name: 'Old schema',
    widthMm: 50,
    heightMm: 30,
    items: []
  });

  await assert.rejects(
    repository.findById('design_old'),
    (error) => error instanceof PersistenceError && error.code === 'unsupported-schema'
  );
});

test('does not save unsupported item data in the initial adapter version', async () => {
  const repository = new IndexedDbDesignRepository({
    indexedDBFactory: new FakeIndexedDB(),
    databaseName: 'items-test'
  });
  const design = { ...makeDesign('design_items'), items: [{ id: 'item_1' }] };

  await assert.rejects(
    repository.save(design),
    (error) => error instanceof PersistenceError && error.code === 'unsupported-content'
  );
});

test('fails clearly when IndexedDB is unavailable', () => {
  assert.throws(
    () => new IndexedDbDesignRepository({ indexedDBFactory: null }),
    (error) => error instanceof PersistenceError && error.code === 'unavailable'
  );
});

test('rejects a blocked schema upgrade and closes a late connection', async () => {
  let closed = false;
  const database = { close() { closed = true; } };
  const blockedFactory = {
    open() {
      const request = { result: database, onupgradeneeded: null, onerror: null, onblocked: null, onsuccess: null };
      queueMicrotask(() => {
        request.onblocked?.();
        request.onsuccess?.();
      });
      return request;
    }
  };
  const repository = new IndexedDbDesignRepository({ indexedDBFactory: blockedFactory });

  await assert.rejects(
    repository.open(),
    (error) => error instanceof PersistenceError && error.code === 'upgrade-blocked'
  );
  assert.equal(closed, true);
});

test('rejects an empty database name', () => {
  assert.throws(
    () => new IndexedDbDesignRepository({
      indexedDBFactory: new FakeIndexedDB(),
      databaseName: ' '
    }),
    (error) => error instanceof PersistenceError && error.code === 'invalid-database-name'
  );
});

test('lists saved designs in the repository', async () => {
  const repository = new IndexedDbDesignRepository({
    indexedDBFactory: new FakeIndexedDB(),
    databaseName: 'list-test'
  });
  await repository.save(makeDesign('design_list_a'));
  await repository.save(makeDesign('design_list_b'));

  const designs = await repository.list();
  assert.deepEqual(designs.map((design) => design.id), ['design_list_a', 'design_list_b']);
});
