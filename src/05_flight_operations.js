const moment = require('moment');

function parseDateFromToken(token) {
  const day = Number(token.slice(0, 2));
  const month = token.slice(2, 5);
  const year = Number(token.slice(5)) + 2000;

  return moment.utc(`${day} ${month} ${year}`, 'DD MMM YYYY').toDate();
}

function countFlightOperations(flightString) {
  const parts = flightString.trim().split(/\s+/);
  if (parts.length < 7) {
    throw new Error('Flight string must contain 7 fields');
  }

  const [, , , , startDateToken, endDateToken, schedule] = parts;
  const startDate = parseDateFromToken(startDateToken);
  const endDate = parseDateFromToken(endDateToken);

  let operations = 0;
  const currentDate = new Date(startDate);
  const noOperation = '.';
  while (currentDate <= endDate) {
    const dayOfWeek = currentDate.getUTCDay() === 0 ? 7 : currentDate.getUTCDay();
    const scheduleChar = schedule[dayOfWeek - 1] || noOperation;
    if (scheduleChar !== noOperation) {
      operations += 1;
    }

    currentDate.setUTCDate(currentDate.getUTCDate() + 1);
  }

  return operations;
}

module.exports = {
  countFlightOperations,
  parseDateFromToken,
};

if (require.main === module) {
  const flightDateRange = 'AA 3030 DFW JFK 01Mar18 29Mar18 ..34...';
  console.log(countFlightOperations(flightDateRange));
}
