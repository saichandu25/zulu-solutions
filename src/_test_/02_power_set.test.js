const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { powerSet } = require('../02_power_set.js');

describe('02_power_set', () => {
  it('produces all subsets of the input list', () => {
    const result = powerSet([1, 2, 3]);
    assert.equal(result.length, 8);
    assert.deepEqual(result[0], []);
    assert.ok(result.some((subset) => subset.length === 3 && subset[0] === 1 && subset[1] === 2 && subset[2] === 3));
  });
});
