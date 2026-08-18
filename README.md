# My Brazilian Doctor — Home Page

React implementation of the Home Page of **https://www.mybraziliandoctor.com.br/**, built to the
five acceptance criteria: faithful layout, clean and reusable code, **Lighthouse mobile above 90**,
working interactive elements, and Git as the deliverable.

Stack: **React 19 · Vite · React Router · REST**, with a simulated endpoint in the same shape as the
future API.

---

## Lighthouse — mobile, on the built site

Lighthouse CLI, mobile preset (Moto G4, 4× CPU throttling, simulated slow 4G), against the
production build:

| Category | Score |
| --- | --- |
| Performance | **100** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

| Metric | Value |
| --- | --- |
| First Contentful Paint | 1.2 s |
| Largest Contentful Paint | 1.3 s |
| Total Blocking Time | 30 ms |
| Cumulative Layout Shift | **0** |

Full report: [`lighthouse-report/mobile.report.html`](lighthouse-report/mobile.report.html) — open it
in a browser.

Repeated runs on the development machine land between 96 and 100 (TBT 8–180 ms), with the
occasional outlier when the machine itself is busy — the bytes are identical every run, so those
are the measurement environment, not the page. The authority is
[CI](.github/workflows/ci.yml): it runs Lighthouse on every push and **fails the build if any
category drops below 90**.

---

## How the score is protected

The 90 was treated as a build constraint, not a final check.

1. **The route is pre-rendered.** `npm run build` renders the page to HTML with
   `react-dom/server` ([`scripts/prerender.js`](scripts/prerender.js)) and writes it into
   `dist/index.html`. The visitor gets painted markup instead of an empty `<div id="root">`, so the
   first paint never waits for the bundle — that is the single change that moves a React SPA out of
   the 60–75 band.
2. **CSS is inlined at build time** (~18 kB) and the render-blocking `<link>` is removed, so the
   painted HTML needs zero blocking requests.
3. **Only four components hydrate — islands, not the whole page.** The header (mobile drawer), the
   video facade, the booking form and the slider are each marked with
   [`<Island>`](src/components/Island.jsx) and hydrated from their own chunk, one per idle period,
   **the slider last** because it is the heaviest. Hero, offers, articles, closing band and footer
   are static HTML that React never touches. React itself sits behind a dynamic import in
   [`src/main.js`](src/main.js), so the entry script is 2 kB and React is not even downloaded until
   the page has gone quiet. Any real interaction (pointer, touch or key) cancels the waiting and
   hydrates immediately, so nothing ever feels dead.
4. **The slider carries no library.** It is native CSS scroll-snap, so it scrolls and swipes before
   any JavaScript runs; JS only adds the arrows, dots and active-slide tracking.
5. **The video is a facade.** A local WebP poster stands in for the YouTube player until the visitor
   clicks it, keeping roughly a megabyte of third-party JavaScript out of the first load.
6. **Images are WebP at the exact widths each breakpoint paints**
   ([`scripts/optimize-images.mjs`](scripts/optimize-images.mjs)), every one with `width`/`height`
   set — CLS is **0**. The hero is preloaded with `fetchPriority="high"`.
7. **No webfont request.** The reference site renders in the system Helvetica stack, so matching it
   faithfully also means zero font bytes and no swap.

Client payload on first load: **2 kB of JavaScript** plus the inlined CSS. The React chunk
(206 kB raw / 66 kB gzip) and the four island chunks (1.4–5.2 kB each) arrive afterwards, off the
critical path.

## Fidelity: how the breakpoints were chosen

The reference's own stylesheet was read before any component was written, and its breakpoints were
used rather than framework defaults:

```
mobile   (min-width: 0px)   and (max-width: 767px)
tablet   (min-width: 768px) and (max-width: 1024px)
desktop  (min-width: 1025px)
```

Colours (`#1c3a80` header/footer, `#092e54` dark band, `#0073d1` CTA, `#f8f6ee` page) and the type
scale (36 px / 29 px headings, 18 px / 14 px body, `line-height: 2` on paragraphs) were measured
from the same file and live in [`src/styles/tokens.css`](src/styles/tokens.css).

