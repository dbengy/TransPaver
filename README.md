# Benjamin Dagbey: Portfolio Website

A minimalist, responsive portfolio built with **React, Vite, Tailwind CSS, Framer Motion and Lucide icons**.
Sections: About Me · Skills · Projects · Contact, with light/dark mode.

---

## 1. Things to replace first

| What | Where |
|---|---|
| Profile photo | Save your picture as `public/images/profile.jpg` (a placeholder monogram shows until you do). Your existing `Profile_Use this.jpeg` can be renamed and moved here. |
| CV | Replace `public/cv/Benjamin-Dagbey-CV.pdf` with your real CV (same file name). |
| Email, LinkedIn, bio, headline | `src/data/profile.js` |
| Skills (add / remove / change level) | `src/data/skills.js` |
| Projects (add / remove / edit) | `src/data/projects.js` |
| Colours | `src/index.css` (the `:root` and `.dark` blocks) |
| Page title / SEO description | `index.html` |

Everything marked `TODO` in the data files, and every project with `placeholder: true` (shown on the site as a "Sample entry"), is sample content you must review. Only the thesis project and your biography reflect facts you provided. **Skill levels are illustrative. Please adjust them to reflect your real experience.**

### Adding a project
Open `src/data/projects.js`, copy one entry, give it a new `id`, and fill the fields. Remove `placeholder: true` once the content is real. To add a picture, put it in `public/images/projects/` and set `image: '/images/projects/name.jpg'`. Add `github: 'https://github.com/dbengy/repo'` to show the GitHub button.

### Adding a skill
Open `src/data/skills.js` and add `{ name: 'Skill name', level: 3 }` to a category (1 = Familiar … 4 = Advanced).

---

## 2. Run locally

```bash
npm install
npm run dev        # http://localhost:5173/TransPaver/
npm run build      # production build into /dist
npm run preview    # serve the production build locally
```

Requires Node 18 or newer.

---

## 3. Deploy to GitHub Pages

Your repository is `dbengy/TransPaver`, so the site will live at
**https://dbengy.github.io/TransPaver/** and `vite.config.js` already sets `base: '/TransPaver/'`.

> If you rename the repository, change the fallback in `vite.config.js`, or build with `VITE_BASE=/new-name/ npm run build`.
> Also update the `canonical` / `og:url` links in `index.html`.

### Important: remove the old Jekyll files
Your repository currently holds a Jekyll page (`_config.yml`, `README.md`, `Profile_Use this.jpeg`). Delete `_config.yml`, and move the photo to `public/images/profile.jpg` as described above, so GitHub does not try to build the old theme.

### Option A: automatic deploy with GitHub Actions (recommended)
1. Copy **all files of this project** (including the hidden `.github` folder) into your local clone of the repository, replacing the old files.
2. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Add portfolio website"
   git push origin main
   ```
3. On GitHub go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab. When "Deploy to GitHub Pages" turns green, your site is live. Every future push to `main` redeploys it.

### Option B: deploy from your computer with `gh-pages`
```bash
npm install
npm run deploy
```
This builds the site and pushes `dist/` to a `gh-pages` branch. Then set **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.

### First push from scratch (if the folder is not yet a git repo)
```bash
git init
git branch -M main
git remote add origin https://github.com/dbengy/TransPaver.git
git add .
git commit -m "Add portfolio website"
git push -u origin main --force   # only needed to replace the old Jekyll content
```

---

## 4. Contact form

GitHub Pages is static, so there is no server to send email. The form therefore works in one of two honest modes:

- **Default (no setup):** after validation, it opens the visitor's email app with the message pre-filled, and the page explains that they must press send there.
- **Real delivery (recommended):** create a free form at [formspree.io](https://formspree.io), copy its endpoint, and set it in `src/data/profile.js`:
  ```js
  formEndpoint: 'https://formspree.io/f/xxxxxxxx',
  ```
  Messages are then sent directly, with success and error feedback shown on the page.

---

## 5. Project structure

```
├── .github/workflows/deploy.yml   GitHub Pages deployment
├── public/                        static files (favicon, images, CV)
├── src/
│   ├── data/                      profile.js · skills.js · projects.js  ← edit these
│   ├── components/                Navbar, Hero, Skills, Projects, Contact …
│   ├── hooks/                     theme + active-section logic
│   ├── index.css                  colour tokens and shared styles
│   └── App.jsx
├── index.html                     SEO metadata
├── vite.config.js                 base path for GitHub Pages
└── tailwind.config.js
```

## 6. Accessibility notes
Skip-to-content link, keyboard-operable menu / filters / project dialog (Esc closes, focus is trapped and restored), visible focus rings, ARIA labels and live regions for form and filter feedback, and all animation respects the visitor's "reduce motion" setting.

## Project pages and Gallery

**Project pages.** Each card on the Projects section opens a full page at `#/project/<id>`.
Optional fields in `src/data/projects.js`:

- `date`: `'2026-03-12'` (shown as "12 Mar 2026") or any text you type.
- `body`: an array of paragraphs. Start a string with `## ` for a heading or `- ` for a bullet.
- `image`, `imageCaption`: main picture and its caption.
- `images`: array of extra picture paths shown at the bottom of the page.
- `github`: link shown as a button.

If `body` is missing, the older `details` text is used, so existing entries keep working.

**Gallery.** Put photos in `src/assets/gallery/` named `YYYY-MM-description.jpg`
(e.g. `2026-03-asphalt-sample-preparation.jpg`). The caption and date come from the filename,
newest first. Resize to about 1600 px wide and keep each file under 500 KB.

**Optional `profile.js` fields:** `education`, `currentResearch`, `headerWords`, `headerIntro`, `heroImage`.

`Hero.jsx` and `ProjectModal.jsx` are no longer used and can be deleted.

**Several photos, one caption:** add `--1`, `--2`, `--3` before the extension, e.g.
`2026-10-moscow-competition--1.jpg`, `2026-10-moscow-competition--2.jpg`. They show as one tile with a "2 photos" badge.
