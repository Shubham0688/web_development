const marks = [78, 85, 92, 67, 88];
const average = marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
console.log("Average marks:", average);
