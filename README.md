# Samrudh G Rao — Portfolio

Personal portfolio of **Samrudh G Rao**, AI/ML Engineer at SARN Technologies, Bengaluru.

**Live site:** https://samrudhrao13.github.io/Samrudh-Portfolio/

## What's in it

- **Home page:** about, education and certifications, experience, selected work, skills, GitHub activity and a contact form.
- **Case studies** for each product, covering the problem, what was built, the tech stack, integrations, key features and screens from the live product:
  - [Sustain Ledger Partners](https://samrudhrao13.github.io/Samrudh-Portfolio/sustain-ledger.html): GST invoicing SaaS, live at [sustainledger.in](https://sustainledger.in)
  - [Airavik](https://samrudhrao13.github.io/Samrudh-Portfolio/airavik.html): practice management for CA firms, live at [airavik.web.app](https://airavik.web.app)
  - [SARN Operations Platform](https://samrudhrao13.github.io/Samrudh-Portfolio/sarn-platform.html): internal operations and HR platform, live at [sarntech.in](https://sarntech.in)
  - [WRV Energy Portal](https://samrudhrao13.github.io/Samrudh-Portfolio/wrv-energy.html): OCR and LLM reading of utility bills, website live at [wrvenergy.com](https://wrvenergy.com)
- **Resume:** [`assets/Samrudh_G_Rao_Resume.pdf`](assets/Samrudh_G_Rao_Resume.pdf)

## How it's built

A static site with no build step: plain HTML, CSS and a little JavaScript.

| File | Purpose |
| --- | --- |
| `index.html` | Home page |
| `sustain-ledger.html`, `airavik.html`, `sarn-platform.html`, `wrv-energy.html` | Case studies |
| `404.html` | Not-found page used by GitHub Pages |
| `style.css` | Site-wide design system (light theme, navy accent, Source Serif 4 and Inter) |
| `case-study.css` | Layout for the case-study pages |
| `script.js` | Mobile menu, active nav link, fade-in on scroll, GitHub contribution graph |
| `assets/` | Photo, resume, logos, cover illustrations and product screenshots |
| `sitemap.xml`, `robots.txt` | Search engine indexing |

- **Contact form:** sent through [Formspree](https://formspree.io).
- **GitHub activity:** loaded in the browser from the public [github-contributions-api](https://github-contributions-api.jogruber.de), so the graph and the "contributions in the last year" figure update on their own.
- **Fonts:** Google Fonts.
- **Icons:** feature icons from [Lucide](https://lucide.dev); brand logos from [Simple Icons](https://simpleicons.org), [Devicon](https://devicon.dev) and [Iconify](https://iconify.design).

## Run it locally

```bash
python -m http.server 8080
```

Then open http://localhost:8080.

## Deploy

The site is published with GitHub Pages from the `main` branch (root folder). Pushing to `main` updates the live site within a minute or two.

## Updating content

- **Resume:** replace `assets/Samrudh_G_Rao_Resume.pdf`, keeping the same file name.
- **Product screenshots:** add images to `assets/screens/` and reference them in the case study's "Product screens" slider.
- **Certifications:** edit the certifications list in `index.html`, newest first.

## Contact

- Email: [samrudhgrao@gmail.com](mailto:samrudhgrao@gmail.com)
- LinkedIn: [samrudh-rao-589159257](https://www.linkedin.com/in/samrudh-rao-589159257/)
- GitHub: [samrudhrao13](https://github.com/samrudhrao13)
