const now = new Date();
const time = now.toLocaleTimeString("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true
});
console.log("Digital Clock:", time);
