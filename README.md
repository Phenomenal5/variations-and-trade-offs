# Implementation Variations and Trade-offs

This project demonstrates multiple implementations of two fundamental data structures:
- **Queue**
- **Priority Queue**

The goal is to explore the trade-offs between array-based and linked list-based implementations for queues, and between heap-based and ordered array-based implementations for priority queues.

## Project Structure

- `app.js` — contains the implementation and example usage for:
  - `LinkedListQueue` (linked list queue)
  - `MinHeapPQ` (min-heap priority queue)
  - `OrderedArrayPQ` (ordered array priority queue)

## Implemented Structures

### 1. Queue

#### Linked List-based Queue
- Uses a singly linked list with `front` and `rear` pointers.
- Methods:
  - `enqueue(element)` — add element to the rear
  - `dequeue()` — remove and return the front element
  - `peek()` — return the front element without removing it
  - `isEmpty()` — check whether the queue is empty

> Note: The linked list queue is dynamic in size and can grow as needed.

### 2. Priority Queue

#### Min-Heap-based Priority Queue
- Uses a binary min-heap stored in an array.
- Methods:
  - `insert(element)` — insert a new element
  - `extractMin()` — remove and return the smallest element
  - `peekMin()` — return the smallest element without removing it
  - `isEmpty()` — check whether the priority queue is empty

#### Ordered Array-based Priority Queue
- Uses an array kept in sorted order.
- Methods:
  - `insert(element)` — insert a new element and sort the array
  - `extractMin()` — remove and return the smallest element
  - `peekMin()` — return the smallest element without removing it
  - `isEmpty()` — check whether the priority queue is empty

> Note: The ordered array implementation prioritizes simplicity, while the heap-based version is more efficient for repeated insert/extract operations.

## Usage

Run the project using Node.js:

```bash
node app.js
```

The script includes example usage for:
- `LinkedListQueue`
- `MinHeapPQ`
- `OrderedArrayPQ`

## Implementation Notes

- `LinkedListQueue` is implemented with node objects that store `data` and a `next` pointer.
- `MinHeapPQ` maintains heap order using `bubbleUp()` and `bubbleDown()` helper methods.
- `OrderedArrayPQ` preserves sorted order by sorting the array on every insert.

## Edge Cases Covered

- Attempting to dequeue from an empty queue logs a message and returns `null`.
- Attempting to extract from an empty priority queue logs a message and returns `null`.
- The array-based queue functionality was described in the project requirements, but the current `app.js` demonstrates the linked list variant and both priority queue variants.

## Learning Objectives

- Compare fixed-size array and dynamic list queue approaches.
- Understand min-heap operations and the cost of maintaining heap invariants.
- See how ordered arrays can implement priority queues with simpler logic but higher insertion cost.
- Recognize how implementation choice affects performance and application behavior.
