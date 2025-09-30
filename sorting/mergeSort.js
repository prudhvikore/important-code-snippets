const merge = (arr1, arr2) => {
  const mergedArray = [];
  let i = 0;
  let j = 0;
  for (let k = 0; k < arr1.length + arr2.length; k++) {
    if ((i < arr1.length && arr1[i] < arr2[j]) || j >= arr2.length) {
      mergedArray[k] = arr1[i];
      i++;
    } else {
      mergedArray[k] = arr2[j];
      j++;
    }
  }
  return mergedArray;
};

const mergeSort = (arr) => {
    if (arr.length===1) return arr
    const mid = Math.floor(arr.length/2)
    return merge(mergeSort(arr.slice(0,mid)),mergeSort(arr.slice(mid)))
}

const arr = [5,4,3,2,1];
const res = mergeSort(arr);

console.log(res); 






// const merge = (arr1, arr2) => {
//   let sortedArr = [];
//   let p1 = 0;
//   let p2 = 0;
//   for (let i = 0; i < arr1.length + arr2.length; i++) {
//     if (p2 >= arr2.length || (p1 < arr1.length && arr1[p1] < arr2[p2])) {
//       sortedArr.push(arr1[p1]);
//       p1++;
//     } else {
//       sortedArr.push(arr2[p2]);
//       p2++;
//     }
//   }
//   return sortedArr;
// };

// const mergeSort = (arr) => {
//   if (arr.length === 1) return arr;
//   let mid = Math.floor(arr.length / 2);
//   let left = mergeSort(arr.slice(0, mid));
//   let right = mergeSort(arr.slice(mid));
//   return merge(left, right);
// };

// let a = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

// let res = mergeSort(a);

// console.log(res);