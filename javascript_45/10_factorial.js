const number = 5;

function factorial(value) {
    if (!Number.isInteger(value) || value < 0) {
        return "Enter a non-negative integer";
    }

    let result = 1;

    for (let i = 2; i <= value; i++) {
        result *= i;
    }

    return result;
}

console.log(`Factorial of ${number}:`, factorial(number));
