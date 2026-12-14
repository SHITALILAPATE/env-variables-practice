// variables.js
// A tour of JavaScript variables: let, const, var, data types, scope, coercion.

console.log("=== 1. let, const and var ===");
const appName = "Variables Playground"; // const: cannot be reassigned
let score = 10;                         // let: can be reassigned
var oldStyle = "avoid var in new code"; // var: older, function-scoped

score = score + 5;
console.log(appName, "| score:", score, "|", oldStyle);

try {
  // appName = "Other"; // would throw: Assignment to constant variable
  eval('appName = "Other"');
} catch (error) {
  console.log("Reassigning a const fails ->", error.message);
}

console.log("\n=== 2. Data types ===");
const examples = {
  string: "Hello",
  number: 42,
  decimal: 3.14,
  boolean: true,
  nothing: null,
  notSet: undefined,
  list: [1, 2, 3],
  object: { name: "Asha", age: 20 },
};
for (const [label, value] of Object.entries(examples)) {
  console.log(`${label.padEnd(8)} -> value: ${JSON.stringify(value)} | typeof: ${typeof value}`);
}

console.log("\n=== 3. Template strings ===");
const firstName = "Asha";
const age = 20;
console.log(`My name is ${firstName} and next year I will be ${age + 1}.`);

console.log("\n=== 4. Scope ===");
let globalMessage = "I am global";
function showScope() {
  let localMessage = "I am local to the function";
  console.log(globalMessage);
  console.log(localMessage);
}
showScope();
if (true) {
  let blockScoped = "I only exist inside this block";
  console.log(blockScoped);
}
console.log("typeof blockScoped outside block:", typeof blockScoped);

console.log("\n=== 5. Type coercion gotchas ===");
console.log('"5" + 3  =', "5" + 3, "(string joined)");
console.log('"5" - 3  =', "5" - 3, "(number math)");
console.log("Number('42') =", Number("42"));
console.log("0.1 + 0.2 =", 0.1 + 0.2, "(floating point!)");
console.log("5 == '5' :", 5 == "5", "| 5 === '5' :", 5 === "5", "(prefer ===)");

console.log("\n=== 6. Environment variables ===");
const greeting = process.env.GREETING || "Hello (default, GREETING not set)";
console.log(greeting);
