export class FakeIndexedDB {
  constructor() {
    this.databases = new Map();
  }

  open(name, version) {
    const request = {
      result: null,
      error: null,
      onupgradeneeded: null,
      onsuccess: null,
      onerror: null,
      onblocked: null
    };

    queueMicrotask(() => {
      let database = this.databases.get(name);
      const oldVersion = database?.version ?? 0;
      if (!database) {
        database = new FakeDatabase(name, oldVersion);
        this.databases.set(name, database);
      }
      request.result = database;

      if (oldVersion < version) {
        database.version = version;
        request.onupgradeneeded?.({ oldVersion, newVersion: version, target: request });
      }
      request.onsuccess?.({ target: request });
    });

    return request;
  }
}

class FakeDatabase {
  constructor(name, version) {
    this.name = name;
    this.version = version;
    this.stores = new Map();
    this.objectStoreNames = {
      contains: (storeName) => this.stores.has(storeName)
    };
    this.onversionchange = null;
    this.closed = false;
  }

  createObjectStore(name, options) {
    if (this.stores.has(name)) throw new Error('Store already exists.');
    const store = { keyPath: options.keyPath, records: new Map() };
    this.stores.set(name, store);
    return store;
  }

  transaction(storeName, mode) {
    const store = this.stores.get(storeName);
    if (!store) throw new Error('Store does not exist.');
    if (this.closed) throw new Error('Database is closed.');
    return new FakeTransaction(store, mode);
  }

  close() {
    this.closed = true;
  }
}

class FakeTransaction {
  constructor(store, mode) {
    this.store = store;
    this.mode = mode;
    this.error = null;
    this.oncomplete = null;
    this.onabort = null;
    this.onerror = null;
  }

  objectStore() {
    return new FakeObjectStore(this.store, this);
  }

  complete() {
    queueMicrotask(() => this.oncomplete?.({ target: this }));
  }

  abort(error) {
    this.error = error;
    queueMicrotask(() => this.onabort?.({ target: this }));
  }
}

class FakeObjectStore {
  constructor(store, transaction) {
    this.store = store;
    this.transaction = transaction;
  }

  get(key) {
    const request = { result: undefined, error: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      request.result = this.store.records.get(key);
      request.onsuccess?.({ target: request });
      this.transaction.complete();
    });
    return request;
  }

  getAll() {
    const request = { result: undefined, error: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      request.result = [...this.store.records.values()].map((record) => structuredClone(record));
      request.onsuccess?.({ target: request });
      this.transaction.complete();
    });
    return request;
  }

  add(record) {
    const request = { result: undefined, error: null, onsuccess: null, onerror: null };
    queueMicrotask(() => {
      if (this.store.records.has(record[this.store.keyPath])) {
        request.error = { name: 'ConstraintError' };
        this.transaction.abort(request.error);
        request.onerror?.({ target: request });
        return;
      }
      this.store.records.set(record[this.store.keyPath], structuredClone(record));
      request.result = record[this.store.keyPath];
      request.onsuccess?.({ target: request });
      this.transaction.complete();
    });
    return request;
  }
}
