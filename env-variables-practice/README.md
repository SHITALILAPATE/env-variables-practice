# Environment Setup and Variables: Practice Project

A small Node.js project that shows I can set up a development environment
(Windows + VS Code + PowerShell) and use variables in JavaScript.

## What is inside

| File | Purpose |
|------|---------|
| `src/env-check.js` | Checks Node, npm, Git, VS Code and OS details |
| `src/variables.js` | Demonstrates let/const/var, types, scope, coercion, env variables |
| `src/profile-card.js` | Small app using variables and command-line input |
| `src/index.js` | Runs everything in order |

## Environment setup (Windows)

1. Install **Node.js LTS** from https://nodejs.org (includes npm).
2. Install **Git** from https://git-scm.com.
3. Install **VS Code** from https://code.visualstudio.com
   (tick "Add to PATH" during install so the `code` command works).
4. Open PowerShell and verify:
   ```powershell
   node --version
   npm --version
   git --version
   ```
5. Unzip this project, then:
   ```powershell
   cd env-variables-practice
   code .
   ```

## Run it

```powershell
npm start                # run everything
npm run check            # environment check only
npm run variables        # variables tour only
node src/profile-card.js "Your Name" "Your City" 3
```

Try an environment variable (PowerShell):
```powershell
$env:GREETING = "Namaste!"
npm run variables
```

## Publish to GitHub (for submission)

```powershell
git init
git add .
git commit -m "Environment setup and variables practice"
git branch -M main
git remote add origin https://github.com/<your-username>/env-variables-practice.git
git push -u origin main
```
Submit the repository link.
