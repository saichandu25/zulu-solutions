function balanceLoad(cargoWeights) {
  const totalSum = cargoWeights.reduce((sum, weight) => sum + weight, 0);
  const target = Math.floor(totalSum / 2);

  const possible = Array.from(
    { length: cargoWeights.length + 1 },
    () => Array(target + 1).fill(false),
  );
  const take = Array.from(
    { length: cargoWeights.length + 1 },
    () => Array(target + 1).fill(false),
  );

  possible[0][0] = true;

  for (let itemIndex = 1; itemIndex <= cargoWeights.length; itemIndex += 1) {
    const weight = cargoWeights[itemIndex - 1];

    for (let sum = 0; sum <= target; sum += 1) {
      possible[itemIndex][sum] = possible[itemIndex - 1][sum];

      if (weight <= sum && possible[itemIndex - 1][sum - weight]) {
        possible[itemIndex][sum] = true;
        take[itemIndex][sum] = true;
      }
    }
  }

  let bestSum = 0;
  for (let sum = target; sum >= 0; sum -= 1) {
    if (possible[cargoWeights.length][sum]) {
      bestSum = sum;
      break;
    }
  }

  const set1 = [];
  const usedIndices = new Set();
  let remainingSum = bestSum;
  let itemIndex = cargoWeights.length;

  while (itemIndex > 0 && remainingSum > 0) {
    if (take[itemIndex][remainingSum]) {
      const weightIndex = itemIndex - 1;
      set1.push(cargoWeights[weightIndex]);
      usedIndices.add(weightIndex);
      remainingSum -= cargoWeights[weightIndex];
    }
    itemIndex -= 1;
  }

  const set2 = [];
  for (let index = 0; index < cargoWeights.length; index += 1) {
    if (!usedIndices.has(index)) {
      set2.push(cargoWeights[index]);
    }
  }

  return {
    set1,
    set2,
    set1Sum: bestSum,
    set2Sum: totalSum - bestSum,
    difference: Math.abs((totalSum - bestSum) - bestSum),
    totalSum,
  };
}
module.exports = {
  balanceLoad,
};

if (require.main === module) {
  const weights = [360, 83, 59, 130, 431, 67, 230, 52, 93, 125, 670, 892, 600, 38, 48, 147, 78, 256, 63, 17, 120, 164, 432, 35, 92, 110, 22, 42, 50, 323, 514, 28, 87, 73, 78, 15, 26, 78, 210, 36, 85, 189, 274, 43, 33, 10, 19, 389, 276, 312];
  console.log(balanceLoad(weights));
}
