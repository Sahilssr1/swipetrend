# CLAUDE.md

See README.md for commands and layout. Rules that are easy to break:

- **No invented claims.** Every specification or performance figure needs a published Hitachi source, a note in `src/data/notes.ts`, and a `<Ref>` where it appears. No testimonials, prices or awards.
- The site belongs to **Swipetrend Pvt. Ltd.**, an authorised Hitachi dealer. Write as "we" for Swipetrend, never as Hitachi. Company facts come only from the company profile (`src/data/company.ts`).
- Keep the footer line saying this is the dealer's website, not Hitachi's.
- The logo is one vector, `components/ui/Logo.tsx` (files for print and social in `studio/logo/`): the client's mark in its own navy `--logo`, name in Saira Italic, white on dark grounds. Don't recolour or retype it. Site colours: navy `--night`, deep navy `--brand` for buttons, gold `--gold` / `--gold-fill` for highlights and `--gold-ink` for text. No bright blue: the client rejected it.
- The contact form never sends data anywhere; it opens the visitor's own WhatsApp or email.
- Pictures are 3D illustrations from `studio/`. Store photos are Swipetrend's own. Don't add photos taken from Hitachi's site.
- One typeface (Outfit). In the hero its weight follows the temperature: heavier in heat, lighter in cool.
- Class names are global. Check for clashes before adding a short one.
- Filters keep their state in the URL; read `window.location.search` when writing, not `useSearchParams`.
- **Scrolling must stay smooth.** Every canvas uses `frameloop="demand"`: the hero draws only the air and pauses while scrolling, the coil dissolve redraws only when its progress changes, and the viewer only when turned. Photographs are plain images. Profile the home page after touching any of them.
- `/showroom` is a walk-through of the real store: five 360° pictures rendered by `studio/showroom/shop.py`, shown by `components/showroom/`. Markers in `src/data/showroom.ts` use the same metre coordinates as the Blender scene, so move them together. The exact models on display aren't confirmed, so don't name model numbers there.
- Section headings (`h2.d1`, `h2.d2`) wrap their text in `<Words>`; `lib/textMotion.ts` moves the words with Lenis' scroll event. Don't animate those headings any other way.
- 3D is client-only, pauses off-screen, and must have an image fallback plus a reduced-motion path.
- Pages that open on a dark picture set `data-hdr="dark"` on that section.
- Verify with `npm run build`, then Playwright at 1440, 820, 390 and 320 px, with and without reduced motion.
