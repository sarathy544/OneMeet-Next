// @ts-check

import { createLabelDesign } from '../../domain/src/label-design.mjs';

/** @typedef {import('./ports/design-repository.mjs').DesignRepository} DesignRepository */

/**
 * Application use case. Persistence is supplied through a repository port.
 *
 * @param {{ input: unknown, designRepository: DesignRepository }} request
 * @returns {Promise<{ ok: true, design: import('../../domain/src/label-design.mjs').LabelDesign } | { ok: false, code: string, errors?: Array<{ field: string, code: string, message: string }> }>}
 */
export async function createDesign(request) {
  if (!request || !request.designRepository) {
    return { ok: false, code: 'repository-required' };
  }

  const validation = createLabelDesign(request.input);
  if (!validation.ok) {
    return { ok: false, code: 'validation-failed', errors: validation.errors };
  }

  try {
    const existing = await request.designRepository.findById(validation.value.id);
    if (existing) return { ok: false, code: 'duplicate-id' };

    await request.designRepository.save(validation.value);
    return { ok: true, design: validation.value };
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'duplicate-id') {
      return { ok: false, code: 'duplicate-id' };
    }
    return { ok: false, code: 'repository-failed' };
  }
}
