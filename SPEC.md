# SPEC: Personal Website (fictional persona)

Status: plan only. The website is not built yet. This is the only planning file.

## 1. Purpose and audience

- **Who it is for:** friends, family and peers. The tone is friendly and relaxed, not corporate.
- **Main goal:** visitors **read what the owner writes**. The writing is the first thing they see after the intro.
- **Also shown:** an About section and a Projects section.
- **Persona:** the site is about a **made-up person**. No real information about the user appears anywhere.

### Persona (invented)

| Field | Value |
| --- | --- |
| Name | Poppy Marlowe (fictional) |
| Who | A hobby baker and home cook who bakes on weekends and writes about it |
| Tagline | "Flour on my hands, notes in my pocket." |
| Place | "A small kitchen somewhere cozy" (no real city) |
| Contact | None real. The contact form only simulates sending |

## 2. Content

All text is invented placeholder copy, written in a warm first-person voice.

### Sections, in order, on one scrolling page

1. **Header and navigation:** site name, links that jump to each section, and the dark/light toggle.
2. **Hero:** greeting, tagline, and a button that scrolls to Writing.
3. **Writing (main focus):**
   - One **featured post shown in full** (the latest, about 250 to 400 words, e.g. "Why my first sourdough was a brick").
   - Below it, a **list of older post titles** with date and a one-line summary (5 to 6 entries).
   - Older titles can be clicked to swap that post into the featured spot using JavaScript, so the page never reloads. Post text lives in a small JavaScript array in `script.js`.
4. **Projects:** 3 to 4 cards, such as a "Grandma-style apple pie" recipe, a "30-day bread challenge", a "Cookie swap" event and a "Family recipe book". Each has a title, a short description and an invented tag. No external links.
5. **About:** a short bio (2 short paragraphs), a few "fun facts", and the **photo**. The photo is an illustrated avatar drawn in inline SVG, since no real photos are used.
6. **Contact:** a form with name, email and message. See section 5 for behavior.
7. **Footer:** a copyright line using the persona's name and a note "Fictional site".

## 3. Design

- **Mood:** warm and personal, cozy and handmade.
- **Colors (light):** cream background (`#fff8ef`), butter-yellow and terracotta accents (`#e9a23b`, `#c4573a`), dark brown text (`#3b2a20`).
- **Colors (dark):** deep brown background (`#2a1f19`), soft cream text (`#f6e9d8`), the same accents slightly brightened. All text must keep readable contrast in both themes.
- **Type:** a friendly serif for headings (e.g. Georgia fallback, or a system font stack) and a clean sans-serif for body text. System fonts only, so nothing is loaded from outside.
- **Layout:** a single centered column, about 720px wide for reading. Generous spacing, rounded corners and soft shadows on cards.
- **Responsive:** mobile first. Navigation collapses to a simple wrapped row on small screens. No horizontal scrolling.
- **Motion:** none required. If any is added, keep it subtle (smooth scrolling, hover lift) and respect `prefers-reduced-motion`.
- **Accessibility:** semantic HTML (`header`, `nav`, `main`, `section`, `footer`), one `h1`, labelled form fields, visible focus outlines, alt text or `aria-label` for the avatar.

## 4. Technical approach

- Plain **HTML, CSS and JavaScript** only. No frameworks, build tools or package managers.
- Files, all in this folder:

```
index.html   start page, all sections
style.css    styles, theme variables, responsive rules
script.js    theme toggle, post switching, form simulation
SPEC.md      this plan
```

- Every link, stylesheet and script reference uses **relative paths** (e.g. `style.css`, `script.js`, `#writing`). No absolute paths or URLs to other sites.
- Nothing is loaded from the internet: no CDN, web fonts, analytics or embeds. The site works by opening `index.html` directly and by hosting on GitHub Pages.
- **Theme toggle:** colors are CSS custom properties. A `data-theme` attribute on `<html>` switches them. The first visit follows `prefers-color-scheme`. The choice is saved in `localStorage` inside a `try/catch`, and the page works if storage is blocked.
- **Writing:** posts are stored as an array of `{ title, date, summary, body }` objects in `script.js`. Clicking a title renders that post in the featured area and moves focus to it.
- **Browser support:** current versions of Chrome, Firefox, Safari and Edge.

## 5. Contact form behavior

- Fields: name, email, message. All required, with basic browser validation.
- On submit, JavaScript calls `preventDefault()`, **sends nothing anywhere**, hides the form and shows a thank-you message ("Thanks, this demo form doesn't actually send anything").
- No `action` URL, no backend, no third-party service, and no data stored.

## 6. Must NOT be on the site

- No real name of the user, and no real photos of the user or of other people.
- No phone number, home address, or real email address.
- No analytics, trackers, cookies (other than the local theme preference), or visitor counters.
- No ads, pop-ups or newsletter overlays.
- No external requests or embeds.

## 7. Acceptance checklist (for the later build)

- [ ] Opening `index.html` shows all seven parts in the order above.
- [ ] Writing shows one full featured post and a title list, and clicking a title swaps the featured post.
- [ ] The theme toggle works, follows the system setting on first visit, and remembers the choice.
- [ ] The form validates, simulates sending, and makes no network request.
- [ ] Layout works from 320px wide up to desktop.
- [ ] A search of the files finds no real personal details and no external URLs.
- [ ] All paths are relative.

## 8. Out of scope

A blog engine, a CMS, comments, search, multiple pages, a real form backend, and anything requiring a build step.
