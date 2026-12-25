const versionNode = document.getElementById('app-version');
const statusNode = document.getElementById('runtime-status');

if (!versionNode || !statusNode) throw new Error('Required shell status elements are missing.');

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
