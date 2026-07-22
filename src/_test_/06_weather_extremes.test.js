const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { EventEmitter } = require('node:events');
const https = require('node:https');
const { pickWeatherExtremes, getWeatherForCity } = require('../06_weather_extremes.js');

describe('06_weather_extremes', () => {
  it('picks the highest and lowest temperatures', () => {
    const result = pickWeatherExtremes([
      { name: 'A', main: { temp: 30 } },
      { name: 'B', main: { temp: 10 } },
      { name: 'C', main: { temp: 20 } },
    ]);

    assert.deepEqual(result, {
      highest: { city: 'A', temp: 30 },
      lowest: { city: 'B', temp: 10 },
    });
  });

  it('fetches weather data for a city', async () => {
    const originalGet = https.get;
    const request = new EventEmitter();
    const response = new EventEmitter();

    const restore = (require('node:test')).mock.method(https, 'get', (url, callback) => {
      process.nextTick(() => {
        callback(response);
        response.emit('data', JSON.stringify({ cod: 200, name: 'London', main: { temp: 72 } }));
        response.emit('end');
      });
      return request;
    });

    try {
      const data = await getWeatherForCity('London', 'test-key');
      assert.equal(data.name, 'London');
      assert.equal(data.main.temp, 72);
    } finally {
      restore.mock.restore();
      https.get = originalGet;
    }
  });
});
