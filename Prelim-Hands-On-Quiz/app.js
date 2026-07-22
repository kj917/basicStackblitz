const calc = require('./calculation');

const ratePerHour = 300;
const hoursPerDay = 4;
const daysWorked = 6;

const sss = 1200;
const pagIbig = 300;
const philHealth = 400;

const totalHours = calc.multiply(hoursPerDay, daysWorked);
const grossIncome = calc.multiply(totalHours, ratePerHour);

const tax = calc.multiply(grossIncome, 0.1);

const ded1 = calc.add(tax, sss);
const ded2 = calc.add(ded1, pagIbig);
const totalDeductions = calc.add(ded2, philHealth);

const netSalary = calc.subtract(grossIncome, totalDeductions);

console.log(`The gross income is ${grossIncome}.`);
console.log(`Tax: ${tax}`);
console.log(`SSS: ${sss}`);
console.log(`Pag-Ibig fund: ${pagIbig}`);
console.log(`PhilHealth: ${philHealth}`);
console.log(`Total deductions: ${totalDeductions}`);
console.log(`The net salary is ${netSalary}.`);
