import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { resolveAssetPath, resolveApplicationAssetPath } = require('../../apps/desktop/src/security/asset-path.cjs');
const root = path.resolve('/tmp/onemeet-renderer');

test('resolves a renderer asset inside the allowed root', () => {
  const result = resolveAssetPath(root, '/index.html');
  assert.equal(result.ok, true);
  assert.equal(result.filePath, path.join(root, 'index.html'));
});

test('rejects traversal and encoded traversal', () => {
  assert.equal(resolveAssetPath(root, '/../secret.txt').ok, false);
  assert.equal(resolveAssetPath(root, '/..%2fsecret.txt').ok, false);
  assert.equal(resolveAssetPath(root, '/nested/%2e%2e/%2e%2e/secret.txt').ok, false);
});

test('rejects malformed encoding, NUL and Windows path separators', () => {
  assert.equal(resolveAssetPath(root, '/bad%ZZ').ok, false);
  assert.equal(resolveAssetPath(root, '/bad%00name').ok, false);
  assert.equal(resolveAssetPath(root, '/..%5csecret.txt').ok, false);
});

test('rejects the renderer root itself', () => {
  assert.equal(resolveAssetPath(root, '/').ok, false);
});

test('resolves only explicitly allowlisted application module roots', () => {
  const appRoot = path.resolve('/tmp/onemeet-app');
  const domain = resolveApplicationAssetPath(appRoot, '/packages/domain/src/label-design.mjs');
  const application = resolveApplicationAssetPath(appRoot, '/packages/application/src/create-label-design.mjs');
  const persistence = resolveApplicationAssetPath(appRoot, '/adapters/persistence/indexeddb/design-repository.mjs');

  assert.equal(domain.ok, true);
  assert.equal(domain.filePath, path.join(appRoot, 'packages/domain/src/label-design.mjs'));
  assert.equal(application.ok, true);
  assert.equal(persistence.ok, true);
});

test('rejects traversal out of an allowlisted module root', () => {
  const appRoot = path.resolve('/tmp/onemeet-app');
  const result = resolveApplicationAssetPath(appRoot, '/packages/domain/src/../../../../package.json');
  assert.equal(result.ok, false);
});
