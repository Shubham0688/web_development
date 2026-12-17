const text = "JavaScript is amazing";
const count = (text.match(/[aeiou]/gi) || []).length;
console.log("Text:", text);
console.log("Vowel count:", count);
