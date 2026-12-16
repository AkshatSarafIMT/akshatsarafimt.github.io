# Akshat Saraf — portfolio website

A static site (HTML + CSS + vanilla JS, no build step) that deploys to Vercel, Netlify or GitHub Pages as-is.

```
index.html        page skeleton + SEO tags
css/site.css      all styling (palette tokens at the top)
js/content.js     ALL your information — edit this file only
js/app.js         animations and interactions
img/              portrait.jpg (home + avatar), casual.jpg (About page)
```

## Updating your information
Open `js/content.js`. Everything is plain text:

| To change… | Edit |
|---|---|
| Name, tagline, intro | `person` |
| LinkedIn / email (hidden until filled) | `contact` |
| Rotating headline on the portfolio | `opening.lead`, `opening.words` |
| The big scroll cards | `deck` (each `open` points at an item below) |
| About page story | `about` |
| Jobs, education, credentials, volunteering | `experience`, `education`, `certifications`, `impact` |
| Projects (detail sheet fields) | `projects` — empty fields are hidden when live |
| Skills | `skills` |
| Articles | `articles` — add `{ title, date, topic, summary, url }` |
| Recommendations | `testimonials` — real ones only, remove `placeholder: true` items |
| Résumé PDF | put the file in `files/` and set `resume.pdfUrl` |

**Before going live:** set `draftMode: false`. This hides every placeholder (testimonial slots, empty project fields, “add link” buttons). The seals above the headline and both testimonial sections appear automatically once you add a genuine recommendation.

### Optional password
1. Open the site, press F12 → Console, run `await hashPassword("your-password")`.
2. Paste the printed hash into `gate.passwordHash`.
The home page then shows a password field. This is a deterrent, not real security.

## Deploying
- **Netlify:** drag this folder onto app.netlify.com/drop.
- **Vercel:** `npm i -g vercel`, then run `vercel` in this folder (framework: “Other”, no build command).
- **GitHub Pages:** push to a repo → Settings → Pages → deploy from branch.
Then set `meta.url` in content.js to your domain.

## Running locally
Any static server works, e.g. `npx serve .` and open the printed URL. Opening index.html directly also works in most browsers.
