# Swipetrend Pvt. Ltd. website

Website of Swipetrend Pvt. Ltd., an authorised Hitachi AC dealer and HVAC company in Patna.

Next.js (App Router, static), TypeScript, React Three Fiber, GSAP ScrollTrigger, Motion, Lenis and [React Bits](https://reactbits.dev).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Settings

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origin for canonical URLs, sitemap and social cards |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `false` to keep search engines out |

Company details, services, sectors and project references are in `src/data/site.ts` and `src/data/company.ts`.

## Where things live

- `src/data/`: all product data and copy. `models.json` was parsed from the specification tables published on hitachiaircon.com/in (December 2026); don't edit figures by hand without a source.
- `src/data/notes.ts`: test conditions for every performance claim. Pages show them through `<Ref n>` and `<Notes>`.
- `src/components/three/`: hero scene, product viewer and the iceClean dissolve.
- `src/components/reactbits/`: vendored React Bits components.
- `src/media/`: rendered images. `studio/` holds the Blender scripts that make them; `studio/showroom/` is the 3D store (`shop.py save`, `shop.py p-wall 6144 26`, then `publish.py`).
