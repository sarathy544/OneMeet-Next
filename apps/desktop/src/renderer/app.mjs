import { IndexedDbDesignRepository } from '../../../../adapters/persistence/indexeddb/design-repository.mjs';
import { createDesign } from '../../../../packages/application/src/create-label-design.mjs';

const versionNode = document.getElementById('app-version');
const statusNode = document.getElementById('runtime-status');
const designForm = /** @type {HTMLFormElement | null} */ (document.getElementById('design-form'));
const nameInput = /** @type {HTMLInputElement | null} */ (document.getElementById('design-name'));
const widthInput = /** @type {HTMLInputElement | null} */ (document.getElementById('design-width'));
const heightInput = /** @type {HTMLInputElement | null} */ (document.getElementById('design-height'));
const designStatusNode = document.getElementById('design-status');
const designListNode = document.getElementById('design-list');

const designRepository = new IndexedDbDesignRepository();

/** @param {string} message */
function setDesignStatus(message) {
  if (designStatusNode) designStatusNode.textContent = message;
}

async function refreshDesigns() {
  if (!designListNode) return;

  try {
    const designs = await designRepository.list();
    designListNode.replaceChildren();

    if (designs.length === 0) {
      const emptyItem = document.createElement('li');
      emptyItem.textContent = 'No saved designs yet.';
      designListNode.append(emptyItem);
      return;
    }

    for (const design of designs) {
      const item = document.createElement('li');
      const name = document.createElement('span');
      const dimensions = document.createElement('span');
      name.textContent = design.name;
      dimensions.className = 'design-dimensions';
      dimensions.textContent = `${design.widthMm} × ${design.heightMm} mm`;
      item.append(name, dimensions);
      designListNode.append(item);
    }
  } catch {
    setDesignStatus('Local storage could not be read. Your existing data has not been changed.');
  }
}

async function initialiseShell() {
  if (!versionNode || !statusNode) return;

  if (!window.oneMeet?.app?.getVersion) {
    statusNode.textContent = 'Desktop bridge unavailable';
    return;
  }

  try {
    const version = await window.oneMeet.app.getVersion();
    versionNode.textContent = `Version ${version}`;
    statusNode.textContent = 'Secure desktop shell ready';
    await refreshDesigns();
  } catch {
    statusNode.textContent = 'Desktop bridge request failed';
  }
}

designForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!designForm || !nameInput || !widthInput || !heightInput) return;

  const submitButton = /** @type {HTMLButtonElement | null} */ (designForm.querySelector('button[type="submit"]'));
  if (submitButton) submitButton.disabled = true;

  const result = await createDesign({
    input: {
      id: crypto.randomUUID(),
      name: nameInput.value,
      width: widthInput.value,
      height: heightInput.value
    },
    designRepository
  });

  if (result.ok) {
    setDesignStatus('Design saved locally.');
    await refreshDesigns();
  } else if (result.errors?.length) {
    setDesignStatus(result.errors.map((error) => error.message).join(' '));
  } else if (result.code === 'duplicate-id') {
    setDesignStatus('A design with that ID already exists. Please try again.');
  } else {
    setDesignStatus('The design could not be saved. Check local storage and try again.');
  }

  if (submitButton) submitButton.disabled = false;
});

initialiseShell();
