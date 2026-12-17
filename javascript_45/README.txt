# 45 JavaScript Programs

These are 45 separate beginner-friendly JavaScript files. Each file prints a visible result in the terminal using `console.log()`.

## Run one file
Open a terminal in this folder and run:
```powershell
node 01_hello_world.js
```

## Add to your existing repository
1. Copy the `javascript_45` folder and `push_45.ps1` into the root of your existing `web1_development` repository.
2. Open PowerShell in the repository root.
3. Check the repository before pushing:
```powershell
git status
git remote -v
git branch --show-current
```
4. Run the script to create one commit and push per JavaScript file:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\push_45.ps1
```

The script expects the `origin` remote and current branch to already be configured. It does not create empty commits. It commits each of the 45 JavaScript files separately and pushes each commit separately.

If Git asks you to configure your identity, run:
```powershell
git config --global user.name "Your GitHub Name"
git config --global user.email "Your GitHub Email"
```
Use the email associated with your GitHub account if you want the commits attributed to that account.
