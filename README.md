# Zeeshan Ansari — Portfolio

Personal portfolio website of **Zeeshan Ansari** — Hardware Engineer / IT Help Desk /
Computer Technician / Software Engineer, based in Jebel Ali, Dubai, UAE.

## Overview

A fast, dependency-free portfolio site presenting Zeeshan's professional profile:
about, technical stack, work experience, education & honors, projects and blogs,
with a built-in contact flow. It is a pure front-end project — no framework,
no build step and no backend — so it can be hosted on any static host.

## Tech Stack

| Layer        | Technology                                              |
| ------------ | ------------------------------------------------------- |
| Markup       | HTML5 (semantic, single-page with hash-routed views)    |
| Styling      | CSS3 (custom properties, light/dark themes, responsive) |
| Behaviour    | Vanilla JavaScript (ES6+, no libraries)                 |
| Fonts        | IBM Plex Mono + Doto (Google Fonts)                     |
| Icons/Logos  | SVG / PNG assets in `assets/images/`                    |
| Local server | Python `http.server` (or any static server)             |

## Features

- **Home** — name with rotating job titles, location (opens Google Maps),
  phone and email with hover **Copy** button
- **About Me** — professional summary and background
- **Stack** — skill icons in two balanced rows with hover/tap tooltips
- **Experience** — P.R Laptop/Computer Solution, Calance, Nagarro (with Trainee
  sub-entry); expandable entries, company logos link to official websites
- **Education & Honors** — B.Tech (Integral University), Computer Hardware
  Diploma (AK Info), school results, basketball championship, sports medal
- **Projects page** — this portfolio, Airline Project, Intra-Admin Project,
  Appraisal System
- **Blogs page** — starter posts on laptop troubleshooting, Windows
  installation, SSD/RAM upgrades and Java Spring Boot APIs
- **Contact Me** — "Get in Touch" modal; sending opens an email chooser
  (Gmail / Outlook / Yahoo Mail / Default Mail App / Copy Email)
- **Email chooser** on every email icon and written email address
- **Light / dark mode** toggle, floating header on scroll, mobile menu
- **Footer** with LinkedIn, GitHub and email links

## Project Structure

```text
zeeshan-portfolio/
├── index.html                  # Entry point — page structure & content
├── assets/
│   ├── css/
│   │   └── style.css           # All styling: layout, colours, themes
│   ├── js/
│   │   └── script.js           # All behaviour: routing, theme, modals
│   └── images/                 # Logos and icons (20 files)
│       ├── java.svg, javascript.svg, spring-boot.svg, angular.svg, ...
│       ├── calance-logo.png, nagarro-logo.svg
│       ├── integral-university-logo.png, ak-info-logo.png
│       └── school-crest.png, gold-medal.png
├── README.md                   # Project documentation
└── .gitignore                  # Files excluded from version control
```

## Run Locally

Open the project folder in VS Code, then open the integrated terminal
(**Terminal → New Terminal**) and start a local server:

```bash
python -m http.server 5500
```

Then open in your browser:

```text
http://localhost:5500
```

`index.html` is served automatically as the home page.
Stop the server with **Ctrl + C**.

> If `python` gives an error, try `py -m http.server 5500` (Windows)
> or `npx serve .` and open the localhost link shown in the terminal.

## Deployment

This is a static site, so deployment is a single step on either platform:

- **GitHub Pages** — push this folder to a GitHub repository, then enable
  **Settings → Pages → Deploy from branch** (`main`, root folder).
  The site goes live at `https://<username>.github.io/<repo>/`.
- **Vercel** — import the repository at [vercel.com](https://vercel.com);
  no build command or output directory configuration is needed
  (framework preset: *Other*). Every push then deploys automatically.

## Editing Guide

- **Content** (text, sections, links) → `index.html`
- **Colours / layout / fonts** → `assets/css/style.css`
- **Behaviour** (navigation, modals, theme) → `assets/js/script.js`
- **Logos / icons** → replace files in `assets/images/`

## Links

- LinkedIn: https://www.linkedin.com/in/zeeshan-ansari0786
- GitHub: https://github.com/zeeshan0909
- Email: zeecareer00@gmail.com
- Phone: +971 54 700 1216

## Notes

- Fonts load from Google Fonts, so an internet connection is needed for the
  exact font look; everything else works offline.
- The contact form has no backend — it composes an email in the visitor's
  chosen mail app instead of submitting to a server.

---

© 2026 Zeeshan Ansari. All rights reserved.
