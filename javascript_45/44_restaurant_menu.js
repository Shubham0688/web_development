const menu = { burger: 120, pizza: 250, sandwich: 90 };
console.log("Restaurant Menu");
for (const [item, price] of Object.entries(menu)) {
  console.log(`${item}: ₹${price}`);
}
