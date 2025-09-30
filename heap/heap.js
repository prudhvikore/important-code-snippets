class Heap {
  constructor() {
    this.heap = [];
  }

  insert(val) {
    this.heap.push(val);
    this.maxHeapifyUp(this.heap.length - 1);
  }

  leftChildIndex(i) {
    return 2 * i + 1;
  }

  rightChildIndex(i) {
    return 2 * i + 2;
  }

  parentIndex(i) {
    return Math.floor((i - 1) / 2);
  }

  extract() {
    this.heap[0] = this.heap.pop();
    this.maxHeapifyDown(0);
  }

  heapify(i) {
    while (i >= 0) {
      let parentIndex = this.parentIndex(i);
      if (this.heap[parentIndex] > this.heap[i]) {
        [this.heap[parentIndex], this.heap[i]] = [
          this.heap[i],
          this.heap[parentIndex],
        ];
        i = parentIndex;
      } else break;
    }
  }

  heapifyDown(i) {
    let leftChildIndex = this.leftChildIndex(i);
    let rightChildIndex = this.rightChildIndex(i);
    let smallest = i;
    if (
      leftChildIndex < this.heap.length &&
      this.heap[leftChildIndex] < this.heap[smallest]
    ) {
      smallest = leftChildIndex;
    }
    if (
      rightChildIndex < this.heap.length &&
      this.heap[rightChildIndex] < this.heap[smallest]
    ) {
      smallest = rightChildIndex;
    }

    if (i !== smallest) {
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      this.heapifyDown(smallest);
    }
  }

  maxHeapifyUp(i) {
    while (i >= 0) {
      let parentIndex = this.parentIndex(i);
      if (this.heap[i] > this.heap[parentIndex]) {
        [this.heap[i], this.heap[parentIndex]] = [
          this.heap[parentIndex],
          this.heap[i],
        ];
        i = parentIndex;
      } else break;
    }
  }

  maxHeapifyDown(i) {
    let leftChildIndex = this.leftChildIndex(i);
    let rightChildIndex = this.rightChildIndex(i);
    let largest = i;
    if (
      leftChildIndex < this.heap.length &&
      this.heap[leftChildIndex] > this.heap[largest]
    ) {
      largest = leftChildIndex;
    }

    if (
      rightChildIndex < this.heap.length &&
      this.heap[rightChildIndex] > this.heap[largest]
    ) {
      largest = rightChildIndex;
    }

    if (i !== largest) {
      [this.heap[i], this.heap[largest]] = [this.heap[largest], this.heap[i]];
      this.maxHeapifyDown(largest);
    }
  }
}

let heap = new Heap();

heap.insert(20);
heap.insert(2);
heap.insert(1);
heap.insert(12);
heap.insert(13);
heap.insert(0);
heap.insert(3);
heap.extract();

console.log(heap.heap);
