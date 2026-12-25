# Personal Hiring Portfolio (`saipavannichanametla.github.io`)

A modern, trending bento-grid portfolio website designed to showcase your engineering skills and hiring details on **LinkedIn**—built with zero dependencies so it deploys instantly via **GitHub Pages**.

## Live Site
**https://saipavannichanametla.github.io**

## Highlights
- **Trending bento-grid layout** with glassmorphic cards, animated aurora background, and pointer-tracking spotlight glow
- **Dark & Light mode** toggle (persisted in `localStorage`)
- **Command palette (`⌘K` / `Ctrl+K`)** for recruiters & engineers to jump between sections, copy your email, or open your LinkedIn/GitHub
- **Interactive experience timeline & filterable projects grid** (your existing public GitHub repos `Azure-Search`, `ElasticSearch`, `GitDemo`, and `HPTest` are already linked!)
- **Live local time clock**, animated scroll reveals, count-up impact stats, and infinite tech marquee
- **Built-in Contact Modal** (opens a pre-filled email draft + one-click message copy, no backend needed)
- **LinkedIn Open Graph preview tags** + custom `assets/og-image.png` banner so your link looks sharp when shared in LinkedIn Featured or posts

## Quick Customization (2 Minutes — No Setup Required)
All personal details live in a single file: **[`config.js`](config.js)**.

1. Open `config.js` on GitHub and click the **pencil (Edit)** icon.
2. Replace the placeholder values with your real info:
   - `name`, `role`, `location`, `experienceLabel`
   - `email`, `linkedinUrl`, `resumeUrl`
   - `aboutParagraphs` & `stats`
   - `experience` roles, companies, and quantified achievements
   - `projects` descriptions & live demo URLs
   - `education` & `certifications`
3. Click **Commit changes** — GitHub Pages automatically redeploys in ~60 seconds.

### Adding Your Resume PDF
1. Upload your PDF as `assets/resume.pdf` (via GitHub → **Add file → Upload files**).
2. In `config.js`, update:
   ```js
   resumeUrl: "assets/resume.pdf",
   ```
   A **Resume PDF** button will automatically appear in your hero and quick-links card.

### Adding to LinkedIn
- Paste `https://saipavannichanametla.github.io` in your LinkedIn **Contact Info → Website** and **Featured** section.
- To refresh LinkedIn's preview thumbnail after editing meta tags or `assets/og-image.png`, run the URL through [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
