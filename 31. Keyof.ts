// Key of gives you a union of all property names (keys) of a given type.

interface Person {
  name: string;
  age: number;
  location: string;
}
type PersonKeys = keyof Person; // "name" | "age" | "location"

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const person: Person = {
  name: "Alice",
  age: 30,
  location: "Wonderland",
};
const personName = getProperty(person, "name"); // Type is string
const personAge = getProperty(person, "age"); // Type is number 