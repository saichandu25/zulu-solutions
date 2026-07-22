const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { balanceLoad } = require('../08_balance_load.js');

describe('08_balance_load', () => {
  it('balances the cargo weights as evenly as possible', () => {
    const weights = [360, 83, 59, 130, 431, 67, 230, 52, 93, 125, 670, 892, 600, 38, 48, 147, 78, 256, 63, 17, 120, 164, 432, 35, 92, 110, 22, 42, 50, 323, 514, 28, 87, 73, 78, 15, 26, 78, 210, 36, 85, 189, 274, 43, 33, 10, 19, 389, 276, 312];
    const result = balanceLoad(weights);
    assert.equal(result.set1Sum, 4302);
    assert.equal(result.set2Sum, 4302);
    assert.equal(result.difference, 0);
    assert.equal(result.set1.length + result.set2.length, weights.length);
  });
});
