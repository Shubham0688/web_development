const word = "level";
const reversed = word.split("").reverse().join("");
console.log(word === reversed ? `${word} is a palindrome` : `${word} is not a palindrome`);
