class Heap {
  constructor() {
    this.heap = [];
  }
  insertElement(val) {
    this.heap.push(val);
    this.heapifyUp(this.heap.length - 1);
  }
  extractElement() {
    this.heap[0] = this.heap[this.heap.length - 1];
    this.heap.pop()
    this.heapifyDown();
  }
  getParentIndex(i) {
    return Math.floor((i - 1) / 2);
  }
  getLeftChildIndex(i) {
    return 2 * i + 1;
  }
  getRightChildIndex(i) {
    return 2 * i + 2;
  }

  heapifyUp(i) {
    while (i >= 0) {
      let parentIndex = this.getParentIndex(i);
      if (this.heap[i] < this.heap[parentIndex]) {
        [this.heap[i], this.heap[parentIndex]] = [
          this.heap[parentIndex],
          this.heap[i],
        ];
        i = parentIndex;
      } else break;
    }
  }
  heapifyDown() {
    let i = 0;
    while (i < this.heap.length) {
      let left = this.getLeftChildIndex(i);
      let right = this.getRightChildIndex(i);
      let smallest = i;
      if (this.heap[left] < this.heap[smallest]) smallest = left;
      if (this.heap[right] < this.heap[smallest]) smallest = right;

      if (smallest !== i) {
        [this.heap[i], this.heap[smallest]] = [
          this.heap[smallest],
          this.heap[i],
        ];
        i = smallest;
      } else return
    }
  }
}

let heap = new Heap
heap.insertElement(10)
heap.insertElement(9)
heap.insertElement(6)
heap.insertElement(7)
heap.insertElement(4)
heap.insertElement(1)
heap.insertElement(2)
heap.insertElement(0)

heap.extractElement()

console.log(heap)
