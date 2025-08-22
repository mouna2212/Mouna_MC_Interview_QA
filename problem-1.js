// Problem-1: Create a small calculator which performs operations such as Addition,
// Subtraction, Multiplication and Division using class.
// Calculator inputs :> ‘a’, ‘b’ and ‘type of operation’
// Datatype :> ‘a’ = double, ‘b’ = double, ‘type of operation’ = string


class Calculator {
    constructor(a, b, operation) {
        this.a = parseFloat(a);   // ensure double
        this.b = parseFloat(b);
        this.operation = operation.toLowerCase();
    }

    calculate() {
        switch (this.operation) {
            case "add":
                return this.a + this.b;
            case "sub":
                return this.a - this.b;
            case "mul":
                return this.a * this.b;
            case "div":
                return this.b !== 0 ? this.a / this.b : "Error: Division by zero";
            default:
                return "Error: Invalid operation";
        }
    }
}

// Example usage:
let calc1 = new Calculator(10.5, 2.5, "add");
console.log(calc1.calculate()); // 13.0

let calc2 = new Calculator(10.5, 2.5, "div");
console.log(calc2.calculate()); // 4.2
