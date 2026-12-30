# Studio

Blender scripts behind every product picture, room scene and the web 3D model. Units are built from the width, height and depth published for each model.

```bash
python3.13 -m venv .venv && . .venv/bin/activate && pip install bpy pillow numpy
# optional: save an Archivo TTF as studio/font.ttf for the display digits
mkdir -p out
python tex.py                          # marble texture
python plate.py hot d 2400 1350 72     # hero photographs: hot|cool, d (2400x1350) or m (1080x2400)
python products.py toushi 80           # signature-grey|silver|marble, toushi, senpai, kaze, cassette, sidesmart, front-*
python scenes.py day 2000 1250 64      # day night marble office roof heat windowac explode coil-dust|frost|wash
python scenes_outdoor.py heat 2000 1250 72  # heat roof windowac office (use these over the ones in scenes.py)
python live.py                         # out/ac.glb and out/ao.png (baked occlusion) for the 3D viewer
python env.py                          # out/room.hdr, the room it reflects
python export.py                       # writes src/media/*.webp
```

Catalogue units: `python catalogue.py` writes the model data; `python bodies.py web all` makes `web/*.glb` with baked shade; `python bodies.py card all 1400 1000 72` makes the pictures (needs `hit.ttf`, Archivo expanded bold, beside it); `python bodies_publish.py` puts them in the site. Compress the GLBs with the meshopt command below into `public/ac3d`. `python rooms.py izen 2000 1250 72` renders the room scenes (izen, yoshi, maxroof).

The store walk-through lives in `showroom/`: put four TTFs there first (`hit` Archivo expanded bold, `air` Open Sans bold, `body` Open Sans, `script` Dancing Script), then `python shop.py a 800 32` (test views a, b, c, d), `python shop.py p-wall 6144 26` (one 360° picture, about 20 minutes on 4 cores) and `python publish.py`.

The hero camera in `plate.py` and `src/data/plates.ts` must match: the live air and digits are drawn over the photograph from the same position.
Compress the model with `npx @gltf-transform/cli meshopt out/ac.glb ../public/ac.glb --level medium`.
`silver.png` (brushed metal) is the source of `public/silver.webp`.
