const year = 2028;
const isLeapYear = (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);
console.log(year, isLeapYear ? "is a leap year" : "is not a leap year");
