// Decorators are special functions that modify classes, methods, properties or parameters.
// They are prefixed with an "@" symbol and are applied just before the declaration they modify.

// Decorators are experimental and need to be enabled in tsconfig.json with "experimentalDecorators": true

// Class Decorator
function Logger(constructor: Function) {
  console.log("Class created:", constructor.name);
}

@Logger
class User {
  name = "Fardeen";
}
const user = new User(); // Output: Class created: User

// Method Decorator
function LogMethod(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  console.log("Method called:", propertyKey);
}

class Service {
 // @LogMethod
  fetchData() {}
}
