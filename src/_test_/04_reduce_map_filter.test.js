const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { myreduce, mymap, myfilter } = require('../04_reduce_map_filter.js');

describe('04_reduce_map_filter', () => {
  it('implements reduce, map, and filter recursively', () => {
    assert.equal(myreduce((acc, value) => acc + value, 0, [1, 2, 3, 4]), 10);
    assert.deepEqual(mymap((value) => value * 2, [1, 2, 3]), [2, 4, 6]);
    assert.deepEqual(myfilter((value) => value % 2 === 0, [1, 2, 3, 4, 5, 6]), [2, 4, 6]);
  });
});
