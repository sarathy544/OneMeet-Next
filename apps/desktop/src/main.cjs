'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { app, BrowserWindow, ipcMain, protocol, session } = require('electron');
const { resolveAssetPath, isPathInsideRoot } = require('./security/asset-path.cjs');

const APP_SCHEME = 'app';
const APP_HOST = 'bundle';
const APP_ORIGIN = `${APP_SCHEME}://${APP_HOST}`;
const APP_ENTRY = `${APP_ORIGIN}/index.html`;
const IPC_CHANNELS = Object.freeze({
  getVersion: 'app:get-version'
});

protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: false,
      stream: true
    }
  }
]);

const hasSingleInstanceLock = app.requestSingleInstanceLock();
if (!hasSingleInstanceLock) {
  app.quit();
}

let mainWindow = null;

function isTrustedAppUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    return url.protocol === `${APP_SCHEME}:`
      && url.hostname === APP_HOST
      && url.username === ''
      && url.password === ''
      && url.port === '';
  } catch {
    return false;
  }
}

function contentTypeFor(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2'
  };
  return types[extension] || 'application/octet-stream';
}

function securityHeaders(contentType) {
  return {
    'Content-Type': contentType,
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self'",
      "img-src 'self' data:",
      "font-src 'self' data:",
      "connect-src 'none'",
      "object-src 'none'",
      "base-uri 'none'",
      "frame-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'"
    ].join('; '),
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), usb=(), serial=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cache-Control': 'no-store'
  };
}

async function serveRendererAsset(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405 });
  }

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  if (!isTrustedAppUrl(url.href)) {
    return new Response('Forbidden', { status: 403 });
  }

  const rendererRoot = path.resolve(app.getAppPath(), 'apps', 'desktop', 'src', 'renderer');
  const resolved = resolveAssetPath(rendererRoot, url.pathname);
  if (!resolved.ok) {
    const status = resolved.code === 'path-outside-root' ? 403 : 400;
    return new Response(status === 403 ? 'Forbidden' : 'Bad request', { status });
  }

  try {
    const realRoot = await fs.realpath(rendererRoot);
    const realFile = await fs.realpath(resolved.filePath);
    if (!isPathInsideRoot(realRoot, realFile)) {
      return new Response('Forbidden', { status: 403 });
    }
    const file = await fs.readFile(realFile);
    const headers = securityHeaders(contentTypeFor(realFile));
    return new Response(request.method === 'HEAD' ? null : file, {
      status: 200,
      headers
    });
  } catch (error) {
    if (error && (error.code === 'ENOENT' || error.code === 'EISDIR')) {
      return new Response('Not found', { status: 404 });
    }
    return new Response('Unable to read application asset', { status: 500 });
  }
}

function installPermissionPolicy() {
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false);
  });

  session.defaultSession.setPermissionCheckHandler(() => false);
}

function installIpcHandlers(window) {
  ipcMain.removeHandler(IPC_CHANNELS.getVersion);
  ipcMain.handle(IPC_CHANNELS.getVersion, (event) => {
    const frame = event.senderFrame;
    if (
      event.sender !== window.webContents
      || !frame
      || frame !== window.webContents.mainFrame
      || !isTrustedAppUrl(frame.url)
    ) {
      throw new Error('Unauthorized IPC sender');
    }

    return app.getVersion();
  });
}

function createMainWindow() {
  const window = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      webviewTag: false,
      allowRunningInsecureContent: false,
      spellcheck: false
    }
  });

  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', (event, targetUrl) => {
    if (!isTrustedAppUrl(targetUrl)) event.preventDefault();
  });
  window.webContents.on('will-redirect', (event, targetUrl) => {
    if (!isTrustedAppUrl(targetUrl)) event.preventDefault();
  });
  window.webContents.on('will-attach-webview', (event) => {
    event.preventDefault();
  });

  installIpcHandlers(window);
  window.once('ready-to-show', () => window.show());
  window.on('closed', () => {
    if (mainWindow === window) mainWindow = null;
  });

  window.loadURL(APP_ENTRY).catch(() => {
    if (!window.isDestroyed()) window.destroy();
    app.quit();
  });
  return window;
}

if (hasSingleInstanceLock) {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    app.setAppUserModelId('com.onemeet.next');
    installPermissionPolicy();
    protocol.handle(APP_SCHEME, serveRendererAsset);
    mainWindow = createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) mainWindow = createMainWindow();
    });
  }).catch((error) => {
    // Do not expose stack traces or local paths in the renderer.
    process.stderr.write(`OneMeet Next failed to start: ${error && error.message ? error.message : 'unknown error'}\n`);
    app.quit();
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
