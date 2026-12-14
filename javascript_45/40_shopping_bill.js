const cart = [
  { item: "Pen", price: 10, quantity: 3 },
  { item: "Notebook", price: 50, quantity: 2 },
  { item: "Pencil", price: 5, quantity: 4 }
];
let total = 0;
cart.forEach(product => {
  const amount = product.price * product.quantity;
  total += amount;
  console.log(`${product.item}: ₹${amount}`);
});
console.log("Total bill: ₹" + total);
