const https = require('https');
const _ = require('lodash');

function pickWeatherExtremes(weatherEntries) {
  const highestEntry = _.maxBy(weatherEntries, (entry) => entry.main.temp);
  const lowestEntry = _.minBy(weatherEntries, (entry) => entry.main.temp);

  return {
    highest: { city: highestEntry.name, temp: highestEntry.main.temp },
    lowest: { city: lowestEntry.name, temp: lowestEntry.main.temp },
  };
}

function getWeatherForCity(city, apiKey) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=imperial`;

  return new Promise((resolve, reject) => {
    https
      .get(url, (response) => {
        let data = '';
        response.on('data', (chunk) => {
          data += chunk;
        });
        response.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            if (parsed.cod && parsed.cod !== 200) {
              reject(new Error(parsed.message || 'Weather lookup failed'));
              return;
            }
            resolve(parsed);
          } catch (error) {
            reject(error);
          }
        });
      })
      .on('error', reject);
  });
}

function getWeatherExtremes(cities, apiKey = '9150d89e6ce163b0bccafddf9f2318d2') {
  return Promise.all(cities.map((city) => getWeatherForCity(city, apiKey))).then((results) => {
    const weatherEntries = results.map((entry, index) => ({ ...entry, name: entry.name || cities[index] }));
    return pickWeatherExtremes(weatherEntries);
  });
}

module.exports = {
  getWeatherForCity,
  getWeatherExtremes,
  pickWeatherExtremes,
};

if (require.main === module) {
  getWeatherExtremes(['London', 'New York'])
    .then((result) => console.log(result))
    .catch((error) => console.error(error));
}
