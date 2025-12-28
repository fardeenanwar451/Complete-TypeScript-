// Enum
enum Direction {
    Up = 1,
    Down,
    Left,
    Right
}

let move: Direction = Direction.Left;
console.log(`Move Direction: ${move}`); // Output: Move Direction: 3
enum Status {
    Active = "ACTIVE",
    Inactive = "INACTIVE",
    Pending = "PENDING"
}
let userStatus: Status = Status.Active;
console.log(`User Status: ${userStatus}`); // Output: User Status: ACTIVE