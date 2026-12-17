const student = { name: "Riya", marks: [80, 75, 90, 85] };
const total = student.marks.reduce((sum, mark) => sum + mark, 0);
const average = total / student.marks.length;
console.log("Student:", student.name);
console.log("Total marks:", total);
console.log("Average:", average);
console.log("Result:", average >= 40 ? "Pass" : "Fail");
