var arr = [3, 20, 1, 22, 4, 5, 6, 33, 7, 8, 9];

for (let i = arr.length - 1; i >= 0; i--) {
  arr = maxHeapifyDown(arr, i, arr.length);
}

for (let i = arr.length - 1; i >= 0; i--) {
    [arr[0],arr[i]] = [arr[i],arr[0]]
  arr = maxHeapifyDown(arr, 0, i);
}

function leftChildIndex(i) {
  return 2 * i + 1;
}

function rightChildIndex(i) {
  return 2 * i + 2;
}

function parentIndex(i) {
  return Math.floor((i - 1) / 2);
}

function maxHeapifyDown(arr,i,n) {
  let leftIndex = leftChildIndex(i);
  let rightIndex = rightChildIndex(i);
  let largest = i;
  if (leftIndex < n && arr[leftIndex] > arr[largest]) {
    largest = leftIndex;
  }

  if (rightIndex < n && arr[rightIndex] > arr[largest]) {
    largest = rightIndex;
  }

  if (i !== largest) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    maxHeapifyDown(arr, largest , n);
  }
  return arr;
}

console.log(arr);
