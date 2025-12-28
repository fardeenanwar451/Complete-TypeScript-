// Types

type Student = {
    name: string;
    age: number;
    isEnrolled: boolean;
};
let student1: Student = {
    name: "John",
    age: 20,
    isEnrolled: true
};
console.log(`Student Name: ${student1.name}, Age: ${student1.age}, Enrolled: ${student1.isEnrolled}`);