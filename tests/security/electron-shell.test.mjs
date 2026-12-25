import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const mainPath = path.join(root, 'apps/desktop/src/main.cjs');
const preloadPath = path.join(root, 'apps/desktop/src/preload.cjs');
const smokePath = path.join(root, 'scripts/smoke-electron.mjs');
const ipcGuardPath = path.join(root, 'apps/desktop/src/security/ipc-guard.cjs');
const main = fs.readFileSync(mainPath, 'utf8');
const preload = fs.readFileSync(preloadPath, 'utf8');
const ipcGuard = fs.readFileSync(ipcGuardPath, 'utf8');

test('Electron main and preload have valid JavaScript syntax', () => {
  for (const file of [mainPath, preloadPath, smokePath, ipcGuardPath]) {
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  }
});

test('renderer is isolated from Node and unrestricted Electron APIs', () => {
  assert.match(main, /nodeIntegration:\s*false/);
  assert.match(main, /contextIsolation:\s*true/);
  assert.match(main, /sandbox:\s*true/);
  assert.match(main, /webSecurity:\s*true/);
  assert.match(main, /webviewTag:\s*false/);
  assert.match(main, /will-redirect/);
  assert.match(main, /setWindowOpenHandler\(\(\) => \(\{ action: 'deny' \}\)\)/);
  assert.match(main, /setPermissionRequestHandler[\s\S]*callback\(false\)/);
  assert.match(main, /setPermissionCheckHandler\(\(\) => false\)/);
});

test('renderer receives a narrow allow-listed preload API', () => {
  assert.match(preload, /contextBridge\.exposeInMainWorld\('oneMeet', api\)/);
  assert.match(preload, /getVersion:\s*\(\) => ipcRenderer\.invoke\('app:get-version'\)/);
  assert.doesNotMatch(preload, /ipcRenderer\.(send|on|once)\s*\(/);
  assert.doesNotMatch(preload, /invoke:\s*\(/);
});

test('CSP disallows remote connections, plugins and unsafe evaluation', () => {
  assert.match(main, /default-src 'self'/);
  assert.match(main, /connect-src 'none'/);
  assert.match(main, /object-src 'none'/);
  assert.match(main, /script-src 'self'/);
  assert.doesNotMatch(main, /unsafe-eval|unsafe-inline/);
});

test('IPC validates the exact main frame and trusted app origin', () => {
  assert.match(main, /isAuthorizedMainFrameSender\(event, window\)/);
  assert.match(ipcGuard, /event\.sender === window\.webContents/);
  assert.match(ipcGuard, /frame === window\.webContents\.mainFrame/);
  assert.match(ipcGuard, /isTrustedAppUrl\(frame\.url\)/);
});
