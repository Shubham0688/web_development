let a = 0, b = 1;
const sequence = [];
for (let i = 0; i < 10; i++) {
  sequence.push(a);
  [a, b] = [b, a + b];
}
console.log("Fibonacci sequence:", sequence.join(", "));
