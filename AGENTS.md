# AGENTS.md

Guidance for AI coding agents working in this repository (loaded by Claude Code via CLAUDE.md). Read this first, and keep it updated when the project changes.

## Project

Personal portfolio and freelance site for **Muhammad Asad** (full stack developer), live at **https://asaddev.me**.

- Brand: **StackRise by Asad** (logo and header). The name search engines should see stays **Muhammad Asad** (titles, JSON-LD, footer, image alt text).
- Goal: win freelance enquiries and job interviews. Primary actions: contact form, Download CV, view work.
- Repo: `AsadAslam77/AsadAslam77.github.io`. Local path: `D:\Next js\MyPortfolio\AsadAslam77.github.io` (Windows, **PowerShell**).
- The owner is learning. Explain what you changed in plain language, and prefer small, reviewable commits.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`)
- Framer Motion (UI motion, scroll-linked effects), GSAP + ScrollTrigger + SplitType (kinetic text only)
- Firebase (Firestore for contact briefs, Analytics), EmailJS (email notification)
- Hosting: **GitHub Pages**, static export (`output: "export"`), custom domain via `public/CNAME`

## Commands (PowerShell)

```powershell
npm run dev              # dev server, http://localhost:3000
npm run build            # static export into out/
npx serve out            # preview the production build (use this for Lighthouse)
npm run typecheck        # tsc --noEmit (npx tsc --noEmit also works)
npm run lint
```

- PowerShell has no `touch`; use `New-Item path -ItemType File`.
- Never run `npm audit fix --force` (it downgrades Firebase and eslint-config-next). `package.json` pins `overrides: { "@grpc/grpc-js": "1.14.6" }`.
- Do not reintroduce `@tailwindcss/turbopack`. Tailwind runs through `postcss.config.mjs`.
- `npm run typecheck` only works **after** a build: `tsconfig` includes `.next/types`, and `app/layout.tsx` uses the generated `LayoutProps` type. On a clean checkout a standalone `tsc` fails with "Cannot find name 'LayoutProps'", which is why CI runs `lint` then `build` (the build type-checks) and has no separate typecheck step.

## Branches and deployment

- Work on **`asad-dev`**. Never commit straight to `main`.
- Publish by opening a pull request `asad-dev` -> `main`. Merging runs `.github/workflows/deploy.yml` (Node 22, `npm ci`, `npm run lint`, `npm run build`, deploys `out/`).
- GitHub Pages source must be **GitHub Actions**.
- `public/CNAME` (`asaddev.me`) and `public/.nojekyll` must always exist, or the domain/styles break.
- Commit style: conventional prefixes (`feat:`, `fix:`, `chore:`, `style:`, `perf:`, `content:`, `refactor:`).

## Environment variables

Local values live in `.env.local` (git-ignored). The same names are GitHub repository secrets and are passed to the build step in the workflow. **Never commit keys, never print them.**

```
NEXT_PUBLIC_FIREBASE_API_KEY / _AUTH_DOMAIN / _PROJECT_ID / _APP_ID / _MEASUREMENT_ID
NEXT_PUBLIC_EMAILJS_SERVICE_ID / _TEMPLATE_ID / _PUBLIC_KEY
```

When adding a new `NEXT_PUBLIC_*` variable, also add it to `deploy.yml` and tell the owner to add the GitHub secret. Firebase web keys are public by design; protection comes from Firestore rules and key HTTP-referrer restrictions.

## Static export rules (important)

This is a static site. Do not add: API routes, middleware, server actions, `getServerSideProps`, runtime image optimization, or dynamic routes without `generateStaticParams`.

- `next.config.ts`: `output: "export"`, `images: { unoptimized: true }`, `trailingSlash: true`.
- Internal URLs end with a slash: `/contact/`, `/services/<slug>/`.
- Metadata files (`sitemap.ts`, `robots.ts`) need `export const dynamic = "force-static"`.
- Images are served exactly as uploaded: use compressed WebP/JPEG, always set `width`/`height`, and descriptive `alt`.
- Backend work is client-side: Firestore writes + EmailJS from the browser.

## Folder structure

```
src/
  app/
    layout.tsx            fonts, metadata template, theme script, JsonLd, Background, Header, Footer
    page.tsx              home: Hero, Statement, Work, Services, Process, About, Resume
    contact/page.tsx      /contact/
    services/[slug]/page.tsx  /services/<slug>/ (5 pages, generateStaticParams)
    sitemap.ts robots.ts  force-static
    globals.css           design tokens + custom CSS (see below)
    icon.png apple-icon.png favicon.ico   (StackRise mark)
  components/
    layout/    Header, Footer, Container, Background, ThemeToggle
    brand/     Logo (real mark: public/images/logo-mark.png)
    sections/  Hero, Statement, Work, ProjectStack, Services, Process, ProcessTimeline, About, Resume, CallToAction, services/ServiceShowcase
    contact/   ContactForm (client), ContactSidebar
    motion/    MotionProvider, RevealOnView, KineticText
    seo/       JsonLd
    ui/        Chip, TechIcon
  content/     ALL copy and data (see rules)
  types/       project.ts, service.ts
  lib/         firebase.ts, analytics.ts
