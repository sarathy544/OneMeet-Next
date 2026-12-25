// @ts-check

import { createLabelDesign } from '../../../packages/domain/src/label-design.mjs';

const DATABASE_NAME = 'onemeet-next';
const DATABASE_VERSION = 1;
const DESIGN_STORE = 'designs';

/**
 * Safe, user-facing persistence failure with a stable machine-readable code.
 */
export class PersistenceError extends Error {
  /**
   * @param {string} code
   * @param {string} message
   */
  constructor(code, message) {
    super(message);
    this.name = 'PersistenceError';
    this.code = code;
  }
}

/**
 * @param {unknown} record
 * @returns {import('../../../packages/domain/src/label-design.mjs').LabelDesign}
 */
function deserializeDesign(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    throw new PersistenceError('invalid-record', 'Stored label design is not a valid object.');
  }

  const value = /** @type {Record<string, unknown>} */ (record);
  if (value.schemaVersion !== 1) {
    throw new PersistenceError('unsupported-schema', 'Stored label design uses an unsupported schema version.');
  }
  if (!Array.isArray(value.items) || value.items.length !== 0) {
    throw new PersistenceError('unsupported-content', 'Stored label design contains unsupported item data.');
  }

  const validation = createLabelDesign({
    id: value.id,
    name: value.name,
    width: value.widthMm,
    height: value.heightMm
  });
  if (!validation.ok) {
    throw new PersistenceError('invalid-record', 'Stored label design failed validation.');
  }
  return validation.value;
}

/**
 * Local-first IndexedDB adapter. The IndexedDB implementation is injected so
 * the domain/application layer remains browser- and platform-independent.
 */
export class IndexedDbDesignRepository {
  /**
   * @param {{ indexedDBFactory?: IDBFactory, databaseName?: string }} [options]
   */
  constructor(options = {}) {
    const factory = options.indexedDBFactory ?? globalThis.indexedDB;
    if (!factory) {
      throw new PersistenceError('unavailable', 'Local project storage is unavailable in this environment.');
    }

    /** @type {IDBFactory} */
    this.indexedDBFactory = factory;
    /** @type {string} */
    this.databaseName = options.databaseName ?? DATABASE_NAME;
    if (typeof this.databaseName !== 'string' || !this.databaseName.trim()) {
      throw new PersistenceError('invalid-database-name', 'A valid local database name is required.');
    }
    /** @type {Promise<IDBDatabase> | null} */
    this.databasePromise = null;
  }

  /** @returns {Promise<IDBDatabase>} */
  async open() {
    if (!this.databasePromise) {
      this.databasePromise = new Promise((resolve, reject) => {
        let settled = false;
        const request = this.indexedDBFactory.open(this.databaseName, DATABASE_VERSION);

        request.onupgradeneeded = () => {
          const database = request.result;
          if (!database.objectStoreNames.contains(DESIGN_STORE)) {
            database.createObjectStore(DESIGN_STORE, { keyPath: 'id' });
          }
        };

        request.onerror = () => {
          if (settled) return;
          settled = true;
          reject(new PersistenceError('open-failed', 'Unable to open local project storage.'));
        };
        request.onblocked = () => {
          if (settled) return;
          settled = true;
          reject(new PersistenceError('upgrade-blocked', 'Close other OneMeet windows before updating local project storage.'));
        };
        request.onsuccess = () => {
          const database = request.result;
          if (settled) {
            database.close();
            return;
          }
          settled = true;
          database.onversionchange = () => {
            database.close();
            this.databasePromise = null;
          };
          resolve(database);
        };
      });
    }

    try {
      return await this.databasePromise;
    } catch (error) {
      this.databasePromise = null;
      if (error instanceof PersistenceError) throw error;
      throw new PersistenceError('open-failed', 'Unable to open local project storage.');
    }
  }

  /**
   * @param {string} id
   * @returns {Promise<import('../../../packages/domain/src/label-design.mjs').LabelDesign | null>}
   */
  async findById(id) {
    if (typeof id !== 'string' || !id.trim()) {
      throw new PersistenceError('invalid-id', 'A valid design ID is required.');
    }

    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(DESIGN_STORE, 'readonly');
      const request = transaction.objectStore(DESIGN_STORE).get(id);
      /** @type {unknown} */
      let record = null;

      request.onsuccess = () => {
        record = request.result ?? null;
      };
      request.onerror = () => {
        reject(new PersistenceError('read-failed', 'Unable to read the label design.'));
      };
      transaction.onabort = () => {
        reject(new PersistenceError('read-failed', 'The label design read was cancelled.'));
      };
      transaction.oncomplete = () => {
        try {
          resolve(record === null ? null : deserializeDesign(record));
        } catch (error) {
          reject(error instanceof PersistenceError
            ? error
            : new PersistenceError('invalid-record', 'Stored label design failed validation.'));
        }
      };
    });
  }

  /**
   * @returns {Promise<Array<import('../../../packages/domain/src/label-design.mjs').LabelDesign>>}
   */
  async list() {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(DESIGN_STORE, 'readonly');
      const request = transaction.objectStore(DESIGN_STORE).getAll();
      /** @type {unknown[]} */
      let records = [];

      request.onsuccess = () => {
        records = request.result ?? [];
      };
      request.onerror = () => {
        reject(new PersistenceError('read-failed', 'Unable to list label designs.'));
      };
      transaction.onabort = () => {
        reject(new PersistenceError('read-failed', 'The label design list was cancelled.'));
      };
      transaction.oncomplete = () => {
        try {
          resolve(records.map((record) => deserializeDesign(record)));
        } catch (error) {
          reject(error instanceof PersistenceError
            ? error
            : new PersistenceError('invalid-record', 'Stored label design failed validation.'));
        }
      };
    });
  }

  /**
   * Add-only persistence prevents a stale application-level lookup from
   * overwriting an existing design ID.
   *
   * @param {import('../../../packages/domain/src/label-design.mjs').LabelDesign} design
   * @returns {Promise<void>}
   */
  async save(design) {
    if (!design || design.schemaVersion !== 1 || !Array.isArray(design.items) || design.items.length !== 0) {
      throw new PersistenceError('unsupported-content', 'This storage version supports an empty new label design only.');
    }

    const validation = createLabelDesign({
      id: design.id,
      name: design.name,
      width: design.widthMm,
      height: design.heightMm
    });
    if (!validation.ok) {
      throw new PersistenceError('invalid-design', 'Label design failed validation before saving.');
    }

    const record = {
      schemaVersion: 1,
      id: validation.value.id,
      name: validation.value.name,
      widthMm: validation.value.widthMm,
      heightMm: validation.value.heightMm,
      items: []
    };

    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(DESIGN_STORE, 'readwrite');
      const request = transaction.objectStore(DESIGN_STORE).add(record);
      /** @type {DOMException | null} */
      let requestError = null;

      request.onerror = () => {
        requestError = request.error;
      };
      transaction.oncomplete = () => resolve();
      transaction.onabort = () => {
        if (requestError?.name === 'ConstraintError') {
          reject(new PersistenceError('duplicate-id', 'A label design with this ID already exists.'));
        } else {
          reject(new PersistenceError('write-failed', 'Unable to save the label design.'));
        }
      };
      transaction.onerror = () => {
        // The transaction abort event owns the final failure result.
      };
    });
  }

  async close() {
    if (!this.databasePromise) return;
    try {
      const database = await this.databasePromise;
      database.close();
    } finally {
      this.databasePromise = null;
    }
  }
}
