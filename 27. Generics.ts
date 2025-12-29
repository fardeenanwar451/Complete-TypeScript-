// Template 

// function functionName<T>(value: T): T {
//   return value;
// }


// Generics let you  write reusable code that works with many different types, while keeping type safety.
// Imagine a box that can hold any item, but you want to ensure that once you put something in the box, you know exactly what type it is when you take it out.

// Problem without Generics
function identity(value: any) {
  return value;
}

const result = identity("Hello");
result.toUpperCase(); // ❌ TypeScript can't help you
// Here, TypeScript treats result as 'any', so it can't provide type safety.

// Solution with Generics
function genericIdentity<T>(value: T): T {
  return value;
}
const genericResult = genericIdentity<string>("Hello");
genericResult.toUpperCase(); // ✅ TypeScript knows it's a string

// <T> is a placeholder for a type that will be specified later.

// Generics with Arrays
function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}
const numbers = [1, 2, 3];
const firstNumber = getFirstElement<number>(numbers);
console.log(firstNumber); // 1
const strings = ["a", "b", "c"];
const firstString = getFirstElement<string>(strings);
console.log(firstString); // "a"

// More than one placeholder
function pair<T, U>(first: T, second: U) {
  return [first, second];
}
pair(1, "Hello"); // [number, string]
pair<string, boolean>("Test", true); // [string, boolean]

// Generics with objects
function printName<T extends { name: string }>(obj: T) {
  console.log(obj.name);
}

printName({ name: "Fardeen", age: 22 });

// Generics with Interfaces
interface Box<T> {
  content: T;
}
const stringBox: Box<string> = { content: "Hello" };
const numberBox: Box<number> = { content: 123 };
console.log(stringBox.content); // "Hello"
console.log(numberBox.content); // 123

// Generics with Classes
class Container<T> {
  private items: T[] = [];

  addItem(item: T) {
    this.items.push(item);
  }
    getItems(): T[] {   
    return this.items;
  }
}

const stringContainer = new Container<string>();
stringContainer.addItem("Hello");
stringContainer.addItem("World");
console.log(stringContainer.getItems()); // ["Hello", "World"]