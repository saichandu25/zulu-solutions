function myreduce(fn, acc, list) {
  if (list.length === 0) {
    return acc;
  }

  const [init, ...arr] = list;
  return myreduce(fn, fn(acc, init), arr);
}

function mymap(xf, list) {
  return myreduce((acc, elem) => {
    acc.push(xf(elem));
    return acc;
  }, [], list);
}

function myfilter(pred, list) {
  return myreduce((acc, elem) => {
    if (pred(elem)) {
      acc.push(elem);
    }
    return acc;
  }, [], list);
}

module.exports = {
  myreduce,
  mymap,
  myfilter,
};

if (require.main === module) {
  console.log(myreduce((acc, elem) => acc + elem, 0, [1, 2, 3]));
  console.log(mymap((value) => value * 2, [1, 2, 3]));
  console.log(myfilter((value) => value % 2 === 0, [1, 2, 3, 4]));
}