public/        CNAME, .nojekyll, og.png (1200x630), cv/Muhammad-Asad-CV.pdf, images/*
```

## Content rules

- **All text, links and data live in `src/content/*.ts`**, not in JSX: `site.ts` (name, url, email, social links, SEO text, `cvUrl`, `ogImage`, `brand`), `hero.ts`, `statement.ts`, `projects.ts`, `services.ts` (incl. `servicePage`), `process.ts`, `about.ts`, `resume.ts`, `contact.ts`, `footer.ts`.
- Components render content; they do not hard-code it. One edit in a content file should update every place it appears.
- Do not invent facts (numbers, clients, results). Unknown items use clear placeholders, never made-up claims.
- `projects.ts` feeds the home Work stack. `services.ts` feeds the Services showcase, the five `/services/<slug>/` pages, the sitemap and the `makesOffer` JSON-LD.

## Design system

Defined in `src/app/globals.css` (tokens on `:root`, light theme on `:root[data-theme="light"]`). Dark is the default; the theme toggle sets `data-theme` and saves it in `localStorage` (a pre-paint script in `layout.tsx` avoids a flash).

- Palette: emerald `--accent` / `--accent-soft`, amber `--highlight` (small accents: section label slashes, hover colours). Tokens are exposed to Tailwind: `bg-accent`, `text-muted`, `text-highlight`, `text-on-accent`, `bg-ghost`, `font-display` (Space Grotesk), `font-mono` (Geist Mono), `font-sans` (Geist).
- Surfaces: `.glass` (translucent), `.glass-solid`, `.glass-menu`, `.card-solid` (opaque), `.gradient-frame`, `.slot` (dashed placeholder).
- Section label pattern: amber skewed bar + mono uppercase label (`-skew-x-12 bg-highlight`).
- Light-mode contrast: use `text-accent-soft` (not `text-accent`) for green text on light backgrounds.
- Buttons: primary `bg-accent !text-on-accent rounded-full`; secondary `glass bg-ghost !text-fg`.
- `Container` sizes: `default` (1120), `medium` (1280), `wide` (1680).
- `Chip` looks its label up in `TechIcon` and shows the mark when one exists (Next.js, React, React Native, Shopify + Hydrogen, TypeScript, Node.js, Firebase, Tailwind, Expo). Unknown labels render as plain chips, so call sites pass any string.

### CSS gotchas

- **Unlayered CSS in `globals.css` beats Tailwind utilities.** Custom classes (`.kinetic`, `.glass`, `.card-solid`, ...) win over utility classes on the same element. Keep rule **order** inside the kinetic block; later rules override earlier ones at equal specificity.
- Global `a` styles set link colours; use `!text-fg` / `!text-on-accent` on styled links/buttons.
- Tailwind v4 uses individual `translate`, `scale`, `rotate` properties, so they compose with CSS animations that animate `transform`.
- `section[id]` has `scroll-margin-top: 110px` for the sticky header.
- The `<html>` tag carries `data-scroll-behavior="smooth"` (Next.js requirement for smooth scroll).

## What is built

**Header**: full-width sticky bar, `Logo`, links (`/#work`, `/#services`, `/#about`, `/contact/`, defined in `Header.tsx`), sliding theme switch, **Download CV** button (`site.cvUrl`). Mobile menu below `lg`.

**Hero**: StackRise-style: pill, three-line `<h1>` ("Hi, I'm Asad. I build websites, Shopify stores & apps."), CTAs (Explore My Work, Let's Talk; one row on mobile), tech strip, portrait composition with arcs, grid and floating Shopify/React/Next.js tiles. Portrait file `public/images/asad-portrait.webp` (transparent WebP, 920x1152 - `hero.portrait.width/height` must match the real file); if missing at build time a placeholder renders (`existsSync` check). Entrance animations are plain CSS (`.fade-up`, `.fade-left`) so the hero needs no JS.

**Statement**: two `KineticText` blocks - the `<h2>` headline, then the body copy as `as="p" tone="muted"`. Both use the same treatment (`font-display`, `uppercase`, `font-bold`, tight leading and tracking); the body is about half the size and settles into `--muted`, so hierarchy comes from scale and colour rather than a second typeface. Scroll-scrubbed (`scrub: true`), bidirectional **Bayer 4x4 dither wipe**: rest -> accent speckle builds -> **solid accent hold** -> foreground eats the accent -> settled, with a diagonal front across lines (`LAG`) and a soft accent bloom that travels with the wave. Stage timings were measured off a reference clip. GSAP/SplitType are imported lazily inside the effect. The real text stays once in the HTML (`<h2 aria-label>` for the heading, `.sr-only` span for the `<p>`, both beside an `aria-hidden` animated span). Reduced motion shows finished text. `.kinetic` must stay `display: block`: ResizeObserver reports a zero content box for non-replaced inline elements, so a re-wrap would never re-measure and the wave scatters into disconnected patches instead of one travelling front. Any change to the element's own box re-measures (a mobile address bar changes the viewport height, not the element's, so it does not fire).

- Tuning: `BAND` (band width), `LAG` (line stagger), `A_END`/`B_START` (the solid-accent hold sits between them), `CELL_RATIO` (dither pixel as a fraction of the font size - `--kt-cell` is written by the component, not set in CSS).
- Colours: `--kt-accent` (letters, `var(--accent-soft)`) and `--kt-glow` (bloom, `var(--accent)`) on `.kinetic`.

**Work**: `ProjectStack`, sticky stacking cards (sticky `top` grows per card, previous cards scale down via `useScroll`). Cards are opaque (`card-solid`). Data from `content/projects.ts`.

**Services**: `Services` (server) renders `ServiceShowcase` (client) - a numbered `<ol>` of the five services. Hover or focus selects a row; desktop shows one shared sticky preview image that crossfades, phones show a small thumbnail per row. `Services` checks each `image` with `existsSync` at build time, so a missing file degrades to a coloured tile rather than a broken image. Every row title links to its detail page.

The older pinned, scroll-driven Services layout (`ServiceTabs`, `ServicePanel`, `PreviewStage`, `previews`, `devices`, the `.svc-*` / `.pv-*` CSS and the CSS mock previews) was removed - do not reintroduce it.

**/services/[slug]/**: five statically prerendered detail pages (`generateStaticParams` over `services`, required for static export). Each has `generateMetadata` (title, description, canonical, OG/Twitter), JSON-LD `Service` + `BreadcrumbList`, an `<h1>`, the `gets` list, the `stack` as `Chip`s, a CTA to `/contact/` and links to the other four services. Page copy lives in `servicePage` in `content/services.ts`. Adding a service to `content/services.ts` creates its page and sitemap entry automatically.

**Process**: three steps (Talk, Quote, Build and deliver).


**/contact/**: server-rendered page; `ContactForm` (client) validates, writes to Firestore collection `quotes` (fields: name, email, projectType, budget, timeline, message, createdAt), then sends an EmailJS notification (best effort), tracks `quote_submitted`. Honeypot field blocks bots. EmailJS template variables: `{{name}} {{email}} {{projectType}} {{budget}} {{timeline}} {{message}}`. JSON-LD: `ContactPage` + breadcrumb.

**Footer** (shared via layout): link columns (from `content/footer.ts`), glowing availability node, outlined wordmark (`--wordmark` token), bottom bar. The CTA card lives in its own `CallToAction` section. Footer service links point at the homepage anchors (`/#service-<slug>`), not the `/services/<slug>/` pages.

### Firestore rules (keep in sync with the form fields)

Visitors may only `create` a document in `quotes` with exactly the allowed fields, size limits, and `createdAt == request.time`; read/update/delete are denied. If you add a form field, update the rules and tell the owner.

## SEO rules

- One `<h1>` per page, `<h2>` per section, `<h3>` per card/item. Hero `<h1>` is "Hi, I'm Asad..."; the full name stays in the portrait caption, alt text, title and JSON-LD.
- Every page exports `metadata`: `title` (layout template adds `| Muhammad Asad`), `description`, `alternates.canonical`, Open Graph and Twitter images (`/og.png`, 1200x630; the root layout sets `metadataBase`).
- Structured data: root `JsonLd` (`WebSite`, `Person` with `alternateName` = brand, `makesOffer` from services); per-page JSON-LD on Contact (`ContactPage`) and each service page (`Service` + `BreadcrumbList`).
- New public pages must be added to `src/app/sitemap.ts` and linked from the header or footer.
- Mock/placeholder text in previews is wrapped in `data-nosnippet` / `aria-hidden`.
- External links: `target="_blank" rel="noopener noreferrer"`, descriptive link text.
- Google Search Console is verified via a DNS TXT record (**do not delete it**); sitemap submitted: `https://asaddev.me/sitemap.xml`.

## Accessibility and performance

- Respect `prefers-reduced-motion` everywhere: CSS animations are wrapped in `@media (prefers-reduced-motion: no-preference)` or disabled, Framer Motion springs fall back, kinetic text shows finished text.
- Decorative elements: `aria-hidden`. Interactive elements: real `<button>`/`<a>`, visible focus, labels, `aria-current` for active nav.
- Server components by default; add `"use client"` only for state, effects or browser APIs. Heavy libraries are imported lazily when only one component needs them.
- Test performance on the **production build** (`npm run build` + `npx serve out`), in an Incognito window. Dev-server scores are misleading.
- Prefer radial gradients over large `filter: blur()` layers for glows.

## Coding conventions

- TypeScript strict; no `any`. Type content shapes in `src/types`.
- Tailwind utilities first; use `globals.css` only for tokens, shared surfaces, complex animations, or layout that depends on viewport height/media queries.
- Small, focused components. Content in `src/content`, behaviour in components.
- Do not remove or rename public URLs without adding a redirect plan.
- Typographic apostrophes in visible copy ("I'm" written as I’m).

## Open items / TODO

- Real project screenshots in `public/images/projects/` (set `image` in `content/projects.ts`); currently dashed placeholders.
- `GetUnityCodes.com` tech stack is empty in `projects.ts`; PetNove has no public link (shows "Private project"); Kodexl is not in `projects.ts` yet.
- `contactInfo.whatsapp` in `content/contact.ts` is empty (WhatsApp link hidden until set).
- Confirm `public/cv/Muhammad-Asad-CV.pdf` and `public/images/asad-portrait.webp` exist, otherwise buttons 404 / placeholder shows.
- Case-study pages per project (SEO), IndexNow, restricting the Firebase API key to `asaddev.me/*` and `localhost:3000/*`.
- `app/not-found.tsx` renders an empty fragment: the 404 page is blank.
- `about.photo.src` (`/images/asad-about.webp`) does not exist yet, so About shows the monogram stand-in.
- Bing Webmaster Tools (import from Google Search Console).

## Definition of done (before opening a PR)

1. `npm run lint` and `npm run build` pass with no errors or new warnings (the build type-checks; see the typecheck caveat under Commands).
2. Checked in dark and light mode, at ~390px, ~768px and desktop width.
3. Reduced-motion emulation shows no animation and nothing is hidden.
4. New copy lives in `src/content`; new pages have metadata, a sitemap entry and a heading hierarchy.
5. `out/` contains `CNAME`, `.nojekyll`, `og.png`, `sitemap.xml`, `robots.txt`.
6. No secrets in the diff; `.env.local` not staged.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
