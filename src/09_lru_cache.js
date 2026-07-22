class LRUCache {
  constructor(options = {}) {
    const { capacity, onEvict } = options;

    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new Error('capacity must be a positive integer');
    }

    this.capacity = capacity;
    this.onEvict = typeof onEvict === 'function' ? onEvict : () => {};
    this.entries = new Map();
    this.expirations = new Map();
  }

  _isExpired(key) {
    const expiresAt = this.expirations.get(key);
    return typeof expiresAt === 'number' && Date.now() >= expiresAt;
  }

  _deleteEntry(key, reason) {
    if (!this.entries.has(key)) {
      return false;
    }

    const value = this.entries.get(key);
    this.entries.delete(key);
    this.expirations.delete(key);
    this.onEvict(key, value, reason);
    return true;
  }

  _removeExpiredEntries() {
    for (const key of Array.from(this.entries.keys())) {
      if (this._isExpired(key)) {
        this._deleteEntry(key, 'expired');
      }
    }
  }

  get(key) {
    this._removeExpiredEntries();

    if (!this.entries.has(key)) {
      return undefined;
    }

    const value = this.entries.get(key);
    this.entries.delete(key);
    this.entries.set(key, value);
    return value;
  }

  set(key, value, ttlMs) {
    this._removeExpiredEntries();

    if (this.entries.has(key)) {
      this.entries.delete(key);
      this.expirations.delete(key);
    }

    const expiresAt = typeof ttlMs === 'number' && ttlMs >= 0 ? Date.now() + ttlMs : null;
    this.entries.set(key, value);

    if (expiresAt === null) {
      this.expirations.delete(key);
    } else {
      this.expirations.set(key, expiresAt);
    }

    while (this.entries.size > this.capacity) {
      const oldestKey = this.entries.keys().next().value;
      this._deleteEntry(oldestKey, 'capacity');
    }

    return this;
  }

  delete(key) {
    this._removeExpiredEntries();
    return this._deleteEntry(key, 'delete');
  }

  clear() {
    this.entries.clear();
    this.expirations.clear();
  }

  size() {
    this._removeExpiredEntries();
    return this.entries.size;
  }
}

module.exports = {
  LRUCache,
};

if (require.main === module) {
  const cache = new LRUCache({ capacity: 2, onEvict: (key, value, reason) => console.log(`Evicted ${key} due to ${reason}`) });
  cache.set('a', 1);
  cache.set('b', 2);
  cache.get('a');
  cache.set('c', 3);
  console.log(cache.get('c'));
}
