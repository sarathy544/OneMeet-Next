'use strict';

const path = require('node:path');

/**
 * Resolve a URL pathname under the renderer asset root.
 * Reject malformed encoding, NUL bytes, Windows separators and traversal.
 *
 * @param {string} rendererRoot
 * @param {string} requestPath
 * @returns {{ ok: true, filePath: string } | { ok: false, code: string }}
 */
function resolveAssetPath(rendererRoot, requestPath) {
  if (typeof rendererRoot !== 'string' || typeof requestPath !== 'string') {
    return { ok: false, code: 'invalid-input' };
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(requestPath);
  } catch {
    return { ok: false, code: 'malformed-encoding' };
  }

  if (
    !decodedPath.startsWith('/')
    || decodedPath.includes('\0')
    || decodedPath.includes('\\')
  ) {
    return { ok: false, code: 'invalid-path' };
  }

  const root = path.resolve(rendererRoot);
  const candidate = path.resolve(root, `.${decodedPath}`);
  const relative = path.relative(root, candidate);

  if (
    relative === ''
    || relative === '..'
    || relative.startsWith(`..${path.sep}`)
    || path.isAbsolute(relative)
  ) {
    return { ok: false, code: 'path-outside-root' };
  }

  return { ok: true, filePath: candidate, rootPath: root };
}

function resolveApplicationAssetPath(appRoot, requestPath) {
  const mappings = [
    {
      prefix: '/packages/domain/src/',
      root: path.resolve(appRoot, 'packages', 'domain', 'src')
    },
    {
      prefix: '/packages/application/src/',
      root: path.resolve(appRoot, 'packages', 'application', 'src')
    },
    {
      prefix: '/adapters/persistence/indexeddb/',
      root: path.resolve(appRoot, 'adapters', 'persistence', 'indexeddb')
    },
    {
      prefix: '/',
      root: path.resolve(appRoot, 'apps', 'desktop', 'src', 'renderer')
    }
  ];

  const mapping = mappings.find((entry) => requestPath.startsWith(entry.prefix));
  if (!mapping) return { ok: false, code: 'not-allowlisted' };

  const localPath = mapping.prefix === '/'
    ? requestPath
    : `/${requestPath.slice(mapping.prefix.length)}`;
  return resolveAssetPath(mapping.root, localPath);
}

function isPathInsideRoot(rendererRoot, candidatePath) {
  const root = path.resolve(rendererRoot);
  const candidate = path.resolve(candidatePath);
  const relative = path.relative(root, candidate);
  return relative !== ''
    && relative !== '..'
    && !relative.startsWith(`..${path.sep}`)
    && !path.isAbsolute(relative);
}

module.exports = { resolveAssetPath, resolveApplicationAssetPath, isPathInsideRoot };
