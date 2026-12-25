# Karan Bhatia — QA & Software Testing Portfolio

A simple, responsive **React + Vite** portfolio tailored for **Quality Assurance / Software Testing**, styled in a warm light theme (cream background, charcoal ink, forest/emerald green accent — no purple or blue) with subtle Framer Motion animations.

All content is sourced directly from `public/KaranBhatia_QA_Resume.pdf`, with no invented metrics, no public phone number, and college-level education only (MCA & BCA).

---

## Project Structure

```text
Website/
├── public/
│   └── KaranBhatia_QA_Resume.pdf   # Served by the "Download Resume" buttons
├── src/
│   ├── data/
│   │   └── portfolioData.js        # Single source of truth + Experience toggle
│   ├── styles/
│   │   └── index.css               # Design tokens & responsive layout
│   ├── components/                 # Navbar, Hero, STLC, Skills, Projects, Modal, Experience, Education, Contact, Footer
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── render.yaml                     # Render Static Site blueprint
```

---

## Run Locally

```bash
npm install
npm run dev
```

To test the production build locally:

```bash
npm run build
npm run preview
```

---

## How to Add Your Current QA Job Later

The **Experience** section is built and ready, but hidden right now so nothing appears prematurely on your live site.

When you're ready to publish your job:

1. Open `src/data/portfolioData.js`.
2. Change:
   ```js
   export const SHOW_EXPERIENCE = false;
   ```
   to:
   ```js
   export const SHOW_EXPERIENCE = true;
   ```
3. Uncomment and fill in your real details inside `EXPERIENCE_LIST` (role, company, location, period, summary, highlights, tools).
4. Push to GitHub — Render will automatically rebuild and show both the **Experience** nav link and the **Experience** section.

---

## Deploying on Render

This project includes a ready-to-use [`render.yaml`](./render.yaml) configured as a **Render Static Site**.

### Why Static Site instead of Web Service + Cron Job?
- Render **Static Sites** are served over a CDN and **never spin down** — so your portfolio loads instantly 24/7 with **no backend server and no keep-alive cron job needed**.
- If you later add a backend Web Service (for example, a custom contact-form API or bug-report dashboard), you can add it to `render.yaml` as a `type: web` service and optionally attach a `type: cron` job (there is a commented template inside `render.yaml`).

### Option 1 — Deploy via Blueprint (`render.yaml`)
1. Push the contents of this `Website` folder to a GitHub repository.
2. Go to [Render Dashboard](https://dashboard.render.com/) → **New +** → **Blueprint**.
3. Connect your repository — Render automatically detects `render.yaml` and sets:
   - **Type:** Static Site
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `./dist`
   - **Rewrite Rule:** `/*` → `/index.html`
   - **Security & cache headers**
4. Click **Apply**.

### Option 2 — Create Static Site Manually
1. Render Dashboard → **New +** → **Static Site**.
2. Connect your repository.
3. Use these settings:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Under **Redirects/Rewrites**, add:
   - Source: `/*` · Destination: `/index.html` · Action: `Rewrite`
5. Click **Create Static Site**.

---

## Updating Your Resume PDF Later

Replace `public/KaranBhatia_QA_Resume.pdf` with the updated PDF (keeping the same filename), commit, and push. Every "Download Resume" button on the site will automatically serve the new file.
