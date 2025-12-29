// Type Guards in TypeScript is a way to check the type of a variable at runtime.
// This helps the TypeScript compiler to narrow down the type of a variable within a specific scope.


function printValue(value: string | number) {
  //console.log(value.toUpperCase()); // ❌ Error
}
// Here TS doesn't know whether value is string or number, so it throws an error.
// Type Guards help to resolve this issue.

// Typeof is used to check primitive types
function printValueWithGuard(value: string | number) {
  if (typeof value === "string") {
    // Type guard
    console.log(value.toUpperCase()); // ✅ No Error
  } else {
    console.log(value.toFixed(2)); // ✅ No Error
  }
}
printValueWithGuard("Hello, TypeScript!");


// instanceof is used to check for objects created using classes
class Dog {
  bark() {
    console.log("Woof!");
  }
}

class Cat {
  meow() {
    console.log("Meow!");
  }
}

function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark(); // Dog
  } else {
    animal.meow(); // Cat
  }
}
makeSound(new Dog());
makeSound(new Cat());

// in operator is used to check for properties in objects
type Admin = {
  role: "admin";
  permissions: string[];
};

type User = {
  role: "user";
  email: string;
};

function printDetails(person: Admin | User) {
  if ("permissions" in person) {
    console.log(person.permissions); // Admin
  } else {
    console.log(person.email); // User
  }
}
printDetails({ role: "admin", permissions: ["read", "write"] });
printDetails({ role: "user", email: "user@example.com" });


// Custom Type Guard
function isString(value: any): value is string {
  return typeof value === "string";
}
function processValue(value: string | number) {
  if (isString(value)) {
    console.log(value.toUpperCase()); // string
  } else {
    console.log(value.toFixed(2)); // number
  }
}
processValue("Custom Type Guard");
processValue(123.456);