# CLAUDE.md

See README.md for commands and layout. Rules that are easy to break:

- **No invented claims.** Every specification or performance figure needs a published Hitachi source, a note in `src/data/notes.ts`, and a `<Ref>` where it appears. No testimonials, prices or awards.
- **Model data** is typed from Hitachi India’s 2026 catalogues in `studio/catalogue.py`, which writes `src/data/models.json` and `commercial.json`. Edit the script, never the JSON. `null` means the catalogue gives no value: say so or leave the row out, never fill it in.
- **Products outside our catalogues** (the client confirmed they sell all of these; iKasu, Set Free Sigma+, Set Free mini, chillers) are in `src/data/listings.ts` and use `/more/[id]`: only facts from Hitachi's site, its own photos, no model tables. Move one to the main data when its catalogue arrives. **Controllers** are in `src/data/controllers.ts` (`/business/controllers`).
- **Photos**: `studio/photos.py` turns the client's zip of Hitachi photos into `src/media/hiphoto-*.webp` and `src/media/photos.ts`. They are opaque on white, so they sit on `#fff` cards and get no drop-shadow (rule in `globals.css`). `photos.ts` holds all of them: import it in server components only; browser code imports single files (`lib/look.ts`, `data/categories.ts`).
- **Home demo** (`home/HomeDemo.tsx`, `demo.css`): a phone and a remote share one state and run a 3D-rendered AC. The pictures come from `studio/demo.py` (Blender: wall with the flap shut and open, tall and wide remote, phone); button positions in the TSX are the millimetres used there. The air is the hero's own (`three/Air.tsx` through `three/DemoAir.tsx`, which matches the Blender camera). It is a demonstration and must stay labelled as one.
- **No empty columns**: beside a long list use `.beside` (heading plus picture, `pages.css`); plain `.split` headings are sticky. The footer grid must match the number of groups in `footerNav`.
- **Print**: `node studio/print/make.js` draws the visiting card (90 × 54 mm, 3 mm bleed) and shop boards (12 × 4 ft and 6 × 4 ft, at 1:10). No Hitachi logo on them: that artwork has to come from Hitachi.
- **Menu thumbs**: every menu entry names a picture, `public/menu/<id>.webp`, made by `studio/thumbs.py`. Each product on Hitachi's site has its own entry; don't group them (client request).
- **Site photos**: `src/media/site-*.webp`, five picked from 108 the client sent. Staff selfies in that zip carry home and site locations: never publish the originals. Four crops (black and white, no stamp, no names) are on `/about#team` because the client asked for them; take one down at once if the person asks.
- **Site videos**: four clips from the client's phone videos (`public/clips/work-*.mp4`, no sound) on `/projects`. Chosen to show no clear faces. The client confirmed all of it is Swipetrend's own work, and that BP Palace agreed to be named (their section is `#bp-palace`). Don't name any other venue without the same OK. The client wants only the useful pictures and videos, not every file they send.
- **Clips**: three Hitachi animations (from the same zip, as GIFs) are in `public/clips/` as MP4 with a WebP poster, played by `ui/Clip.tsx`.
- **Categories** follow Hitachi India's own grouping (Residential and Commercial) and live once in `src/data/categories.ts`. The desktop drop-downs (`layout/Mega.tsx`), the phone menu, the home page tabs (`home/Categories.tsx`) all read from it; the groups on `/business` come from `data/commercial.ts`.
- **3D models**: one builder per body in `studio/bodies.py` gives both the picture (`src/media/body-*.webp`) and the web model (`public/ac3d`). Wall units use `three/Viewer`, everything else `three/Studio`.
- The site belongs to **Swipetrend Pvt. Ltd.**, an authorised Hitachi dealer. Write as "we" for Swipetrend, never as Hitachi. Company facts come only from the company profile (`src/data/company.ts`).
- Keep the footer line saying this is the dealer's website, not Hitachi's.
- The logo is "Happy AC" (an air conditioner whose breeze is a smile), chosen by the client on 31 Dec 2026, with the name in lowercase Plus Jakarta Sans Bold. `studio/logo/build.py` draws every version and writes `components/ui/logo-paths.ts`; `studio/logo/export.js` makes PNG, PDF and the site icons. Black with a red smile on light, white with a lighter red smile on dark, all white on red. The client's download is `public/logo/swipetrend-logo.zip` (rebuild it when the logo changes). The earlier S mark is in `studio/logo/previous/`.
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
