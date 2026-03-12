// Queues are used in:
// 	•	task scheduling
// 	•	breadth-first search (graphs)
// 	•	operating systems
// 	•	message queues
// 	•	streaming systems

// A Queue follows the rule:
// FIFO
// First In First Out

// Front → [A, B, C, D] ← Rear

// enqueue [5, 8, 3]
// dequeue [5, 8, 3]

// Front → [8, 3]

enqueue   push()
dequeue   shift()

let queue = []

queue.push(4)
queue.push(7)
queue.push(2)

queue.shift()

[7,2]

// Queues appear everywhere in systems.
// Task Scheduling
// Operating systems schedule tasks using queues.

// In a queue, elements are always added to the rear, not the front.
enqueue(3)
enqueue(6)
enqueue(1)
dequeue()
enqueue(9)
dequeue()

[3,6,1]
Dequeue 
[6,1]
[6,1,9]
Dequeue 
[1,9]

// very important queue rule :
// enqueue → add to rear
// dequeue → remove from front

// test 
enqueue(5)
enqueue(2)
enqueue(7)
dequeue()
enqueue(4)

[5,2,7]
[2,7]
[2,7,4]

// code level analysis
class Queue {
   constructor() {
      this.items = []
   }

   enqueue(value) {
      this.items.push(value)
   }

   dequeue() {
      return this.items.shift
   }

   peek() {
      return this.items[0]
   }

   size() {
      return this.items.length
   }

   isEmpty() {
      return this.items.length === 0
   }
}

// Queues unlock an important algorithm:
// Breadth First Search (BFS)

// BFS is used in:
// 	•	shortest path problems
// 	•	Google Maps navigation
// 	•	social network connections
// 	•	web crawling
// 	•	AI search algorithms

// This is a very important algorithm concept.

// What You Have Learned So Far (Big Picture)

// You now understand core data structures + algorithm patterns:

// Algorithm Patterns
// 	•	Binary Search → O(log n)
// 	•	Two Pointers → O(n)
// 	•	Sliding Window → O(n)
// 	•	Hashing → O(1) lookup
// 	•	Divide & Conquer → O(n log n)

