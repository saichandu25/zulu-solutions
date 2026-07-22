const sumFn=(a, b) => a + b;
const multiplyFn=(a , b) => a * b;
function useOn(fn, transform) {
  return function (...args) {
    return fn(...args.map(transform));
  };
}

function arraySum(values) {
  return values.reduce(sumFn, 0);
}

module.exports = {
  useOn,
  arraySum
};

if (require.main === module) {
  const sumOfSums = useOn(sumFn, arraySum);
  const productOfSums = useOn(multiplyFn, arraySum);

  console.log(sumOfSums([10, 20, 30], [100, 200, 300]));
  console.log(productOfSums([10, 20, 30], [100, 200, 300]));
}
