# Janani S — Developer Portfolio

A responsive personal portfolio built with React + Vite. It includes an introduction, education, ECE and software skills, projects, internships, certifications, achievements and contact links.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the `janani-portfolio` folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This project is configured for a repository named **janani-portfolio**.

1. Create a public GitHub repository named `janani-portfolio`.
2. In this project folder, run:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/Jananiselvakumar/janani-portfolio.git
git push -u origin main
```

3. Deploy the site:

```bash
npm run deploy
```

4. In GitHub, open **Settings → Pages** and check that the deployment source is **Deploy from a branch**, branch **gh-pages**, folder **/(root)**. If the `gh-pages` branch appears after deployment, select it and save.
5. Your site should be available at:

`https://jananiselvakumar.github.io/janani-portfolio/`

Allow a few minutes for the first deployment.

### If you choose a different repository name

Update the `base` value in `vite.config.js` to `'/YOUR-REPOSITORY-NAME/'` before building and deploying.

## Personalize

- Update profile/contact details and project descriptions in `src/App.jsx`.
- Update colours and layout in `src/App.css` and `src/index.css`.
- Add a profile image or resume in `public/` if you want to include them later.

## Notes

- This is a frontend-only static portfolio; no backend or database is required.
- Project details are based on the information currently available and can be expanded as you provide more accurate descriptions.
- The hero keeps the original large `J.` monogram card. A separate original vector cartoon illustration (`public/janani-cartoon.svg`) appears near the bottom of the website with a hover interaction. No real photograph is used in the site.
