# Norbury 476

The [viewer](https://cenzwong.github.io/web/norbury/) runs as a standalone HTML file. Edit the files under `src`, then run `npm install` and `npm run build` from that directory. Commit the rebuilt `index.html`. The 3MF is embedded at build time. The viewer has no third-party network requests.

## Export

Select 匯出. GLB units are metres. Y is up and +Z faces the street. The ground floor finish is at Y = 0, with floors at 2.68 m intervals. The model is an approximation from a viewing video, layout drawings, a street image and a site plan. Verify dimensions independently.

- **Complete** contains the three floors, two stair flights, fittings, a brick exterior, dormer, pitched roof, rooflights, windows and entrance. The loft follows the modelled pitch. Roof construction, window reveals and the panel above the kitchen are schematic.
- **Interior** retains the enclosure, glazing, stairs and loft linings. It omits exterior finishes, tiles and street details.
- Furniture and site are independent of the viewer switches. The site includes the garden, driveway with both cars, fencing and the attached 475 massing. The invisible 477 solar proxy, camera, simulated lights and temporary display helpers are excluded.

The exporter assembles a detached hierarchy and fixes floor transforms explicitly. The complete export and street scene share the same envelope. The original solid house block is no longer used. GLBs contain separate editable meshes with joints and trim. They are visualization assets, not fused print solids.

## Printing

The fixed **1:100** plate is in millimetres. Four free-standing parts are arranged side by side in floor order, followed by the roof. Each floor measures 43.76 × 93.20 mm. Total stacked height is about 99.08 mm. Reposition parts in a slicer for the available bed. There are no registration pins. The roof lifts off at the knee walls. Stairs are solid with a closed base beneath the first-floor flight. Window openings, rooflights, dormer and partitions are simplified. Nominal internal and external wall thicknesses are 1.0 and 1.6 mm. Furniture and site are omitted.

For geometry updates only, use the optional offline tools in `src/print`. Install Python Playwright with Chromium, NumPy, manifold3d, trimesh and lib3mf in a separate environment. After the npm install, run `python capture.py` there to refresh the wall and tread inputs from the JS generators. Review the captured dimensions and the simplified roof in `makeprint.py`. Run `python makeprint.py` and independently slice the generated file before replacing the approved asset one directory up. Rerun the viewer build. No print tooling runs in the browser.

## Verification for this release

All eight GLB combinations passed Khronos glTF Validator and imported in Blender 4.3.2. Front and rear renders were inspected. Default complete model bounds including trims span 4.51 × 9.91 × 10.34 m (X, Y, Z). Structural room width is 4.056 m and depth 9 m across the footprint. The print plate passed lib3mf read-back, manifold and connected-volume checks on each part. PrusaSlicer 2.9.0 (unofficial WebAssembly build) generated G-code with a 0.4 mm nozzle and 0.2 mm layers. No physical test print was made. Inspect bridging and support settings for your printer.
