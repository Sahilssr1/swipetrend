# Studio

Blender scripts behind every product picture, room scene and the web 3D model. Units are built from the width, height and depth published for each model.

```bash
python3.13 -m venv .venv && . .venv/bin/activate && pip install bpy pillow numpy
# optional: save an Archivo TTF as studio/font.ttf for the display digits
python tex.py                          # marble and brushed-metal textures
python products.py toushi 72           # signature-grey|silver|marble, toushi, senpai, kaze, cassette, sidesmart, front-780|950|1050|window|cassette|odu|vrf, glb
python scenes.py day 2000 1250 64      # day night marble office roof heat windowac explode coil-dust|frost|wash
python export.py                       # writes src/media/*.webp and public/*.webp
```

`products.py glb` writes `out/ac.glb`; copy it to `public/ac.glb`.
