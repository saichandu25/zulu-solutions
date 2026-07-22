const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { parseDateFromToken, countFlightOperations } = require('../05_flight_operations.js');

describe('05_flight_operations', () => {
  it('parses a date token and counts valid flight operations', () => {
    const date = parseDateFromToken('01Mar18');
    assert.equal(date.getUTCFullYear(), 2018);
    assert.equal(date.getUTCMonth(), 2);
    assert.equal(date.getUTCDate(), 1);

    assert.equal(countFlightOperations('AA 3030 DFW JFK 01Mar18 03Mar18 .......'), 0);
    assert.throws(() => countFlightOperations('bad input'), /7 fields/);
  });
});
