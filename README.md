# anik.workflowora.com — Shohan Alam Anik Portfolio

Production-ready, privacy-first static portfolio for **Shohan Alam Anik**.

## Quick GitHub Pages Deployment
1. Create a new **Public** GitHub repository (e.g., `anik-portfolio`).
2. Upload all files and the `assets/` folder from this ZIP directly to the repository root.
3. Go to **Settings → Pages → Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)` → Click **Save**.
4. In your domain DNS panel for `workflowora.com`, add one **CNAME** record:
   - **Type:** `CNAME`
   - **Name / Host:** `anik`
   - **Target / Value:** `<your-github-username>.github.io`
5. Return to GitHub **Settings → Pages**, verify `anik.workflowora.com` is active, and check **Enforce HTTPS**.

## Easy Updates
- Edit `projects.js` to add or update portfolio items.
- Replace images inside `assets/` keeping the same filenames to swap visuals.
- Use `https://anik.workflowora.com` as your **Website URL** and `https://anik.workflowora.com/support.html` as your **Support URL**.
