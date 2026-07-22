const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { sumOddFibonacciLessThan } = require('../01_fibonacci.js');

describe('01_fibonacci', () => {
  it('sums odd fibonacci values below the given limit', () => {
    assert.equal(sumOddFibonacciLessThan(10), 10);
    assert.equal(sumOddFibonacciLessThan(100), 188);
  });
});
