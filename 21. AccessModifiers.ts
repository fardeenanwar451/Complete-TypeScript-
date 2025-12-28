// Access Modifiers control who can access what inside a class

// Public: By default, all members of a class are public. They can be accessed from anywhere.
// Accessed from outside the class, inside the class, and in derived classes.

class Car {
  public Color: string;
  public ModelNumber: number;
    constructor(public name: string) {  
        this.Color = "Red";
        this.ModelNumber = 2020;
    }
    public displayInfo() {
        console.log(`Car Name: ${this.name}, Color: ${this.Color}, Model Number: ${this.ModelNumber}`);
    }
}

const myCar = new Car("Toyota");
myCar.displayInfo(); // Accessible

// Private: Members marked as private can only be accessed within the class itself.
// Not accessible from outside the class or in derived classes.

class BankAccount {
  private balance: number;
    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }   
    public deposit(amount: number) {
        this.balance += amount;
    }
    public getBalance() {
        return this.balance;
    }
}

const myAccount = new BankAccount(1000);
myAccount.deposit(500);
console.log(`Balance: ₹${myAccount.getBalance()}`); // Accessible
// console.log(myAccount.balance); // Error: Property 'balance' is private

// Protected: Members marked as protected can be accessed within the class and in derived classes, but not from outside.

class Person {  
    protected name: string;
    constructor(name: string) {
        this.name = name;
    }
}

class Employee extends Person {
    private employeeId: number;
    constructor(name: string, id: number) {
        super(name);
        this.employeeId = id;
    }
    public displayInfo() {
        console.log(`Employee Name: ${this.name}, ID: ${this.employeeId}`); // Accessible
    }
}
const emp = new Employee("Alice", 1234);
emp.displayInfo();
// console.log(emp.name); // Error: Property 'name' is protected



// Practice Example

class User {
  public username: string;
  protected email: string;
  private password: string;

  constructor(username: string, email: string, password: string) {
    this.username = username;
    this.email = email;
    this.password = password;
  }

  login(inputPassword: string) {
    return inputPassword === this.password;
  }
}

class Admin extends User {
  showEmail() {
    console.log(this.email); // ✅ protected
  }

  showPassword() {
    // console.log(this.password); ❌ private
  }
}

const user = new User("fardeen", "abc@gmail.com", "1234");

console.log(user.username); // ✅ public
//console.log(user.email);    // ❌ protected
//onsole.log(user.password); // ❌ private
