// Class and Object Example
// A class is a blueprint for creating objects. It encapsulates data for the object and methods to manipulate that data.
// A class describes what properties and methods an object will have. It does not represent a real object

// class Car {
//   name: string;
//   Color: string;
//   ModelNumber: number;
// }

// Object is the actuaal thing built from the class blueprint. It is an instance of a class.
// let Car1: Car = new Car();
// Car1.name = "Toyota";
// Car1.Color = "Red";
// Car1.ModelNumber = 2020;

// const Car2 = new Car();
// Car2.name = "Honda";
// Car2.Color = "Blue";
// Car2.ModelNumber = 2021;

// console.log(`Car 1: ${Car1.name}, Color: ${Car1.Color}, Model Number: ${Car1.ModelNumber}`);
// console.log(`Car 2: ${Car2.name}, Color: ${Car2.Color}, Model Number: ${Car2.ModelNumber}`);

// Constructor is a special method that is called when an object is instantiated. It is used to initialize the object's properties.
class Student {
  name: string;
  age: number;
  rollNumber: number;

  constructor(name: string, age: number, rollNumber: number) {
    this.name = name;
    this.age = age;
    this.rollNumber = rollNumber;
  }
}
const student1 = new Student("Rahul", 20, 101);
const student2 = new Student("Ayesha", 19, 102);
console.log(`Student 1: ${student1.name}, Age: ${student1.age}, Roll Number: ${student1.rollNumber}`);


// This keyword refers to the current instance of the class. It is used to access properties and methods of the class within its own methods.

//Full Practice Example
class BankAccount {
  accountHolder: string;
  balance: number;

  constructor(name: string, balance: number) {
    this.accountHolder = name;
    this.balance = balance;
  }

  deposit(amount: number) {
    this.balance += amount;
  }

  withdraw(amount: number) {
    this.balance -= amount;
  }

  showBalance() {
    console.log(`${this.accountHolder} balance: ₹${this.balance}`);
  }
}


const acc1 = new BankAccount("Fardeen", 5000);
const acc2 = new BankAccount("Aman", 3000);


acc1.deposit(2000);
acc1.showBalance(); // ₹7000

acc2.withdraw(1000);
acc2.showBalance(); // ₹2000

