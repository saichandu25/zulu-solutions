function sumOddFibonacciLessThan(max) {
  if (max <= 0) return 0;

  let previous = 0;
  let current = 1;
  let sum = 0;

  while (previous < max) {
    if (previous % 2 !== 0) {
      sum += previous;
    }

    const next = previous + current;
    previous = current;
    current = next;
  }

  return sum;
}

module.exports = {
  sumOddFibonacciLessThan,
};

if (require.main === module) {
  console.log(sumOddFibonacciLessThan(10));
  console.log(sumOddFibonacciLessThan(100));
}
