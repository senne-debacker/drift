# Drift room simulator

A 1:1 first-person simulation of the installation: an 11 × 11 m dark gallery with a 1.3 m sphere on a pedestal (projector inside), other visitors walking around, spatial sound. Six experiences to compare how they *feel*:

| # | Name | Origin | In one line |
|---|------|--------|-------------|
| 1 | Glow | our process | The plankton lights up where people are; touch sends ripples across the ocean. |
| 2 | Touch | our process | Hold a place and stand in its weather: swell (audified), wind, rain, lightning in the room. |
| 3 | Creature | our process | A living ecosystem in a glass sphere; feeding (holding) favours curious creatures, tapping favours shy ones. |
| 4 | Drift | new | Make a light, let go: it drifts on (simulated) ocean currents with everyone's lights and gathers in the gyres. |
| 5 | Submerge | new | The sea of the place you touch fills the room as ~30,000 hanging LEDs; in a storm you go under. |
| 6 | Pulse | new | Lightning and earthquakes on Earth right now (simulated rates, real day/night), your heartbeat joins in. |

Controls: drag to look, WASD / arrows or tap the floor to walk, press and hold the sphere to touch it (from far away you walk up to it first), keys 1–6 switch, I opens the info panel. Headphones recommended.

Everything is simulated (weather regions, a stream-function model of the main ocean gyres, lightning hotspots weighted by local afternoon, earthquakes along plate boundaries). The real version would use live feeds (Open-Meteo Marine, NOAA OSCAR / Copernicus currents, Blitzortung, USGS).

Open `index.html` in a browser (Three.js r128, d3-geo and topojson from CDNs; `land.js` = Natural Earth 110m land).
