# Online Arabic Language Institute — Website Guide for Labib

This guide explains, in simple steps, how to put your website online **for free**
and how to update it yourself — no coding needed after setup.

---

## What was built for you

A complete premium website plus a real admin dashboard (CMS):

- **Pages:** Home, About Us, Our Courses (5 courses, each with its own page),
  Learning System, Blog, Admission, Contact, FAQ, and a friendly 404 page.
- **Design:** deep forest green, warm ivory and champagne gold; Poppins/Inter for
  English, Amiri for Arabic with correct right-to-left display; works on mobile,
  tablet and desktop.
- **Blog:** already contains your three stories — قَطْرَةُ مَاءٍ,
  حَيُّنَا الْجَمِيلُ and الْمُحَافَظَةُ عَلَى الْبِيئَةِ — with English
  translations and vocabulary, plus a grammar lesson (المبتدأ والخبر) and an
  interactive quiz. Readers can filter articles by category and check quiz answers.
- **Admission & contact forms:** they genuinely work by opening WhatsApp with the
  application already written, addressed to your number **01402162498**
  (international format 8801402162498). Nothing is stored on the website, and
  there is no fake "submitted" message.
- **Admin dashboard (Decap CMS)** at `/admin/` on your published site: create,
  edit, draft, publish and delete blog posts, stories, grammar lessons,
  vocabulary and quizzes; upload images; edit courses, teachers, testimonials,
  FAQs, page text and site settings — from mobile or desktop.
- **SEO:** page titles/descriptions, social sharing tags, sitemap.xml, robots.txt.

### How it works (in one paragraph)

Your website files live in a free **GitHub** repository. Free hosting service
**Netlify** watches that repository: whenever content changes, Netlify rebuilds
and republishes the site automatically (usually within a minute). When you edit
in the admin dashboard and press Publish, the dashboard saves the change to
GitHub, and Netlify updates the live website. You never touch code.

### Placeholders you must replace with your real information

Nothing was invented for you. Before sharing the site widely, fill these in
(all editable in the admin dashboard):

| What | Where to edit |
|---|---|
| Teacher names, photos, qualifications, experience, specialization | Admin → Website Content → Teachers |
| Genuine student testimonials | Admin → Website Content → Student Testimonials |
| Course fees and durations (currently "Contact us…") | Admin → Courses → each course |
| Email address, Facebook URL, Instagram URL | Admin → Website Content → Site Settings |
| Website URL (after Netlify gives you your address) | Admin → Website Content → Site Settings |

---

## Step 1 — Create a free GitHub account

1. Go to **https://github.com** and click **Sign up**.
2. Use your email, choose a password and a username.
   - Your username becomes part of your admin settings, so pick something
     professional, for example `online-arabic-institute`.
   - **Write your username down** — you need it in Step 3.
3. Verify your email when GitHub asks.

## Step 2 — Create the repository and upload the website

1. Unzip `online-arabic-language-institute-website.zip` on your computer/phone.
   You will see a folder containing files like `package.json`, `netlify.toml`,
   `src`, and this guide.
2. On GitHub, click the **+** (top right) → **New repository**.
3. Repository name: `online-arabic-language-institute`
   Visibility: **Public** (required for the free CMS login setup below).
   Do **not** tick "Add a README". Click **Create repository**.
4. On the empty repository page, click **uploading an existing file**.
5. Drag **all the contents** of the unzipped folder into the upload area
   (the files and folders *inside* it — `package.json`, `src`, `.pages.yml`,
   etc. — not the outer folder itself).
   - If the hidden file `.pages.yml` or `.gitignore` does not upload from your
     device, that is okay; the website still works (`.pages.yml` is only for
     the optional alternative editor in Step 8).
6. Scroll down and click **Commit changes**. Wait until the upload finishes.

## Step 3 — Tell the admin dashboard your GitHub username

1. In your repository, open the file **`src/admin/config.yml`**
   (click `src`, then `admin`, then `config.yml`).
