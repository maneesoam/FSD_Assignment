# Experiment 10 — Push to GitHub
1. Create an empty GitHub repository, e.g. `NodeJS-10-Experiments`. Do not initialize it with another README.
2. Open PowerShell in the main folder containing this README.
3. Run:
```powershell
git init
git add .
git status
git commit -m "Add Node.js lab experiments 1 to 10"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/NodeJS-10-Experiments.git
git push -u origin main
```
Replace `YOUR_USERNAME` with your GitHub username and use the exact URL GitHub gives you.

If `origin` already exists:
```powershell
git remote -v
git remote set-url origin https://github.com/YOUR_USERNAME/NodeJS-10-Experiments.git
git push -u origin main
```
Check that `.env` and `node_modules` are not pushed. `.gitignore` excludes both. Never upload your actual database password or connection string.
