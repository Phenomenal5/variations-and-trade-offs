/* 
In this checkpoint, you will implement two different variations of a Queue and a Priority Queue to practice understanding their implementation trade-offs. You will implement both using array-based and linked list-based structures for the Queue, and min-heap and ordered array for the Priority Queue.
Instructions
1. Implement a Queue
You need to implement a queue using the following two methods:
Array-based Queue (Fixed size)
- Implement a queue using a fixed-size array.
- Implement the following operations:
enqueue(element): Add an element to the queue.
dequeue(): Remove and return the front element of the queue.
isEmpty(): Check if the queue is empty.
peek(): Return the front element without removing it.
Linked List-based Queue (Dynamic size)
- Implement a queue using a singly linked list.
- Implement the following operations:
enqueue(element): Add an element to the queue.
dequeue(): Remove and return the front element of the queue.
isEmpty(): Check if the queue is empty.
peek(): Return the front element without removing it.
2. Implement a Priority Queue
You need to implement a priority queue using the following two methods:
Min-Heap-based Priority Queue
- Implement a priority queue using a min-heap.
- Implement the following operations:
insert(element): Insert an element into the priority queue.
extractMin(): Remove and return the element with the minimum priority.
peekMin(): Return the element with the minimum priority without removing it.
isEmpty(): Check if the priority queue is empty.

Ordered Array-based Priority Queue
- Implement a priority queue using an ordered array (sorted by priority).
- Implement the following operations:
insert(element): Insert an element into the priority queue, maintaining the array in sorted order.
extractMin(): Remove and return the element with the minimum priority.
peekMin(): Return the element with the minimum priority without removing it.
isEmpty(): Check if the priority queue is empty.
Coding Requirements:
-  Write the code for each of the two data structure variations: Array-based Queue vs. Linked List-based Queue, and Min-Heap-based Priority Queue vs. Ordered Array-based Priority Queue.
-  Implement the necessary methods for each data structure as described above.
-  Consider edge cases such as:
Trying to dequeue or extractMin from an empty queue or priority queue.
Inserting into a full array-based queue.
Searching or peeking from an empty data structure.
*/

// Queue Implementations
// 1A. Array-based Queue (Fixed size)
//    - fixed-size array implementation
//    - enqueue(element), dequeue(), isEmpty(), peek()

// 1B. Linked List-based Queue (Dynamic size)
//    - dynamic-size implementation using a singly linked list
//    - enqueue(element), dequeue(), isEmpty(), peek()
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;               // pointer to next node
  }
}

class LinkedListQueue {
  constructor() {
    this.front = null;             // first node
    this.rear = null;              // last node
  }

  isEmpty() {
    return this.front === null;    // empty if no nodes
  }

  enqueue(element) {
    const newNode = new Node(element);

    if (this.rear === null) {
      // queue is empty
      this.front = this.rear = newNode;
      return;
    }

    this.rear.next = newNode;     // link new node
    this.rear = newNode;          // update rear
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("Queue is empty");
      return null;
    }

    let value = this.front.data;   // get front value
    this.front = this.front.next;  // move front

    if (this.front === null) {
      this.rear = null;            // queue became empty
    }

    return value;
  }

  peek() {
    if (this.isEmpty()) {
      console.log("Queue is empty");
      return null;
    }

    return this.front.data;        // return front value
  }
}

// Example usage:
const queue = new LinkedListQueue();
queue.enqueue(10);
queue.enqueue(20);
console.log(queue.peek());



// Priority Queue Implementations
// 2A. Min-Heap-based Priority Queue
//    - heap-based implementation for efficient extractMin
//    - insert(element), extractMin(), peekMin(), isEmpty()
//
// 2B. Ordered Array-based Priority Queue
//    - ordered array implementation that keeps elements sorted
//    - insert(element), extractMin(), peekMin(), isEmpty()

// A. Min-Heap Based Priority Queue
class MinHeapPQ {
  constructor() {
    this.heap = [];               // store heap elements
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  insert(value) {
    this.heap.push(value);        // add at end
    this.bubbleUp();              // fix heap
  }

  bubbleUp() {
    let index = this.heap.length - 1;

    // move element up until heap property is satisfied
    while (index > 0) {
      let parentIndex = Math.floor((index - 1) / 2);

      if (this.heap[parentIndex] <= this.heap[index]) break;

      // swap
      [this.heap[parentIndex], this.heap[index]] =
        [this.heap[index], this.heap[parentIndex]];

      index = parentIndex;
    }
  }

  extractMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty");
      return null;
    }

    let min = this.heap[0];              // smallest element
    let end = this.heap.pop();           // last element

    if (this.heap.length > 0) {
      this.heap[0] = end;                // move last to root
      this.bubbleDown();                 // fix heap
    }

    return min;
  }

  bubbleDown() {
    let index = 0;
    let length = this.heap.length;

    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let smallest = index;

      // check left child
      if (left < length && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }

      // check right child
      if (right < length && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }

      if (smallest === index) break;

      // swap
      [this.heap[index], this.heap[smallest]] =
        [this.heap[smallest], this.heap[index]];

      index = smallest;
    }
  }

  peekMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty");
      return null;
    }

    return this.heap[0];
  }
}

// Example usage:
const pq = new MinHeapPQ();
pq.insert(5);
pq.insert(3);
pq.insert(8);
console.log(pq.peekMin());


// B. Ordered Array-Based Priority Queue
class OrderedArrayPQ {
  constructor() {
    this.arr = [];                // sorted array
  }

  isEmpty() {
    return this.arr.length === 0;
  }

  insert(value) {
    this.arr.push(value);         // add element
    this.arr.sort((a, b) => a - b); // keep sorted (simple way)
  }

  extractMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty");
      return null;
    }

    return this.arr.shift();      // remove smallest (first)
  }

  peekMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty");
      return null;
    }

    return this.arr[0];           // smallest element
  }
}

// Example usage:
const orderedPQ = new OrderedArrayPQ();
orderedPQ.insert(5);
orderedPQ.insert(3);
orderedPQ.insert(8);
console.log(orderedPQ.peekMin());