# Drift
*The unexpectedly large impact of the moon.*

Passion project by **Senne De Backer** (Devine, 2026–2027) · Website: https://senne-debacker.github.io/drift/ (home, planning, blog) · CMS: [Pages CMS](https://app.pagescms.org)

![Concept render of Drift](docs/assets/drift-installation.jpg)

## Concept
Twice a day, the moon moves every ocean on Earth, and we hardly ever think about it. Drift makes that impact something you can feel.

A small Earth (≥ 1 m) floats in a dark room: a sphere projected from the inside, with oceans in the low-poly style of my WebGPU game *Wake*. The seas show today's live weather, and day and night follow the real clock. When nobody is around, the tide follows the real moon. Step up to the sphere and **you become the moon**: sensors in the base feel where you stand and the oceans rise towards you. The closer you come, the harder you pull, and a second bulge rises on the far side of the world. Together, visitors strengthen or cancel each other's pull.

## Research question
How can live ocean data, a spherical projection and the presence of visitors turn the pull of the moon into an experience you feel instead of read?

1. How do I project a WebGPU scene from the inside onto a sphere without distortion (fisheye rendering + calibration)?
2. How do I turn global live ocean data (waves, wind, clouds) into a beautiful, non-informative water shader?
3. How do I detect the position and distance of visitors around the sphere (ToF sensors on an ESP32)?
4. How do I translate tidal physics (moon, sun, visitors) into an image you understand at once?

## Deliverables
- A spherical display: translucent sphere ≥ 1 m, projector, fisheye lens, calibration tool
- The Earth in the Wake style, driven by global live ocean data
- Tides in TSL, driven by the real moon and sun and by visitors
- A base with a ring of distance sensors (ESP32 → browser)
- Sound that follows the tide (optional)
- Blog, this repo and a final video

## Tech
WebGPU · Three.js (TSL) · ESP32 · ToF sensors · Open-Meteo Marine · Meetnet Vlaamse Banken

## Planning (until the jury, week of 8 February)
| Weeks | Goal |
|---|---|
| 9–20 Dec | Small test sphere (30–40 cm) with laser pico projector + fisheye; first fisheye render |
| Christmas break | Global live data → water shader; tide shader |
| 4–17 Jan | ESP32 + ToF sensor ring; visitors as moons |
| 18–31 Jan | Sphere ≥ 1 m, base, projector; tests in a dark room |
| 1–7 Feb | Polish, sound, final video, documentation |

## Repo structure
- `docs/` – the website: home, planning, blog (Jekyll on GitHub Pages)
- `.pages.yml` – CMS config: edit posts and planning at app.pagescms.org
- `research/` – research notes and links
- `prototypes/` – code experiments (coming soon)
- `hardware/` – sphere, projector and sensor notes

Progress is tracked in GitHub Projects.
