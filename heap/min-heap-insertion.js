let heapify = (heap , val)=> {
    heap.push(val)
    let indexOfVal = heap.length-1
    let indexOfParent = Math.floor((indexOfVal - 1) / 2)
    while ((indexOfParent >= 0) && (heap[indexOfParent] > heap[indexOfVal])) {
        let temp = heap[indexOfVal]
        heap[indexOfVal] = heap[indexOfParent]
        heap[indexOfParent] = temp
        indexOfVal = indexOfParent
        indexOfParent = Math.floor((indexOfParent - 1) / 2)
    }
    return heap
}


let heap = [1,5,8,9,12,17,19]
let val = 6
console.log(heapify(heap,val))