2. Click the **pencil icon** (Edit this file).
3. Near the top you will see this line:

   ```
   repo: YOUR-GITHUB-USERNAME/online-arabic-language-institute
   ```

4. Replace `YOUR-GITHUB-USERNAME` with your real GitHub username from Step 1.
   Example: `repo: online-arabic-institute/online-arabic-language-institute`
5. Click **Commit changes**.

## Step 4 — Publish free on Netlify

1. Go to **https://www.netlify.com** and click **Sign up** → **Sign up with GitHub**.
   Approve the connection.
2. Click **Add new site** → **Import an existing project** → **Deploy with GitHub**.
3. Choose your repository `online-arabic-language-institute`.
4. Netlify reads the included `netlify.toml` automatically. Confirm:
   - Build command: `npm run build`
   - Publish directory: `_site`
5. Click **Deploy**. After about a minute your website is live at an address
   like `https://random-name-123.netlify.app`.
6. (Recommended) Rename it: **Site configuration → Site details → Change site
   name** → choose e.g. `online-arabic-language-institute`, giving you
   `https://online-arabic-language-institute.netlify.app` (if available).
7. Open the address and check every page on your phone.

## Step 5 — Switch on the admin login (one-time, ~5 minutes)

The dashboard login uses GitHub through Netlify's free OAuth service.

**A. Create a GitHub OAuth App**

1. On GitHub: your profile photo → **Settings** → **Developer settings** →
   **OAuth Apps** → **New OAuth App**.
2. Fill in:
   - Application name: `Online Arabic Language Institute CMS`
   - Homepage URL: your Netlify address (e.g. `https://online-arabic-language-institute.netlify.app`)
   - Authorization callback URL: `https://api.netlify.com/auth/done`
3. Click **Register application**.
4. Copy the **Client ID**. Click **Generate a new client secret** and copy the
   secret too. (Keep the secret private — never share it or put it in the website.)

**B. Connect it in Netlify**

1. In Netlify, open your site → **Site configuration** → **Access & security**
   → **OAuth** → **Install provider** → **GitHub**.
2. Paste the Client ID and Client Secret. Save.

**C. Log in**

1. Visit `https://YOUR-SITE.netlify.app/admin/`
2. Click **Login with GitHub** and approve.
3. You are in your dashboard. Bookmark this page on your phone and computer.

## Step 6 — Update your site settings once

In the dashboard: **Website Content → Site Settings**

- **Website URL:** paste your real Netlify address (helps Google and sharing).
- **Email, Facebook, Instagram:** add your real links when ready. Until then,
  the contact page politely says they are coming soon — no dead fake links.
- **WhatsApp numbers:** already set to your number; change only if it changes.
- Press **Publish** (top right). Netlify rebuilds the site within a minute.

## Step 7 — Everyday content management

### Write a new blog post / story / lesson / quiz

1. Dashboard → **Blog Posts** → **New Blog Post**.
2. Fill in: English title, Arabic title (with harakat), date, category,
   short excerpt, and a cover image (upload from your phone/computer).
3. **Arabic Text:** write or paste Arabic — it appears on the website
   right-to-left in large Amiri font, harakat preserved exactly.
4. **English Translation:** paste the translation.
5. **Vocabulary:** click **Add** for each word — Arabic word + English meaning.
   It becomes a neat table on the page.
6. **Quiz Questions:** click **Add**, write the question, add options, and type
   the correct answer *exactly* as one of the options. Add an explanation.
7. **Article Body:** extra English lesson notes, if any.
8. Click **Save**. Your post is a **draft** — visitors cannot see it yet.
9. When ready, use the **Workflow** tab (top of the dashboard): move the post
   to **Ready**, then **Publish**. Or open the post and choose **Publish**.
   The live site updates within about a minute.

### Edit or delete

- **Edit:** Blog Posts → click the post → change anything → Save → Publish.
- **Delete:** open the post → **Delete** (top). Confirm, then it is removed
  from the website on the next rebuild.
