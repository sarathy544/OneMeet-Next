import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { isTrustedAppUrl, isAuthorizedMainFrameSender } = require('../../apps/desktop/src/security/ipc-guard.cjs');

function fixture() {
  const mainFrame = { url: 'app://bundle/index.html' };
  const webContents = { mainFrame };
  return {
    window: { webContents },
    event: { sender: webContents, senderFrame: mainFrame }
  };
}

test('accepts only the exact trusted app origin', () => {
  assert.equal(isTrustedAppUrl('app://bundle/index.html'), true);
  assert.equal(isTrustedAppUrl('https://bundle/index.html'), false);
  assert.equal(isTrustedAppUrl('app://untrusted/index.html'), false);
  assert.equal(isTrustedAppUrl('app://bundle:1234/index.html'), false);
  assert.equal(isTrustedAppUrl('not a URL'), false);
});

test('accepts the exact BrowserWindow main frame', () => {
  const { event, window } = fixture();
  assert.equal(isAuthorizedMainFrameSender(event, window), true);
});

test('rejects a different webContents sender', () => {
  const { event, window } = fixture();
  assert.equal(isAuthorizedMainFrameSender({ ...event, sender: {} }, window), false);
});

test('rejects missing frames and subframes', () => {
  const { event, window } = fixture();
  assert.equal(isAuthorizedMainFrameSender({ sender: event.sender, senderFrame: null }, window), false);
  assert.equal(isAuthorizedMainFrameSender({
    sender: event.sender,
    senderFrame: { url: 'app://bundle/iframe.html' }
  }, window), false);
});

test('rejects frames at untrusted origins', () => {
  const { event, window } = fixture();
  assert.equal(isAuthorizedMainFrameSender({
    sender: event.sender,
    senderFrame: { url: 'https://example.com/' }
  }, window), false);
});
