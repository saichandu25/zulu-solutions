function packSetOfItems(values, weights, capacity) {
  const itemCount = values.length;

  // bestValue[row][cap] stores the best total value using the first row items
  // and a capacity of cap.
  const bestValue = Array.from(
    { length: itemCount + 1 },
    () => Array(capacity + 1).fill(0),
  );

  // shouldTake[row][cap] remembers whether item row-1 was chosen for this cap.
  const shouldTake = Array.from(
    { length: itemCount + 1 },
    () => Array(capacity + 1).fill(false),
  );

  for (let itemIndex = 1; itemIndex <= itemCount; itemIndex += 1) {
    const value = values[itemIndex - 1];
    const weight = weights[itemIndex - 1];

    for (let currentCapacity = 0; currentCapacity <= capacity; currentCapacity += 1) {
      // First, assume we skip this item.
      bestValue[itemIndex][currentCapacity] = bestValue[itemIndex - 1][currentCapacity];

      if (weight <= currentCapacity) {
        const valueWithCurrentItem = bestValue[itemIndex - 1][currentCapacity - weight] + value;

        // If taking the item gives a better value, use that instead.
        if (valueWithCurrentItem > bestValue[itemIndex][currentCapacity]) {
          bestValue[itemIndex][currentCapacity] = valueWithCurrentItem;
          shouldTake[itemIndex][currentCapacity] = true;
        }
      }
    }
  }

  const selectedIndices = [];
  let remainingCapacity = capacity;

  for (let itemIndex = itemCount; itemIndex > 0; itemIndex -= 1) {
    if (shouldTake[itemIndex][remainingCapacity]) {
      selectedIndices.push(itemIndex - 1);
      remainingCapacity -= weights[itemIndex - 1];
    }
  }

  selectedIndices.reverse();

  const totalWeight = selectedIndices.reduce((sum, index) => sum + weights[index], 0);
  const totalValue = selectedIndices.reduce((sum, index) => sum + values[index], 0);

  return {
    totalValue,
    totalWeight,
    selectedIndices,
  };
}

module.exports = {
  packSetOfItems,
};

if (require.main === module) {
  const values = [360, 83, 59, 130, 431, 67, 230, 52, 93, 125, 670, 892, 600, 38, 48, 147, 78, 256, 63, 17, 120, 164, 432, 35, 92, 110, 22, 42, 50, 323, 514, 28, 87, 73, 78, 15, 26, 78, 210, 36, 85, 189, 274, 43, 33, 10, 19, 389, 276, 312];
  const weights = [7, 0, 30, 22, 80, 94, 11, 81, 70, 64, 59, 18, 0, 36, 3, 8, 15, 42, 9, 0, 42, 47, 52, 32, 26, 48, 55, 6, 29, 84, 2, 4, 18, 56, 7, 29, 93, 44, 71, 3, 86, 66, 31, 65, 0, 79, 20, 65, 52, 13];
  console.log(packSetOfItems(values, weights, 850));
}
