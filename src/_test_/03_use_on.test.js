const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { useOn, arraySum } = require('../03_use_on.js');

describe('03_use_on', () => {
  it('applies a transform to each argument before invoking the function', () => {
    const sumFn = (a, b) => a + b;
    const multiplyFn = (a, b) => a * b;

    const sumOfSums = useOn(sumFn, arraySum);
    const productOfSums = useOn(multiplyFn, arraySum);

    assert.equal(sumOfSums([10, 20, 30], [100, 200, 300]), 660);
    assert.equal(productOfSums([10, 20, 30], [100, 200, 300]), 36000);
  });
});
