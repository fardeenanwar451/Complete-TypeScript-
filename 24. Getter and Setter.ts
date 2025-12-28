// Getter and Setter in TypeScript
class Person {
    private _name: string;
    private _age: number;

    constructor(name: string, age: number) {
        this._name = name;
        this._age = age;
    }
    // Getter for name
    public get name(): string {
        return this._name;
    }
    // Setter for name
    public set name(newName: string) {
        this._name = newName;
    }
    // Getter for age
    public get age(): number {
        return this._age;
    }
    // Setter for age
    public set age(newAge: number) {
        if (newAge >= 0) {
            this._age = newAge;
        } else {
            console.log("Age cannot be negative.");
        }
    }
}

let person = new Person("Alice", 30);
console.log(`Name: ${person.name}, Age: ${person.age}`); // Using getters
person.name = "Bob"; // Using setter
person.age = 35; // Using setter
console.log(`Updated Name: ${person.name}, Updated Age: ${person.age}`);
person.age = -5; // Trying to set a negative age
