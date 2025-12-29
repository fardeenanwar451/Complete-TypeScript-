// Namespaces group related code to avoid naming conflicts
// Old school alternative to modules

namespace MathUtils {
  export function add(a: number, b: number) {
    return a + b;
  }
}
namespace StringUtils {
  export function concatenate(a: string, b: string) {
    return a + b;
  }
}

// Using the namespaces
const sum = MathUtils.add(5, 10);
console.log(`Sum: ${sum}`); // Output: Sum: 15
const combinedString = StringUtils.concatenate("Hello, ", "World!");
console.log(`Combined String: ${combinedString}`); // Output: Combined String: Hello, World!

// Without export, the function would not be accessible outside the namespace

// Nested Namespaces
namespace Outer {
  export namespace Inner {
    export function greet(name: string) {
      return `Hello, ${name}!`;
    }
    }
}

const greeting = Outer.Inner.greet("Fardeen");
console.log(greeting); // Output: Hello, Fardeen!