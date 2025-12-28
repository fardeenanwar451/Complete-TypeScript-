interface Person {
    name: string;
    age: number;
    address?: string; // Optional property
}

let employee: Person = {
    name: "Alice",
    age: 28
};
console.log(`Employee Name: ${employee.name}, Age: ${employee.age}`);

// Extending Interfaces
interface Employee extends Person { // Extending Person interface
    employeeId: number; // New property for Employee interface
}

let newEmployee: Employee = {
    name: "Bob",
    age: 35,
    employeeId: 1234
};
console.log(`Employee Name: ${newEmployee.name}, Age: ${newEmployee.age}, ID: ${newEmployee.employeeId}`);

//Type Aliases
type ID = string | number; // Type alias for ID

let userId: ID = "user_01";
let orderId: ID = 1001;

console.log(`User ID: ${userId}, Order ID: ${orderId}`);

// Function Types with Interfaces
interface MathOperation {
    (x: number, y: number): number; // Function signature
}
let add: MathOperation = function (x: number, y: number): number {
    return x + y;
};
console.log(`Addition Result: ${add(5, 10)}`);