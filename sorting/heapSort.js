function heapSort(arr) {
  //create a max heap of the given arr
  let n = arr.length;
  for (let i = n-1; i >= 0; i--) {
    heapifyDown(arr, i, n);
  }

  //swap first so that we will get max element at last and heapify down till the last element
  for (let i = n-1; i >= 0; i--) {
    [arr[i],arr[0]] = [arr[0],arr[i]]
    heapifyDown(arr, 0, i);
  }
  return arr;
}

function heapifyDown(arr, i, n) {
  while (i < n) {
    let leftChild = 2 * i + 1;
    let rightChild = 2 * i + 2;
    let largest = i;
    if (leftChild < n && arr[leftChild] > arr[largest]) largest = leftChild;
    if (rightChild < n && arr[rightChild] > arr[largest]) largest = rightChild;
    if (i !== largest) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      i = largest;
    } else {
      return;
    }
  }
}

let arr = [5, 8, 7, 1, 4, 9, 6, 3, 0, 10,2];
console.log(heapSort(arr));
