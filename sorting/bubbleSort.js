const bubbleSort = (a) => {
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 1; j < a.length - i; j++) {
      if (a[j - 1] > a[j]) {
        let temp = a[j];
        a[j] = a[j - 1];
        a[j - 1] = temp;
      }
    }
  }
  return a;
};

let a = [4, 3, 6, 9, 7, 2];

let res = bubbleSort(a);

console.log(res);
