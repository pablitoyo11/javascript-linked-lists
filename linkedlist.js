// LinkedList.js (or any other name you'd like to give this file)

class Node {
  constructor(value = null) {
    this.value = value; // Node's value
    this.nextNode = null; // Pointer to the next node
  }
}

class LinkedList {
  constructor() {
    this.head = null; // The head (first) node of the list
    this.length = 0; // Length of the list (number of nodes)
  }

  // append(value) adds a new node containing value to the end of the list.
  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode; // if the list is empty, make the new node the head
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode; // move to the last node
      }
      current.nextNode = newNode; // append the new node at the end
    }
    this.length++; // increment the list length
  }

  // prepend(value) adds a new node containing value to the start of the list.
  prepend(value) {
    const newNode = new Node(value);
    newNode.nextNode = this.head; // point the new node to the current head
    this.head = newNode; // update the head to be the new node
    this.length++; // increment the list length
  }

  // size() returns the total number of nodes in the list.
  size() {
    return this.length; // simply return the current length
  }

  // head() returns the value of the first node in the list.
  head() {
    if (!this.head) return undefined; // if the list is empty, return undefined
    return this.head.value;
  }

  // tail() returns the value of the final node in the list.
  tail() {
    if (!this.head) return undefined; // if the list is empty, return undefined
    let current = this.head;
    while (current.nextNode) {
      current = current.nextNode; // go to the last node
    }
    return current.value;
  }

  // at(index) returns the value of the node at the given index.
  at(index) {
    if (index < 0 || index >= this.length) return undefined; // index is out of bounds
    let current = this.head;
    let count = 0;
    while (current) {
      if (count === index) return current.value; // if we find the index, return its value
      current = current.nextNode;
      count++;
    }
  }

  // pop() removes the head node and returns its value.
  pop() {
    if (!this.head) return undefined; // if the list is empty, return undefined
    const value = this.head.value;
    this.head = this.head.nextNode; // make the next node the new head
    this.length--; // decrement the list length
    return value;
  }

  // contains(value) returns true if the value is in the list, false otherwise.
  contains(value) {
    let current = this.head;
    while (current) {
      if (current.value === value) return true;
      current = current.nextNode;
    }
    return false;
  }

  // findIndex(value) returns the index of the node containing the value.
  findIndex(value) {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.value === value) return index;
      current = current.nextNode;
      index++;
    }
    return -1;
  }

  // toString() represents the list as a string.
  toString() {
    if (!this.head) return ""; // return an empty string if the list is empty
    let result = "";
    let current = this.head;
    while (current) {
      result += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    result += "null";
    return result;
  }

  // insertAt(index, ...values) inserts nodes at a specific index.
  insertAt(index, ...values) {
    if (index < 0 || index > this.length)
      throw new RangeError("Index out of bounds");
    const newNodes = values.map((value) => new Node(value)); // create nodes for each value
    if (index === 0) {
      // inserting at the head
      newNodes[newNodes.length - 1].nextNode = this.head;
      this.head = newNodes[0];
    } else {
      let current = this.head;
      let count = 0;
      while (count < index - 1) {
        current = current.nextNode;
        count++;
      }
      newNodes[newNodes.length - 1].nextNode = current.nextNode;
      current.nextNode = newNodes[0];
    }
    this.length += newNodes.length; // update the length
  }

  // removeAt(index) removes the node at a specific index.
  removeAt(index) {
    if (index < 0 || index >= this.length)
      throw new RangeError("Index out of bounds");
    if (index === 0) {
      this.head = this.head.nextNode;
    } else {
      let current = this.head;
      let previous = null;
      let count = 0;
      while (count < index) {
        previous = current;
        current = current.nextNode;
        count++;
      }
      previous.nextNode = current.nextNode; // remove the node
    }
    this.length--; // decrement the length
  }
}

module.exports = LinkedList; // export the LinkedList class
