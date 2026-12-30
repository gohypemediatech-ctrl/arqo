# Capezzone Architecture recreation

## ARQO update

The supplied `arqo.zip` SVG logos are now in `public/brand` and used in the header, introduction, footer, and favicon. Lenis provides smooth wheel and anchor scrolling with native touch scrolling and a reduced-motion fallback. Added continuous project wipes, parallax, heading entrance animations, image reveals, and scroll-linked word highlighting.

The requested Claude artifact could not be read: the shared page and its public preview endpoint return a Cloudflare verification challenge. Its content has **not** been applied. The existing architecture copy, projects, and contact destinations remain pending the artifact's exported HTML or pasted text. Do not treat them as ARQO business information.

`scripts/verify-arqo.mjs` verifies the supplied SVG, smooth wheel interpolation, Explore navigation, continuous project wipe, mobile menu, and reduced-motion fallback.

The Next.js app renders locally stored pages, images, logos, and fonts captured from https://www.capezzonearchitecture.com/. It does not depend on the reference website at runtime.

## Run

```sh
npm run dev
npm run build
npm run start
npm run lint
```

`content/pages.json` contains the captured page markup, styles, and metadata. `app/[[...slug]]/page.tsx` statically renders the English and French routes. `app/site-interactions.tsx` implements navigation, project categories, history, scroll reveals, the featured project sequence, skill image transitions, and the email enquiry workflow. Assets are stored in `public/media` and `public/_nuxt`.

## Differences from the reference

- The homepage uses the reference's original video poster as a still image. Remote video and audio files were not acquired or embedded.
- The logo introduction and scroll transitions are locally implemented approximations.
- The contact form validates the fields and prepares a message in the visitor's email application. It does not submit to the original site's backend. External Instagram, telephone, email, and attribution links retain their destinations.
- Images use local high-resolution WebP files instead of the original full responsive image sets.
- Reference analytics, remote JavaScript, and CAPTCHA integrations are not included.

## Evidence and verification

The requested reverse-engineer-anything skill was read, including its connection recovery guidance. Its REA MCP tools and CLI were unavailable in this session. Evidence came from direct public HTML/CSS inspection and browser observation, not REA output.

`scripts/capture-reference.mjs` records public pages and assets; it skips video and audio. `scripts/inspect-reference.mjs` records the reference with media requests blocked. `scripts/verify-site.mjs` checks the local production site on port 3005 using installed Chrome. `scripts/verify-motion.mjs` checks the intro, featured scroll sequence, and skill hover states. Reference captures and screenshots remain in the ignored `.reference` directory.

Verified: production build, ESLint, all 56 routes, all 259 local assets, internal link resolution, desktop and mobile navigation, project category filtering and browser history, French language switching, contact field validation, and the motion interactions. Browser checks reported no uncaught JavaScript errors.

The page layout, typography, imagery, copy, routes, and responsive CSS were observed directly. Original backend behavior and the complete original animation timing were not reproduced.
