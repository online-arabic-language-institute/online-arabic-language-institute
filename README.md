# Online Arabic Language Institute — Website

Premium public website with a free CMS admin dashboard.

- **Stack:** Eleventy (11ty) static site, Nunjucks templates, Markdown content,
  Decap CMS admin at `/admin/` (GitHub backend + Netlify OAuth), optional
  Pages CMS via `.pages.yml`.
- **Hosting:** Netlify (free) — build `npm run build`, publish `_site`
  (see `netlify.toml`).
- **Content:** blog posts in `src/blog/`, courses in `src/courses/`, editable
  data in `src/_data/` (site settings, page text, teachers, testimonials, FAQs).
- **Forms:** admission/contact forms compose a WhatsApp message to the
  institute number; no data is stored on the site.

**Beginner? Read `PUBLISHING-GUIDE.md`** — step-by-step publishing and
content-management instructions.

Local preview (optional): `npm install` then `npm start`.
