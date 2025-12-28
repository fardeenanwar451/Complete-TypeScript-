// Inheritence in TypeScript

class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    makeSound(): void {
        console.log(`${this.name} makes a sound.`);
    }
}

class Dog extends Animal {
    breed: string;
    constructor(name: string, breed: string) {
        super(name);
        this.breed = breed;
    }
    makeSound(): void {
        console.log(`${this.name} barks.`);
    }
}

let myDog = new Dog("Buddy", "Golden Retriever");
myDog.makeSound();
console.log(`Breed: ${myDog.breed}`);

class Cat extends Animal {
    color: string;
    constructor(name: string, color: string) {
        super(name);
        this.color = color;
    }
    makeSound(): void {
        console.log(`${this.name} meows.`);
    }
}

let myCat = new Cat("Whiskers", "Tabby");
myCat.makeSound();
console.log(`Color: ${myCat.color}`);

// Demonstrating polymorphism
let animals: Animal[] = [new Dog("Rex", "German Shepherd"), new Cat("Mittens", "Siamese")];
animals.forEach(animal => animal.makeSound());
// Output:
// Buddy barks.
// Breed: Golden Retriever
// Whiskers meows.
// Color: Tabby
// Rex barks.
// Mittens meows.   

