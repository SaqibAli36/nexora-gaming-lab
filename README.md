# Nexora Gaming Lab website

Static site (HTML/CSS/JS, no build step).

## Publish on GitHub Pages
1. Create a repo (e.g. `nexora-gaming-lab`) and upload everything in this folder (keep `index.html` at the top level).
2. Repo > Settings > Pages > Source: "Deploy from a branch" > Branch: `main` / `(root)` > Save.
3. Your site goes live at `https://<username>.github.io/nexora-gaming-lab/` in about a minute.

## Edit content
Everything (games, download links, social links, email) is in `js/config.js`.
- Add an APK/PC build: put the file in `downloads/` or a GitHub Release, then set its `url`.
- Games over 100 MB must go through GitHub Releases.
- iOS cannot be installed from a plain file; use TestFlight or the App Store link.

## Structure
index.html · css/style.css · js/(config, main, engine3d).js · assets/ (logo, founders)
