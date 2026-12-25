import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const electronExecutable = require('electron');
const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const debuggingPort = 9222;
const debuggingUrl = `http://127.0.0.1:${debuggingPort}/json/list`;

const child = spawn(
  electronExecutable,
  ['.', '--headless', '--disable-gpu', `--remote-debugging-port=${debuggingPort}`],
  {
    cwd: repositoryRoot,
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe']
  }
);

let childOutput = '';
let childSpawnError = null;
child.on('error', (error) => { childSpawnError = error; });
child.stdout.setEncoding('utf8');
child.stderr.setEncoding('utf8');
child.stdout.on('data', (chunk) => { childOutput += chunk; });
child.stderr.on('data', (chunk) => { childOutput += chunk; });

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function waitForPageTarget() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (childSpawnError) throw childSpawnError;
    if (child.exitCode !== null) {
      throw new Error(`Electron exited before opening a page.\n${childOutput}`);
    }
    try {
      const response = await fetch(debuggingUrl);
      if (response.ok) {
        const targets = await response.json();
        const page = targets.find((target) => target.type === 'page' && target.url.startsWith('app://bundle/'));
        if (page?.webSocketDebuggerUrl) return page;
      }
    } catch {
      // The debugging endpoint is not ready yet.
    }
    await delay(250);
  }
  throw new Error(`Timed out waiting for Electron renderer.\n${childOutput}`);
}

function connectDebugger(webSocketUrl) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(webSocketUrl);
    const pending = new Map();
    let nextId = 0;

    socket.addEventListener('open', () => {
      resolve({
        socket,
        send(method, params = {}) {
          const id = ++nextId;
          return new Promise((resolveCommand, rejectCommand) => {
            pending.set(id, { resolve: resolveCommand, reject: rejectCommand });
            socket.send(JSON.stringify({ id, method, params }));
          });
        }
      });
    }, { once: true });

    socket.addEventListener('message', (event) => {
      let message;
      try {
        message = JSON.parse(String(event.data));
      } catch {
        return;
      }
      if (!message.id || !pending.has(message.id)) return;
      const command = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) command.reject(new Error(message.error.message || 'DevTools command failed.'));
      else command.resolve(message.result);
    });

    socket.addEventListener('error', () => reject(new Error('Unable to connect to Electron DevTools.')), { once: true });
    socket.addEventListener('close', () => {
      for (const command of pending.values()) command.reject(new Error('Electron DevTools connection closed.'));
      pending.clear();
    });
  });
}

let debuggerConnection;
try {
  const page = await waitForPageTarget();
  debuggerConnection = await connectDebugger(page.webSocketDebuggerUrl);
  await debuggerConnection.send('Runtime.enable');
  await debuggerConnection.send('Page.enable');

  async function evaluate(expression) {
    const response = await debuggerConnection.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (response.exceptionDetails) throw new Error('Renderer evaluation failed.');
    return response.result?.value;
  }

  let state = null;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      state = await evaluate(`(async () => ({
        title: document.title,
        version: await window.oneMeet.app.getVersion(),
        status: document.getElementById('runtime-status')?.textContent
      }))()`);
      if (state?.title === 'OneMeet Next' && state?.version && state?.status === 'Secure desktop shell ready') break;
    } catch {
      // The renderer/preload bridge may still be initialising.
    }
    await delay(250);
  }

  assert.equal(state?.title, 'OneMeet Next', 'Renderer document title should load.');
  assert.equal(state?.version, '0.1.0', 'Preload IPC should return the app version.');
  assert.equal(state?.status, 'Secure desktop shell ready', 'Renderer should complete the preload IPC handshake.');

  const smokeName = await evaluate(`(() => {
    const name = 'OneMeet CI Smoke Label';
    const form = document.getElementById('design-form');
    if (!form) throw new Error('Design form is missing.');
    document.getElementById('design-name').value = name;
    document.getElementById('design-width').value = '50 mm';
    document.getElementById('design-height').value = '30 mm';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    return name;
  })()`);

  let savedState = null;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      savedState = await evaluate(`(() => ({
        status: document.getElementById('design-status')?.textContent,
        items: [...document.querySelectorAll('#design-list li')].map((item) => item.textContent)
      }))()`);
      if (savedState?.items?.some((item) => item.includes(${JSON.stringify(smokeName)}))) break;
    } catch {
      // Wait for the IndexedDB write and list refresh.
    }
    await delay(250);
  }
  assert.ok(savedState?.items?.some((item) => item.includes(smokeName)), 'A newly created design should be listed.');

  await debuggerConnection.send('Page.reload', { ignoreCache: true });
  let persistedState = null;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      persistedState = await evaluate(`(() => ({
        status: document.getElementById('design-status')?.textContent,
        items: [...document.querySelectorAll('#design-list li')].map((item) => item.textContent)
      }))()`);
      if (persistedState?.items?.some((item) => item.includes(${JSON.stringify(smokeName)}))) break;
    } catch {
      // The new document may still be loading.
    }
    await delay(250);
  }
  assert.ok(
    persistedState?.items?.some((item) => item.includes(smokeName)),
    'The design should remain available after a renderer reload.'
  );
  process.stdout.write('PASS: Electron renderer, preload IPC, IndexedDB create/list and reload persistence are working.' + String.fromCharCode(10));
} finally {
  if (debuggerConnection?.socket.readyState === WebSocket.OPEN) debuggerConnection.socket.close();
  if (child.exitCode === null) child.kill();
}
