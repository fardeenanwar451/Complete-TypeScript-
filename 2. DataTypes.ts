// Categories of Types in TypeScript
// Primitive, Object, Special, Advanced, Function

// Basic Type Annotations

let isHot: boolean = true; // This is a boolean type annotation

let temperature: number = 75; // This is a number type annotation

let ingredients: string[] = ["Tea leaves", "Spices", "Milk", "Sugar"]; // This is an array of strings type annotation

let preparation: (string | number)[] = ["Boil water", 5, "Add tea leaves", 3]; // This is an array of strings and numbers type annotation

// Tyoe annotation vs Inference


//Array Types
let arr = [1, 2, 3]; // TypeScript infers this as number[]
let names = ["Alice", "Bob", "Charlie"]; // TypeScript infers this as string[]
let mixed: (number | string)[] = [1, "two", 3, "four"]; // TypeScript infers this as (number | string)[]

let count: number[] = [1, 2, 3]; // Explicitly annotated as number[]
let fruits: string[] = ["apple", "banana", "cherry"]; // Explicitly annotated as string[]


//Tuple Types
let chaiOrder: [string, number, boolean] = ["Masala Chai", 2, true];
let anotherOrder: [string, number][] = [["Ginger Chai", 1], ["Cardamom Chai", 3]];


// Enum Types
enum Size {
    Small = "SMALL",
    Medium = "MEDIUM",
    Large = "LARGE"
}
let tshirtSize: Size = Size.Medium;

// Any Type
let randomValue: any = 10;
randomValue = "Hello";
randomValue = true;


// Unknown Type
let unknownValue: unknown = 10;
unknownValue = "Hello";

// To use unknownValue, we need to perform type checking
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}       


// Void Type
function logMessage(message: string): void {
    console.log(message);
}
logMessage("This is a void function");


// Null and Undefined Types
let u: undefined = undefined;
let n: null = null;


// Never Type
function throwError(message: string): never {
    throw new Error(message);
}


// Object Type
let person: { name: string; age: number } = {
    name: "John",
    age: 30
};
console.log(`Person Name: ${person.name}, Age: ${person.age}`);


// Union Types and Literal Types
let subs: number | string = '1M';

let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending';      
apiRequestStatus = 'success';