// @ts-check

/**
 * @typedef {import('../../../domain/src/label-design.mjs').LabelDesign} LabelDesign
 */

/**
 * Port implemented by persistence adapters.
 *
 * @typedef {object} DesignRepository
 * @property {(id: string) => Promise<LabelDesign | null>} findById
 * @property {() => Promise<LabelDesign[]>} list
 * @property {(design: LabelDesign) => Promise<void>} save
 */

/** @type {Readonly<{ version: 1 }>} */
export const DESIGN_REPOSITORY_PORT = Object.freeze({ version: 1 });
