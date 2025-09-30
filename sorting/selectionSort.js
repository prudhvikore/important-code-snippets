const selectionSort = (a) => {
  for (let i = 0; i < a.length; i++) {
    let min = i
    for(let j=i+1;j<a.length;j++) {
        if (a[j] < a[min]) {
            min = j
        }
    }
    let temp = a[i]
    a[i] = a[min]
    a[min] = temp
  }
  return a;
};
let a = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

let res = selectionSort(a);

console.log(res);
