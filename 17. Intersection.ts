// Intersection Types
interface BusinessPartner {
    name: string;
    credit: number;
}
interface Identity {
    id: number;
    name: string;
}
type Employee = BusinessPartner & Identity;

let e: Employee = {
    id: 1,
    name: "John Doe",
    credit: 200
};
console.log(`Employee Name: ${e.name}, ID: ${e.id}, Credit: ${e.credit}`);