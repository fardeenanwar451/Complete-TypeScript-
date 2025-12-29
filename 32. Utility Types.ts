// Utility types are built-in TS types that help you transform existing types without rewriting them.
// They are especially useful for manipulating object types and ensuring type safety in various scenarios.

// Partial<Type>
// Makes all properties in Type optional.
interface Todo {
  title: string;
  description: string;
  completed: boolean;
}   
type PartialTodo = Partial<Todo>;
const todo1: PartialTodo = {
  title: "Learn TypeScript",
}; // description and completed are optional


// Required<Type>   
// Makes all properties in Type required.
type RequiredTodo = Required<PartialTodo>;
const todo2: RequiredTodo = {   
    title: "Learn TypeScript",
    description: "Understand utility types",
    completed: false,
}; // All properties are required


// Readonly<Type>
// Makes all properties in Type readonly.
type ReadonlyTodo = Readonly<Todo>;
const todo3: ReadonlyTodo = {
    title: "Learn TypeScript",
    description: "Understand utility types",
    completed: false,
};
// todo3.completed = true; // ❌ Error: Cannot assign to 'completed' because it is a read-only property.

// Pick<Type, Keys>
// Creates a type by picking a set of properties Keys from Type.
type TodoTitleAndStatus = Pick<Todo, "title" | "completed">;
const todo4: TodoTitleAndStatus = {
    title: "Learn TypeScript",
    completed: false,
};

