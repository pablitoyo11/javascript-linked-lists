// main.js
const LinkedList = require("./linkedlist"); // Import the LinkedList class

// Create an instance of LinkedList
const list = new LinkedList();

// Append values to the list
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

// Print the list after appending
console.log("List after appending nodes:");
console.log(list.toString()); // Expected: ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null

// Test removing a node by index
list.removeAt(2); // Remove "parrot" at index 2
console.log("\nList after removing node at index 2 (parrot):");
console.log(list.toString()); // Expected: ( dog ) -> ( cat ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null

// Test removing the head node
list.removeAt(0); // Remove "dog" at index 0
console.log("\nList after removing head node (dog):");
console.log(list.toString()); // Expected: ( cat ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null

// Test removing the last node
list.removeAt(3); // Remove "turtle" at the last index
console.log("\nList after removing the last node (turtle):");
console.log(list.toString()); // Expected: ( cat ) -> ( hamster ) -> ( snake ) -> null
