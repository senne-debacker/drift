# Visual studies #1
A rotating Earth in three styles (Facets, Ink, Glow), to choose the visual direction of Drift.

- Tide: the real tidal formula (`1.5·cos²θ − 0.5` per moon), exaggerated so you can see it.
- Visitors: press and hold = you pull; "Visitors: auto" adds two wandering visitors (RNG). Nobody there → the moon takes over.
- Weather: **simulated** storms (RNG), to be replaced by live data (Open-Meteo Marine).
- Land: Natural Earth 1:110m (`land.js`, from world-atlas).

Run: open `index.html` through a local server (e.g. `npx serve .`). Uses Three.js r128 (WebGL) for this sketch; the final version moves to WebGPU/TSL.
