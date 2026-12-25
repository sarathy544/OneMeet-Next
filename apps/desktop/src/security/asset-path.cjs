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

  return { ok: true, filePath: candidate };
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

module.exports = { resolveAssetPath, isPathInsideRoot };
