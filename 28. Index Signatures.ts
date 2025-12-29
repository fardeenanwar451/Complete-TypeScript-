// Index signatures allow objects to have dynamic keys with fixed value types.
// This is useful when you don't know all the property names in advance, but you do know the type of the values.

// Basic Index Signature
interface StringArray {
  [index: number]: string; // Index signature
}
let myArray: StringArray = ["Hello", "World"];
console.log(myArray[0]); // Output: Hello
console.log(myArray[1]); // Output: World

// Index Signature with different key type
interface NumberDictionary {
  [key: string]: number; // Index signature
}
let myDict: NumberDictionary = {
  apples: 5,
  bananas: 10,
};
console.log(myDict["apples"]); // Output: 5
console.log(myDict["bananas"]); // Output: 10

// Key type must be string or number or symbol
