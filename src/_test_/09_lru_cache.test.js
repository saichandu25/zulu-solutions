const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { LRUCache } = require('../09_lru_cache.js');

describe('09_lru_cache', () => {
  it('evicts the least recently used entry when capacity is exceeded', () => {
    const evicted = [];
    const cache = new LRUCache({ capacity: 2, onEvict: (key, value, reason) => evicted.push({ key, value, reason }) });

    cache.set('a', 1);
    cache.set('b', 2);
    cache.get('a');
    cache.set('c', 3);

    assert.equal(cache.get('b'), undefined);
    assert.equal(cache.get('a'), 1);
    assert.equal(cache.get('c'), 3);
    assert.deepEqual(evicted, [{ key: 'b', value: 2, reason: 'capacity' }]);
  });
});
