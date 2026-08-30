# Deploying Arzaniel Ethan Portfolio

## Option A — Vercel (recommended)

### 1. Put the portfolio in GitHub first
1. Create a GitHub account if needed.
2. Click **New repository**.
3. Repository name suggestion: `arzaniel-data-portfolio`.
4. Choose **Public** (recommended for a portfolio).
5. Do not add another README if you plan to upload this complete folder.
6. Create repository.
7. Upload **the contents inside `arzaniel_portfolio_web_pro_v3`**, not the ZIP itself. The repository root should directly contain `index.html`, `styles.css`, `script.js`, `assets/`, `vercel.json`, etc.

### 2. Import into Vercel
1. Open Vercel and sign in with GitHub.
2. Select **Add New → Project**.
3. Import `arzaniel-data-portfolio`.
4. **Framework Preset:** Other.
5. **Root Directory:** leave as `./` if `index.html` is already in the repository root.
6. **Build Command:** leave empty.
7. **Output Directory:** leave empty.
8. Click **Deploy**.
9. Vercel will generate a URL such as `arzaniel-data-portfolio.vercel.app`.

### 3. Every update after that
Edit locally → commit/push to GitHub → Vercel redeploys automatically.

### Custom domain (optional)
Vercel Dashboard → Project → Settings → Domains → add your domain → follow DNS records shown by Vercel.

---

## Option B — GitHub Pages

### 1. Repository structure
Repository root must contain:
- `index.html`
- `styles.css`
- `script.js`
- `assets/`
- `.nojekyll`

### 2. Turn on Pages
1. GitHub repository → **Settings**.
2. Open **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Branch: **main**.
5. Folder: **/(root)**.
6. Click **Save**.
7. Wait 1–5 minutes. GitHub will show your published URL.

For a repository named `arzaniel-data-portfolio`, the URL is usually:
`https://YOUR-GITHUB-USERNAME.github.io/arzaniel-data-portfolio/`

### Custom domain (optional)
Settings → Pages → Custom domain → enter domain → update your DNS according to GitHub documentation.

---

## Common mistakes
- Do not upload only `index.html`; keep the `assets` folder too.
- Do not rename `assets` unless paths in HTML are also changed.
- On Vercel, leave build/output blank because this is a static site.
- On GitHub Pages, use `main / (root)` when `index.html` is in the repository root.
- The BNSP card currently uses a truthful placeholder until the exact BNSP certificate title/credential number is supplied.
