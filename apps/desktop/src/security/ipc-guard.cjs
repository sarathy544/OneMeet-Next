'use strict';

const APP_SCHEME = 'app';
const APP_HOST = 'bundle';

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

/**
 * Only the exact BrowserWindow main frame at the trusted app origin may call
 * privileged IPC handlers.
 *
 * @param {{ sender: unknown, senderFrame?: { url: string } | null }} event
 * @param {{ webContents: { mainFrame: unknown } }} window
 * @returns {boolean}
 */
function isAuthorizedMainFrameSender(event, window) {
  const frame = event?.senderFrame;
  return Boolean(
    event
    && window
    && event.sender === window.webContents
    && frame
    && frame === window.webContents.mainFrame
    && isTrustedAppUrl(frame.url)
  );
}

module.exports = { isTrustedAppUrl, isAuthorizedMainFrameSender };
