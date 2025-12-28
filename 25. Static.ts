// Static keyword
class Car {
  static numberOfWheels: number = 4; // Static property
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    // Static method
    static getNumberOfWheels(): number {
        return Car.numberOfWheels;
    }
}

let myCar = new Car("Toyota");
console.log(`Car Name: ${myCar.name}`);
console.log(`Number of Wheels: ${Car.getNumberOfWheels()}`); // Accessing static method without creating an instance