- **Hide temporarily:** tick **Draft (hide from website)** and publish.

### Categories

Choose one category per post: Arabic Short Stories, Vocabulary, Grammar
Lessons, Nahw and Sarf, Sentence Analysis, Quizzes, Reading Exercises, or
Practical Conversations. Readers filter by these on the Blog page.

### Images

Upload cover images and teacher/student photos directly in the dashboard
(Media button, or the image fields). Images are stored in your repository
under `src/assets/images/uploads` and published automatically. Tip: use
horizontal photos under ~500 KB for fast loading.

### Courses, teachers, testimonials, pages

- **Courses:** edit titles, descriptions, objectives, topics, level — and add
  your real **fees** and **durations** when you decide them.
- **Website Content → Teachers / Testimonials / FAQs:** replace the placeholder
  text with real information only.
- **Website Content → About & Learning System Text:** edit mission, vision,
  philosophy, why-choose-us list and the five learning steps.
- **Website Content → Site Settings:** name, tagline, hero text, WhatsApp,
  email and social links.

## Step 8 — Optional alternative editor (Pages CMS)

If you ever prefer a different dashboard, **Pages CMS** is also free:
go to **https://app.pagescms.org**, sign in with GitHub, choose your
repository — the included `.pages.yml` file configures blog posts, images and
site settings there. Use **either** Decap (`/admin/`) **or** Pages CMS;
both edit the same content, so changes appear on the same website.

## Step 9 — Optional: preview on your own computer

Only if you want to experiment (not required): install Node.js from
https://nodejs.org, open a terminal in the project folder, run
`npm install` once, then `npm start`, and open the address it shows
(usually http://localhost:8080).

## Step 10 — Optional: your own domain name (later)

The free Netlify address works forever. If you later buy a domain
(e.g. from a registrar — this is the only part that costs money), connect it
in Netlify: **Domain management → Add a domain**, then follow Netlify's DNS
instructions. HTTPS is free and automatic. Afterwards, update **Website URL**
in Site Settings and the OAuth App homepage URL.

---

## Maintenance & updates

- **Publishing content:** just use the dashboard; Netlify rebuilds automatically.
  Check progress anytime in Netlify → **Deploys**.
- **Design changes:** ask Muse, or edit `src/assets/css/style.css` in GitHub.
- **Backups:** GitHub keeps the full history of every change — nothing is lost.
- **Security:** only your GitHub account can publish. Use a strong password and
  turn on two-factor authentication in GitHub Settings.

## Troubleshooting

| Problem | Solution |
|---|---|
| `/admin/` login fails | Check Step 3 (username in `config.yml`), Step 5 callback URL is exactly `https://api.netlify.com/auth/done`, and the OAuth provider is installed in Netlify. |
| Published post not visible | Wait 1–2 minutes for Netlify to rebuild; make sure the post was **Published** (not only Saved as draft) and the Draft checkbox is unticked. Refresh the page. |
| Netlify deploy failed | Netlify → Deploys → open the failed deploy to see the error. Most often a typo in a file edited by hand — undo that change in GitHub history. |
| Image not showing | Re-upload it through the dashboard image field so the path is correct. |
| Quiz answer marked wrong | The **Correct Answer** must match one option exactly, including spaces. |
| Arabic looks wrong | Paste Arabic with harakat into the **Arabic Text** field; the site displays it RTL in Amiri automatically. |
| Form button does nothing | Allow pop-ups for the site; the button opens WhatsApp in a new tab. |

## Future expansion (when you are ready)

The site is structured so these can be added later without starting over:
student dashboard and individual accounts, online payments, class scheduling/
booking, progress tracking, downloadable materials and class resources.
These need extra services (some free tiers exist); add them one at a time
when student numbers justify it — the current WhatsApp-based enrollment is
simple, free and reliable for starting out.

---

*Built with Eleventy + Decap CMS. Free to host on Netlify; content stored in
your own GitHub repository, so you own everything.*
