// env-check.js
// Verifies that the development environment is set up correctly.

const os = require("os");
const { execSync } = require("child_process");

function getVersion(command) {
  try {
    return execSync(command, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch (error) {
    return "NOT INSTALLED";
  }
}

const checks = {
  "Node.js": process.version,
  "npm": getVersion("npm --version"),
  "Git": getVersion("git --version"),
  "VS Code (code command)": getVersion("code --version").split("\n")[0],
  "Operating system": `${os.type()} ${os.release()} (${os.arch()})`,
  "Current folder": process.cwd(),
  "User": os.userInfo().username,
};

console.log("=== Environment Check ===\n");

let allGood = true;
for (const [tool, result] of Object.entries(checks)) {
  const ok = result !== "NOT INSTALLED";
  if (!ok) allGood = false;
  console.log(`${ok ? "[OK]     " : "[MISSING]"} ${tool}: ${result}`);
}

console.log(
  allGood
    ? "\nEverything is installed. You are ready to code!"
    : "\nSome tools are missing. See README.md for install steps."
);
