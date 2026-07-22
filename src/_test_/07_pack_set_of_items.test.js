const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { packSetOfItems } = require('../07_pack_set_of_items.js');

describe('07_pack_set_of_items', () => {
  it('selects the optimal items within the capacity constraint', () => {
    const result = packSetOfItems([60, 100, 120], [10, 20, 30], 50);
    assert.deepEqual(result.selectedIndices, [1, 2]);
    assert.equal(result.totalValue, 220);
    assert.equal(result.totalWeight, 50);
  });
});
