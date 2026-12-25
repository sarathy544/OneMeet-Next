const versionNode = document.querySelector('#app-version');
const statusNode = document.querySelector('#runtime-status');

async function initialiseShell() {
  if (!window.oneMeet?.app?.getVersion) {
    statusNode.textContent = 'Desktop bridge unavailable';
    return;
  }

  try {
    const version = await window.oneMeet.app.getVersion();
    versionNode.textContent = `Version ${version}`;
    statusNode.textContent = 'Secure desktop shell ready';
  } catch {
    statusNode.textContent = 'Desktop bridge request failed';
  }
}

initialiseShell();
