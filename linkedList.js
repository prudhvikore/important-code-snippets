class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.next != null) {
      current = current.next;
    }
    current.next = newNode;
  }
  
  addAtIndex(index, val) {
    let newNode = new Node(val);
    if (index === 0) {
      newNode.next = this.head;
      this.head = newNode;
    } else {
      let current = this.head;
      for (let i = 0; i < index - 1; i++) {
        console.log(i);
        current = current.next;
      }
      newNode.next = current.next;
      current.next = newNode;
    }
  }
}

const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);
list.append(40);
list.append(50);
list.append(60)

// let curr = list.head
// let head = oddEvenList(curr)
// while (head.next!==null) {
//   console.log(head)
//   head=head.next
// }
