const x = 20;
const y = 5;

function calculate(a, b) {
    if (b === 0) {
        return "Division by zero is not allowed";
    }

    return {
        addition: a + b,
        subtraction: a - b,
        multiplication: a * b,
        division: a / b
    };
}

console.log("Calculation result:", calculate(x, y));
