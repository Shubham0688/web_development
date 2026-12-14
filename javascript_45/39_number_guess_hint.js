const secret = 37;
const guess = 42;
if (guess === secret) console.log("Correct guess!");
else if (guess > secret) console.log("Your guess is too high.");
else console.log("Your guess is too low.");
