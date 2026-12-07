# Weltstern Dental · Client Preview

Premium, fully responsive React website for **Weltstern Dental**, the dental division of Weltstern.

## Stack
React 18 · Vite 5 · TypeScript · Tailwind CSS 3 · React Router 6 · Framer Motion · React Hook Form · Lucide React · self-hosted fonts (Cormorant Garamond + DM Sans) · pnpm

## Commands
```bash
pnpm install      # install dependencies
pnpm dev          # local dev server at http://localhost:5173
pnpm build        # type-check + production build to /dist
pnpm preview      # serve the production build
```

## Where to edit content
| What | File |
|---|---|
| Brand, logo swap point, contact details, social links, section toggles, navigation | `src/data/siteConfig.ts` |
| Treatments (proposed, `confirmed: false`) | `src/data/treatments.ts` |
| Specialists (placeholders) | `src/data/doctors.ts` |
| FAQs | `src/data/faqs.ts` |
| Image registry (source of every photo) | `src/data/images.ts` |
| Design tokens (colours, type scale, radii) | `tailwind.config.js`, `src/styles/index.css` |

### Logo
The original gold Weltstern wordmark is in `src/assets/logos/weltstern-logo.png` and set in `siteConfig.logo`. To swap it (e.g. for an SVG or a lighter version for green backgrounds), replace the import there.

### Contact details
Every contact field is `null` until confirmed. Phone/WhatsApp buttons, address and structured data appear only once real values are set.

## Preview-phase notes
- `noindex, nofollow` is set in `index.html`. Remove it at launch.
- The consultation form validates locally and shows a clearly labelled **demo** confirmation. Nothing is sent or stored. Connect it to a secure endpoint before launch.
- Routing uses `HashRouter` so the build works on any static host. Switch to `BrowserRouter` once hosting has an SPA fallback.
- Swiper.js was not added: no section needed a true carousel. Add it only if a gallery needs one.
- Smooth scrolling uses Lenis; parallax uses Framer Motion transforms. Both switch off for visitors who prefer reduced motion.
- Specialist portraits and before/after images stay as labelled placeholders until real, approved assets exist.
