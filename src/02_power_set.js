const _ = require('lodash');

function powerSet(items) {
  if (items.length === 0) {
    return [[]];
  }
  const [init, ...rest] = items;
  const subSets = powerSet(rest);

  return _.flatMap(subSets, (subset) => [subset, [init, ...subset]]);
}

module.exports = {
  powerSet,
};

if (require.main === module) {
  console.log(powerSet([1, 2, 3]));
}
