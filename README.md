# Stack by Prakhar

Portfolio of **Prakhar Mittal**: Full Stack Engineer for production software (SaaS · AI Applications · APIs · Automation · Cloud Infrastructure), based in Jaipur, India.

Built with Astro 7, GSAP + ScrollTrigger, Lenis and Sass. The output is a fully static site (`dist/`).

## Commands

```bash
npm ci                    # install (Node >= 22.23.4, see .nvmrc)
npm run dev               # dev server at http://localhost:4321
npm run build             # production build -> dist/
npm run preview           # serve dist/ locally
npm run check:content     # content integrity checks on dist/ (run after build)
node scripts/check-content.mjs --links   # also requests every external link
```

## Where content lives

Everything personal is in `src/data/`. Components only render this data.

| File | Contents |
| --- | --- |
| `site.ts` | Brand, name, title, location, contact, socials, EmailJS public IDs, About story |
| `experience.ts` | Work history and education (`CGPA = '7.54'`) |
| `projects.ts` | All 22 projects: 6 `featured` (Work fly-through) and 16 archive, with ownership labels |
| `skills.ts` | `years` map (the **only** place durations are defined), pitch squad, bench, capability rows |
| `credentials.ts` | Certificates shown in Laurels |

`projects.ts` throws at build time if there are not exactly 22 projects and 6 featured, if an ID is duplicated, or if a project has no ownership.

### Ownership rules

- `Personal Project`: Prakhar's own work.
- `Internship Project` + organisation: SpendWise AI (Credex) and AI Smart Language Detection (Ashwam).
- `Kwikster Innovative Optimisations Pvt. Ltd.`: employer work (Employee Management System). It is never linked as a personal repository.

## Sections

Hero, About, Earth, **Journey** (new), Laurels, The Stack (pitch), Work (6 featured), **Archive** (new: filters, Load More, details modal), My Way, CTA, footer. There is also a contact modal (EmailJS) and the ECHO chatbot, which answers only from `src/data/`.

## Deployment (Vercel)

`vercel.json` in this folder configures the build. In the Vercel project settings:

- **Root Directory:** `site`
- **Framework preset:** Astro (auto-detected); build `npm run build`, output `dist`
- **Node.js version:** 22.x
- **EmailJS:** add the production domain to the allowed origins in the EmailJS dashboard.

The legacy site configs at the repo root (`vercel.json`, `netlify.toml`, `.github/workflows/deploy.yml`, `public_html/_redirects`) still serve the old `public_html/` site. They are intentionally untouched until cutover.

## Licence and credits

The interactive engine is adapted, with changes, from the portfolio of Antoine Wodniack, via an intermediate adaptation used with permission. It is licensed under **CC BY-NC 4.0**. See `LICENSE.md` and `/humans.txt`. Fonts: Bigger Display (free), Newsreader and Geist Mono (SIL OFL 1.1, in `public/fonts/LICENSES/`). Prakhar Mittal's personal content is not covered by the CC licence.
