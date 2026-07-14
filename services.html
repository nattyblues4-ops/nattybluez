# Alex Rivera — Portfolio Site

A 30-page, Apple-inspired graphic design portfolio. No build tools, no
frameworks, no npm required — it's plain HTML/CSS/JS, so it runs anywhere
and is free to host.

## How the site is organized

```
index.html            Home
about.html             About
services.html          Services
portfolio.html         Work index (filterable grid of all 20 projects)
project.html           ONE template that renders all 20 project pages
                        → project.html?slug=northlane-rebrand
                        → project.html?slug=fielder-app  ...etc
testimonials.html      Testimonials
pricing.html           Pricing
blog.html              Blog index
blog-post.html         ONE template that renders all 3 sample posts
                        → blog-post.html?slug=systems-over-one-offs
contact.html           Contact form
404.html               Not-found page

assets/css/style.css   Every color, font, spacing, and animation token
assets/js/data.js      ALL text content + project/post data — edit this file
assets/js/partials.js  Shared nav bar + footer (edit once, updates everywhere)
assets/js/main.js      Scroll animations, page transitions, 3D hero background
assets/js/pages.js     Renders each page's dynamic content from data.js
```

Counting the index pages (11 files) plus the 20 project pages and 3 blog
posts the `project.html` and `blog-post.html` templates generate, the site
totals **30+ browsable pages** — but you only ever have to edit **one data
file** to update all of them.

## Replacing the placeholder work with your own designs

Everything lives in `assets/js/data.js`. Open it and you'll find plain,
readable JavaScript objects — no build step, no compiling.

**To replace a project's cover image:**
Every project has a `cover` property currently set to a CSS gradient, e.g.:
```js
cover: "linear-gradient(135deg,#0071E3,#7B61FF)",
```
1. Drop your image into a new `assets/img/` folder (e.g. `assets/img/northlane-01.jpg`).
2. In `assets/js/pages.js`, find the `thumbHtml()` function and change:
   ```js
   <div class="thumb ${extraClass}" style="background:${project.cover}">
   ```
   to:
   ```js
   <div class="thumb ${extraClass}" style="background:url(${project.cover}) center/cover">
   ```
3. Update each project's `cover` value in `data.js` to the image path instead
   of a gradient, e.g. `cover: "assets/img/northlane-01.jpg"`.

**To add, remove, or edit projects:** just add/remove/edit objects in the
`PROJECTS` array in `data.js`. Each one needs a unique `slug` (used in the
URL) — everything else (title, client, tags, case-study text, results) is
plain text you can rewrite freely. The portfolio grid, homepage featured
section, and the project template all update automatically.

**To edit your bio, services, pricing, testimonials, or blog posts:** same
idea — each lives in its own array/object at the top of `data.js`
(`SITE`, `SERVICES`, `PRICING`, `TESTIMONIALS`, `POSTS`).

**To change colors/fonts/animation feel:** open `assets/css/style.css` and
edit the `:root` variables at the very top of the file.

## Viewing it locally

Just double-click `index.html` to open it in a browser — no server needed
(the site uses relative links throughout). For the smoothest experience
(and so the 3D hero background can load), use a simple local server instead
of the `file://` protocol, e.g. from this folder:
```
npx serve .
```
or, with Python installed:
```
python3 -m http.server 8080
```
then visit `http://localhost:8080`.

## Deploying for free

Any static hosting works, since there's no backend:
- **Netlify Drop** — go to app.netlify.com/drop and drag this whole folder in. Live in seconds, free tier.
- **Vercel** — `vercel` CLI or drag-and-drop import, free tier.
- **GitHub Pages** — push this folder to a GitHub repo and enable Pages in repo settings, free.
- **Cloudflare Pages** — similar drag-and-drop free flow.

## Notes on the 3D hero background

The animated shapes in the homepage hero load Three.js from a CDN
(unpkg.com) at runtime — this needs the visitor to be online, which is true
for any live website. If it's ever blocked or slow, the site automatically
falls back to a soft animated gradient glow (`.hero-fallback-orb` in
style.css) so the hero never looks broken.

## Motion & accessibility

All animations respect `prefers-reduced-motion` — visitors who've turned
off motion in their OS settings will see the site with animations
disabled automatically.
