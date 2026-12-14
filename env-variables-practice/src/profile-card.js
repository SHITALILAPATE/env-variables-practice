// profile-card.js
// Mini app using variables: prints a developer profile card and a tip calculator.
// Run with your own details:  node src/profile-card.js "Your Name" "Indore" 5

const name = process.argv[2] || "Your Name";
const city = process.argv[3] || "Your City";
const hoursPerDay = Number(process.argv[4]) || 2;

const daysPerWeek = 5;
const weeksUntilGoal = 12;
const totalHours = hoursPerDay * daysPerWeek * weeksUntilGoal;

const skills = ["Environment setup", "Variables", "Data types"];

const line = "=".repeat(40);
console.log(line);
console.log(`  DEVELOPER CARD`);
console.log(line);
console.log(`  Name   : ${name}`);
console.log(`  City   : ${city}`);
console.log(`  Skills : ${skills.join(", ")}`);
console.log(`  Study  : ${hoursPerDay} h/day x ${daysPerWeek} days x ${weeksUntilGoal} weeks`);
console.log(`  Total  : ${totalHours} hours of practice planned`);
console.log(line);

// Tip calculator
const billAmount = 1250;
const tipPercent = 10;
const people = 4;
const tip = (billAmount * tipPercent) / 100;
const perPerson = (billAmount + tip) / people;
console.log(`\nBill Rs ${billAmount} + ${tipPercent}% tip = Rs ${billAmount + tip}`);
console.log(`Split between ${people}: Rs ${perPerson.toFixed(2)} each`);
