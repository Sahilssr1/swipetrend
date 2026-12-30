# Hitachi Air Conditioners: website concept

An independent design concept for Hitachi air conditioners in India. It is not affiliated with Hitachi, Ltd. or Bosch Home Comfort Group.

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
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` lets search engines index the site. Off by default: turn it on only with the brand owner's permission |

`site.concept` in `src/data/site.ts` controls the notice above the header.

## Where things live

- `src/data/`: all product data and copy. `models.json` was parsed from the specification tables published on hitachiaircon.com/in (December 2026); don't edit figures by hand without a source.
- `src/data/notes.ts`: test conditions for every performance claim. Pages show them through `<Ref n>` and `<Notes>`.
- `src/components/three/`: hero scene, product viewer and the iceClean dissolve.
- `src/components/reactbits/`: vendored React Bits components.
- `src/media/`: rendered images. `studio/` holds the Blender scripts that make them.
