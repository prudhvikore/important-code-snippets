const insertionSort = (a) => {
  for (let i = 1; i < a.length; i++) {
    for (let j = i - 1; j >= 0; j--) {
      if (a[j] > a[i]) {
        let temp = a[j];
        a[j] = a[i];
        a[i] = temp;
        i = j;
      }
    }
  }
  return a;
};
let a = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

let res = insertionSort(a);

console.log(res);
