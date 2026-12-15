# Deploying the RepoPilot website

The website is a static site in the site/ directory and is deployed with GitHub Actions.

## One-time GitHub setting

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open **Actions → Deploy RepoPilot website**.
5. Choose **Run workflow** on the main branch, or push a change under site/.

The workflow uses the GitHub Pages deployment actions. The connected GitHub integration can publish repository files but cannot create the Pages site in repository settings, so this one-time setting must be confirmed by a repository administrator.

After a successful deployment, the site should be available at:

https://flotheunissen.github.io/open-source-ai-project/

If GitHub reports that Pages is not enabled, return to **Settings → Pages** and confirm that **GitHub Actions** is selected as the source.
