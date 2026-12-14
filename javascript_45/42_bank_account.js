let balance = 2500;

function deposit(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
        return "Invalid deposit amount";
    }

    balance += amount;
    return balance;
}

function withdraw(amount) {
    if (!Number.isFinite(amount) || amount <= 0) {
        return "Invalid withdrawal amount";
    }

    if (amount > balance) {
        return "Insufficient balance";
    }

    balance -= amount;
    return balance;
}

console.log("Initial balance:", balance);
console.log("After deposit:", deposit(1000));
console.log("After withdrawal:", withdraw(700));
console.log("Final balance:", balance);