One deliberate deviation, for accessibility: the reference blue `#0073d1` reads 4.43:1 as *text* on
the cream background, just under WCAG AA. Blue **backgrounds** are unchanged; blue **text** uses
`#005ba8`. Without it, Accessibility caps at 97.

---

## Structure

```
src/
├─ components/
│  ├─ Island.jsx  marks a subtree for hydration
│  ├─ layout/     Header, MobileDrawer, Footer
│  ├─ sections/   Hero, Intro, Offers, VideoSection, ConditionsSlider,
│  │              Articles, BookingForm, ClosingCta
│  └─ ui/         Button, Card, Field, SectionHeading, SmartLink, Stars
├─ data/home.js   every string from the reference, in one place
├─ lib/api.js     REST client
├─ routes/        Home.jsx + registry.js (the routes the app owns)
├─ styles/        tokens.css + global.css
├─ App.jsx        React Router — Home is the only route for now
├─ main.js        client entry: schedules island hydration
├─ hydrate.jsx    the React half, loaded on idle
└─ entry-server.jsx
api/appointments.js   simulated REST endpoint
```

Sections are split the way the reference page is split; anything repeated (button, card, field,
heading, link) is a primitive, and the rest is composition. Content arrives through props, so
swapping the reference copy for the client's own text is a one-file change.

`SmartLink` renders a React Router `<Link>` for routes the app owns and a plain `<a>` for the pages
that are not built yet — add a path to [`src/routes/registry.js`](src/routes/registry.js) and every
link to it becomes a client-side transition, with no component change.

## Interactive elements

- **Booking form** — controlled, validates on blur and on submit, per-field error messages,
  submitting / success / error states, `POST`s to `/api/appointments`.
- **Slider** — CSS scroll-snap; arrows, dots, and `←` `→` `Home` `End` key support; labelled
  region with `aria-current` on the active dot.
- **Mobile drawer** — closes on Escape and on backdrop click, restores focus to the trigger, locks
  body scroll.
- **Video** — click-to-load facade.
- **Buttons** — one primitive, rendering `<a>` or `<button>` according to what it actually does.

## The REST endpoint

The production API does not exist yet, so [`api/appointments.js`](api/appointments.js) answers in
the shape the real one is expected to use:

```
POST /api/appointments
201 { "data":  { "id", "status", "name", "email", "phone", "reason", "message", "createdAt" } }
422 { "error": { "message", "fields": { "<field>": "<message>" } } }
```

It runs as a Vercel Function in production and through a small Vite middleware in `dev` and
`preview`. Server-side rules match the client-side rules exactly. When the real API is ready, set
`VITE_API_BASE_URL` (see [`.env.example`](.env.example)) — no component changes.

## Running it

```bash
npm install          # also enables the pre-commit hook
npm run dev          # http://localhost:5173 — pre-renders in dev too, so dev matches production
npm run build        # client + SSR + pre-render into dist/
npm run preview      # serves the built, pre-rendered site
npm run lint         # ESLint — 0 errors, 0 warnings
npm run lhci         # Lighthouse CI against dist/, asserts every category >= 90
npm run optimize:images   # regenerates public/images from assets-src/
```

## Quality gates

- **Pre-commit** ([`.githooks/pre-commit`](.githooks/pre-commit)) runs ESLint; a commit with an
  error or a warning does not pass. Enabled automatically by `npm install`.
- **CI** runs ESLint, the build, and Lighthouse on every push, and uploads the report as an
  artifact.
- ESLint carries the React, React Hooks and jsx-a11y rule sets, `--max-warnings=0`. The console is
  clean in both dev and production: no key warnings, no unknown-prop warnings, no effect-dependency
  warnings, no hydration mismatch.

## Notes on content

Text and images come from the reference site, as agreed for this stage. Two points worth flagging:

- The reference shows an aggregate Google rating but publishes no individual review texts (its
  `/reviews` page is a 404), so the slider presents the real "What We Treat" conditions rather than
  invented testimonials. If you want a testimonial slider, send the review texts and they drop into
  the same component.
- Booking on the reference goes to an external scheduling provider (vCita). Those CTAs still point
  there; the on-page form is the additional REST-backed form required by the brief.

Scope of this milestone is the Home Page only. React Router is already configured with Home as the
single route, so the remaining pages plug in without touching the layout.
