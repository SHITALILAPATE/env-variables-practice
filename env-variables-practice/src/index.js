// index.js - runs every part of the project in order.
const { execSync } = require("child_process");
const path = require("path");

for (const file of ["env-check.js", "variables.js", "profile-card.js"]) {
  console.log(`\n##### Running ${file} #####\n`);
  console.log(execSync(`node "${path.join(__dirname, file)}"`, { encoding: "utf8" }));
}
