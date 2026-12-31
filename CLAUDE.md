# CLAUDE.md

See README.md for commands and layout. Rules that are easy to break:

- **No invented claims.** Every specification or performance figure needs a published Hitachi source, a note in `src/data/notes.ts`, and a `<Ref>` where it appears. No testimonials, prices or awards.
- **Model data** is typed from Hitachi India’s 2026 catalogues in `studio/catalogue.py`, which writes `src/data/models.json` and `commercial.json`. Edit the script, never the JSON. `null` means the catalogue gives no value: say so or leave the row out, never fill it in.
- **Products outside our catalogues** (the client confirmed they sell all of these; iKasu, Set Free Sigma+, Set Free mini, chillers) are in `src/data/listings.ts` and use `/more/[id]`: only facts from Hitachi's site, its own photos, no model tables. Move one to the main data when its catalogue arrives. **Controllers** are in `src/data/controllers.ts` (`/business/controllers`).
- **Photos**: `studio/photos.py` turns the client's zip of Hitachi photos into `src/media/hiphoto-*.webp` and `src/media/photos.ts`. They are opaque on white, so they sit on `#fff` cards and get no drop-shadow (rule in `globals.css`). `photos.ts` holds all of them: import it in server components only; browser code imports single files (`lib/look.ts`, `data/categories.ts`).
- **Menu thumbs**: every menu entry names a picture, `public/menu/<id>.webp`, made by `studio/thumbs.py`. Each product on Hitachi's site has its own entry; don't group them (client request).
- **Site photos**: `src/media/site-*.webp`, five picked from 108 the client sent. Staff selfies in that zip carry home and site locations: never publish them without each person's OK.
- **Site videos**: four clips from the client's phone videos (`public/clips/work-*.mp4`, no sound) on `/projects`. Chosen to show no clear faces. The client confirmed all of it is Swipetrend's own work, and that BP Palace agreed to be named (their section is `#bp-palace`). Don't name any other venue without the same OK. The client wants only the useful pictures and videos, not every file they send.
- **Clips**: three Hitachi animations (from the same zip, as GIFs) are in `public/clips/` as MP4 with a WebP poster, played by `ui/Clip.tsx`.
- **Categories** follow Hitachi India's own grouping (Residential and Commercial) and live once in `src/data/categories.ts`. The desktop drop-downs (`layout/Mega.tsx`), the phone menu, the home page tabs (`home/Categories.tsx`) all read from it; the groups on `/business` come from `data/commercial.ts`.
- **3D models**: one builder per body in `studio/bodies.py` gives both the picture (`src/media/body-*.webp`) and the web model (`public/ac3d`). Wall units use `three/Viewer`, everything else `three/Studio`.
- The site belongs to **Swipetrend Pvt. Ltd.**, an authorised Hitachi dealer. Write as "we" for Swipetrend, never as Hitachi. Company facts come only from the company profile (`src/data/company.ts`).
- Keep the footer line saying this is the dealer's website, not Hitachi's.
- The logo is the client's own mark (an S with a crossing bar) redrawn as one vector in `components/ui/Logo.tsx`, name in Nunito ExtraBold, black `--logo` on light and white on dark, as the client asked; SVG files in `studio/logo/current/`. The client rejected the Crossflow tile (the other files in `studio/logo/`); new ideas are with them. Site colours (client's choice, 31 Dec 2026): white and near-white grounds, black logo and text, charcoal `--night` for dark sections, and a little deep red `--red` for the main button, the nav line and small labels. **No navy, no gold and no bright blue: the client rejected all three.** Keep red small, so the site doesn't pass for Hitachi's own. On photographs, buttons are frosted glass (`--glass`, `--glass-dark`).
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
