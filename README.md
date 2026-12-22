# Architect portfolio website (React)

A portfolio site for an architecture firm, built with **React + Vite**.
All photos and project names come from the client's work profile (44 projects).
The firm name, people, email, phone and social links are **dummy data** for now.

---

## 1. Run it on your computer

1. Install **Node.js** (LTS version) from https://nodejs.org
2. Open this folder in a terminal (in VS Code: *Terminal > New Terminal*).
3. Run:

```bash
npm install
npm run dev
```

4. Open the address it shows (usually http://localhost:5173).

Changes you save appear in the browser straight away.

---

## 2. Where to change things

| What you want to change | File |
|---|---|
| Firm name, tagline, email, phone, WhatsApp, address, social links | `src/data/site.js` |
| Team members, services, process steps | `src/data/site.js` |
| Hero slideshow projects | `src/data/site.js` → `heroSlides` |
| Sector names, text and photos (Houses, Hotels, ...) | `src/data/site.js` → `categories` |
| Projects (title, location, type, stage, photos, text) | `src/data/projects.js` |
| Project photos | `public/images/projects/` |
| Colours, font, spacing | `src/styles/base.css` → `:root` at the top |
| Page title for Google | `index.html` |

### Add a new project
1. Put the photos in `public/images/projects/` (JPG, about 1600 px wide, under 400 KB each).
2. In `src/data/projects.js`, copy an existing block and change it:
   - `category`: `residential`, `hospitality`, `commercial` or `public`
   - `status`: `completed`, `ongoing` or `concept`
   - `featured: true` puts it in the "Selected work" strip on the home page
   - the first photo in `gallery` is the cover

### Change an ongoing project to completed
Change `status: "ongoing"` to `status: "completed"`. Filters and counts update by themselves.

### Placeholder content to replace
- Everything in `src/data/site.js` (name, people, contact details, socials, founding year)
- The `summary` text of each project (general placeholder text for now)
- `year` is `null` for all projects, so it is hidden. Add years like `year: 2021`.
- Team photos: the team cards show initials. Add photos in `src/pages/Studio.jsx` if wanted.

---

## 3. Animations, and where they live

| Effect | File |
|---|---|
| Intro screen on first visit (name + loading line) | `src/components/Preloader.jsx` |
| Smooth scrolling | `src/App.jsx` (Lenis) |
| Curtain wipe between pages | `src/components/Page.jsx` |
| Hero slideshow with slow zoom and parallax | `src/sections/Hero.jsx` |
| Statement that lights up word by word on scroll | `src/sections/Intro.jsx` |
| **Photo pinned in the background while the next panel scrolls over it** | `src/sections/Chapters.jsx` |
| Horizontal "Selected work" strip that moves as you scroll down | `src/sections/Featured.jsx` |
| List with photo that follows the mouse | `src/components/HoverList.jsx` |
| Words sliding up from a mask, images uncovering, parallax | `src/components/Reveal.jsx` |
| Round "View" label that follows the mouse over projects | `src/components/Cursor.jsx` |
| Magnetic button | `src/components/Magnetic.jsx` |
| Animated filters (projects page) | `src/pages/Projects.jsx` |
| Photo lightbox (arrows, swipe, Esc) | `src/components/Lightbox.jsx` |

Animations switch off by themselves for visitors whose device is set to "reduce motion".

Libraries: `motion` (Framer Motion) for animation, `lenis` for smooth scroll, `react-router-dom` for pages.

---

## 4. Contact form

There is no server yet. "Send enquiry" opens the visitor's email app with the message filled in.
To receive enquiries directly, connect a form service such as Formspree or EmailJS in `src/pages/Contact.jsx` (see the `submit` function).

---

## 5. Publish the site

```bash
npm run build
```

This creates a `dist` folder. Upload it to any host:

- **Netlify** or **Vercel** (free): drag the `dist` folder in, or connect the project. `public/_redirects` (Netlify) and `vercel.json` (Vercel) are already set up so page links work.
- **cPanel / ordinary hosting**: build with links that work anywhere:

```bash
# Windows PowerShell
$env:VITE_HASH_ROUTER=1; npm run build
```

  Then upload the contents of `dist`. Page addresses will look like `example.lk/#/projects`.
