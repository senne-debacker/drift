# Drift – Process dossier
Running log of decisions, research and experiments. Short entries; the blog has the long versions.

## Oct–Nov 2026 · Briefing and brainstorm
- Briefing: explore technology beyond the curriculum, documented process (blog, GitHub, Projects).
- Brainstorm: Alps/snowfall, Matterhorn, Zadar sea organ, Kortrijk station lights, AR sandbox. Kept coming back to the sea.

## Early Dec · Drift v1 (North Sea)
- Concept: live North Sea data (tide, currents, wind) as an abstract artwork; visitors release a rubber duck and follow its drift.
- Built: accurate North Sea SVG (Natural Earth), a layered animated map (tide, currents, wind isobars, duck trails), pitch visuals in Figma.
- Name from the 1992 Friendly Floatees.

## 5–7 Dec · Rethink: passion first
- Felt like a nice idea, not a passion. My favourite school project was **Wake** (WebGPU ocean planet).
- Options: Wake + physical controls / live data / projection on a sphere / phone multiplayer.
- Question: personal game or public installation? A full game on a sphere plays worse than on a screen → chose a **public installation**.

## 8 Dec · Concept: you are the moon
- Insight: what moves the sea most is the moon. Visitors become moons; the oceans bulge towards them, with a second bulge on the far side (real tidal physics).
- Theme: *the unexpectedly large impact of the moon*. Name stays Drift (the moon drifts away ~3.8 cm/year because of tides).
- Pitch deck, 3D concept model and render of the installation.

## 9 Dec · Pitch
- Feedback: concept is clear; **missing visuals of what's on the sphere**.
- Own self-evaluation: visuals first, material list and planning now, the build (projector, lens, sphere) is the biggest challenge. Wishes: a sphere that physically deforms, sound design.
- Website (home, planning, blog, sources) + Pages CMS.

## 15 Dec · The sphere (120–150 cm)
- Principle: one projector with a 180° fisheye at the bottom covers the whole sphere (seen from a point on a sphere, the sphere fills exactly half the sky).
- Options: inflatable projection sphere (ShowTex, Belgian) · two acrylic hemispheres · PE light ball.
- Lens: Navitar HemiStar (pro, expensive) or Navitar 3.5X fisheye conversion lens (for ordinary projectors).
- Concerns: brightness (est. ≥ 5000 lm for 1.5 m), focus over the varying distance (laser projector helps), resolution.
- Plan: 50 cm test sphere first; ask ShowTex / AV rental / school.
- Sponsoring: realistic in kind (loan, discount), not cash. Candidates: ShowTex, AV rental, VLIZ, MAS / Port of Antwerp-Bruges, school.
- Rejected for now: a fan inside a balloon to bulge towards people (pressure equalises; would need a rotating rod in stretch fabric). Kept as "v2".

## 17 Dec · How does the sphere know where you are?
| Method | Where? | Dark room | Verdict |
|---|---|---|---|
| Wi-Fi RSSI (Mac) | only *that* something moved | yes | no |
| Wi-Fi CSI (6–8 ESP32-S3) | blob, 0.5–1.5 m | yes | too vague, too hard |
| Camera + pose | good | no (needs IR) | maybe |
| ToF ring | direction + distance | yes | ok |
| **LD2450 mmWave radar** | dot per person, 15–50 cm, up to 3 per module | yes, works through plastic | **choice** |
- Plan: 3 radars hidden in the base, one ESP32, positions to the browser. Test with one module first.
- Side note: room 3D scan → LiDAR (iPhone Pro: Scaniverse/Polycam) for a realistic render of the exhibition space.
- My Wi-Fi Ripples experiment (Mac RSSI → visuals over server-sent events) has the same architecture Drift needs: sensor → small server → browser.

## 19 Dec · Visual studies #1
- Three styles on a rotating Earth: **Facets** (Wake low-poly), **Ink** (moving tidal contour rings), **Glow** (bioluminescent plankton).
- Real tidal formula (exaggerated), simulated storms (RNG), pointer = visitor, auto visitors, moon takes over when idle.
- Choice so far: **Glow** shows the interaction best. Feedback: too static when nobody interacts → added drifting plankton (domain warp), rolling swells of light, a livelier moon.
- Prototype: `prototypes/visual-studies/`.

## 19 Dec · Glow v2: making it impressive
- Feedback on Glow v1: good base, but too basic.
- New version: 70,000 particles as glowing streaks that flow with currents (like earth.nullschool, but as light), bloom post-processing, an atmosphere halo, city lights on the night side, storms as spiralling cyclones, wandering visitors shown as small moons.
- Lessons: pulling the water *towards* the visitor piled the particles up into a white blob; letting it *circulate* around the visitor reads better. The visitor's own moon is hidden (you are the moon), the others are visible.
- Prototype: `prototypes/glow/`.

- Verdict (own): **Glow v1 (plankton dots) looks better than v2 (streaks)**. Keep v1 as the visual base; keep the good ideas of v2 (cyclones, bloom, city lights, visible moons) as input.

## 19 Dec · Idea: flexible RGB LED panels instead of projection?
- Seen online: flexible RGB LED matrix panels. Could they replace projector + fisheye?
- Options compared: projection (current plan) · flexible LED panels covering the sphere · a DIY "LED globe" of addressable LED strips along meridians behind a diffuser.
- Note: the dot style of Glow v1 fits LEDs naturally (each LED = a plankton).

- Simulation of an LED-strip globe (`prototypes/led-globe/`): 32×48, 48×64 or 64×96 LEDs on meridians.
- Finding: on a 1.5 m sphere, 48 strips are ~10 cm apart at the equator but LEDs only ~3 cm apart along a strip, so behind a diffuser you see **vertical bars of light**, not dots. Continents are still readable as dark shapes. More strips (or a staggered layout) would be needed for an even "plankton" look.

- Decision: **LED globe rejected** (stripes instead of plankton, loses the recognisable Earth). **Projection stays the plan**, with Glow v1 as the visual base.

## 19 Dec · Inspiration from my bachelor project (agora, ARCHITECT@WORK)
- Repo: github.com/ArnoBoriau/BAP_A-W_Team11. Two players in two halls build one house; hand tracking (MediaPipe, pinch = click), body tracking (ml5 MoveNet), particle screens.
- Useful for Drift: **presence** (someone really standing there vs walking past; the other screen pulses), **body-test** (a wall pushes out where your body is, movement sends ripples), **multiplayer-choices** (a group answers by where they stand, up to 6 people), **dots & lines** (dots connected by lines when close), an **abstract figure** from 17 pose points, and a WebSocket relay between two locations.

## 20 Dec · Hand gestures (from agora)
- The hand as the moon: **open hand** = pull (nearer = stronger), **fast movement** = stir (plankton lights up, like real bioluminescence), **fist then open** = gather, then a wave of light travels round the world.
- Prototype `prototypes/hands/` (Vite + MediaPipe + Glow v1, mouse fallback). Tested with simulated input only.
- Dark room problem: needs an IR camera + IR light or a Leap Motion. Fixed "stations" around the sphere make it clear where to stand.
- Still not fully convinced by the concept → looking for new inspiration (20 interactive installations).
- Note: **Studio DRIFT** (Amsterdam) is a well-known art studio. Name clash to consider.

## 20 Dec · Rethinking the interaction for a smaller prototype
- Reality: the full 1.2–1.5 m version is hard to build; the jury version will be a smaller proof of concept. It must still impress, and "a sensor that measures your body" is not enough: visitors should *experience* something.
- Lessons from the research: the strongest works use one simple physical act with a big effect (push, stand still, hand on a sensor), are multi-sensory, and carry a meaning.
- Proposals: a physical moon on an arm you push around the Earth (orrery), touching the sphere itself (IR camera inside the sphere sees your fingers), heartbeat as tide, sound and a bass shaker so you feel the wave.

- Own feedback: pushing a moon around (orrery) and the spring-tide moment feel **too much like a science exhibit**: rejected. **Touching the ocean**: keep. **Feel and hear it**: yes, with **audification**.
- New direction to explore: *listen to the ocean with your hands*. Where you touch the sphere, you hear and feel the real sea of that place (live wave data played as sound), and the plankton lights up under your fingers.

## 20 Dec · Demo: Touch
- Idea refined: *you feel the climate of a place*. Question: how do we make people feel they are suddenly in a storm?
- Demo `prototypes/touch/`: hold the ocean and you hear the sea of that place (audified swell, surf at the real wave period, wind, rain, thunder). Holding longer = deeper in it: louder, the view leans in and trembles, rain streaks and lightning in storms. Several fingers = several seas.
- Weather is simulated (12 believable regions); live data later.

- Q: is the weather accurate? No: 12 hand-picked, plausible regions (not today's weather). Live version: fetch a global grid from Open-Meteo Marine (waves, period) + forecast API (wind, rain, thunder) every hour.
- Q: several people at once, each their own experience? Sphere separates the views naturally (each person sees their own side). Touch: IR camera inside the sphere sees several hands at once. Sound and feel must be personal per station: a directional speaker per side (or headphones), a floor plate with a tactile transducer per station, local light/wind effects.

- Bug found by testing: the Earth was **upside down** in every shader-based prototype (the land texture was flipped vertically on upload). Fixed everywhere. Touch demo: drag beside the Earth to turn it.

- Own verdict: the Touch demo is already an experience, but needs fine-tuning before the real build. Next: feedback from my coach.

## 20 Dec · Five fresh concepts from zero
- Piste (ski with a balance board on a shared generative mountain), Resonance (music from everyday objects with contact mics), **Creature** (an artificial ecosystem in a terrarium that lives and evolves), Orchestra (an orchestra of visitors' phones), Mirror (a kinetic mirror of servo blocks).
- Own reaction: **Creature is cool.**

## 20 Dec · Reference: God's Eye View (github.com/bilawalsidhu/gods-eye-view)
- Open-source (MIT) live 3D globe (CesiumJS) of public signals: flights, ships, satellites, wind (NOAA GFS / ECMWF), radar, lightning, cyclone advisories (NHC, JTWC), earthquakes (USGS), air quality, public cameras; voice questions; FLIR / night-vision looks.
- Useful: a list of **keyless live sources** for real storms, wind and lightning (could replace the simulated weather in Touch). Contrast: it is deliberately informative ("spy cockpit"), the opposite of what I want.

## 20 Dec · Reference: "Awesome Real-Time Data Visualizations" (Alicia Sykes, via r/visualization)
- Reddit was not reachable; the list itself was partly. Most inspiring entries: **TxStreet** (blockchain transactions as crowds on a street), **GitHub Audio** (live commits as sound and bubbles), **Symphony** (Bitcoin transactions as a 3D space you fly through), **Meteor Showers** (commits as meteors).
- Full list pasted later. Closest to my goal: **Listen to Wikipedia** (Hatnote: every edit is a tone and a bubble, calm and ambient), **BitListen** (Bitcoin transactions as bubbles and tones), **Stuff in Space**, **Globe of Economic Complexity** (each dot = $100M of trade), **Tor Flow**, **Submarine Cable Map**. Most others (flight/ship maps, cyber threat maps) are informative dashboards.
- Lesson: the best ones turn a data stream into a *world with a metaphor* (crowds, meteors, sound), not a chart.
- Idea: **Creature fed by the world**: live global events (lightning, earthquakes, wind, ships) become food, shocks and currents in the ecosystem, so the creatures evolve with the real world.

## 20 Dec · Local lead: Wintercircus Gent
- The "Digital Art Expo" (Wintercircuit, 1-3 May 2026: interactive light installation round a LED wall) is over. Wintercircus itself is a venue for interactive tech art (first show: Bjørn Staal's *Entangled*, 2024).
- People to contact: **Valery Vermeulen** (KASK): *Mikromedas*, music from deep-space data, i.e. audification; **IPEM (UGent)** / XRHill: a lie-down concert built on a data project.
- Possible later: Wintercircus as a place to show Drift.

## 20 Dec · Reference: Utsubo, 38 interactive installation ideas for museums
- Source: utsubo.com/blog/interactive-installation-ideas-museums (a studio promoting its own work).
- Closest to Drift: **Rain Room** (Random International: you stand in rain that does not touch you, weather as a bodily experience), **teamLab Botanical Garden** (reacts to the real weather), **Submergence** (Squidsoup: walk through 8,064 points of light, cf. Glow v1), **Heart Space** (Krista Kim: heartbeat becomes light), **Undercurrents** (Lozano-Hemmer: voices become light, echoes of earlier visitors), **Future World** (teamLab: visitors' drawings swim in a digital aquarium, cf. Creature).
- Useful distinction: *interactive* (senses you and responds) vs *immersive* (surrounds you, the same for everyone). Drift should be both.
- Advice: balance technical innovation with emotional impact; three layers (sensors, real-time software, output); measure success by dwell time.
- Vision draft (20 Dec), three directions: "far away is closer than you think" / "the world is alive, right now" / "small things, big forces".

## 21 Dec · Room simulator: six experiences at 1:1 (prototypes/simulator)
- Asked for: "I really want to experience how this feels": a 3D simulator of the 3 best options so far + the 3 best new ones.
- Built: first-person walk through an 11 × 11 m dark gallery, a 1.3 m sphere on a pedestal (projector hole at the bottom), 3 simulated visitors who walk up and touch it (multi-user), hand silhouettes, HRTF spatial sound, floor shake (stand-in for a transducer), bloom.
- Ours: **Glow** (plankton wakes up near people, ripples from hands), **Touch** (stand in the weather of a place: swell audified, rain + lightning + darkness in the room, stations with directional speakers), **Creature** (glass sphere ecosystem: boids that eat, split, mutate; holding feeds = selects for curiosity, tapping = selects for shyness; food from lightning).
- New: **Drift** (release a light that drifts on a stream-function model of the gyres, with Ekman convergence so lights gather in garbage-patch zones; after Undercurrents), **Submerge** (the sea of the touched place fills the room as ~30,000 hanging LEDs; storms put you under water: blue veil, muffled sound; after Submergence + Rain Room), **Pulse** (simulated live lightning (~34/s, afternoon-weighted hotspots) and earthquakes (plate boundaries, sped up), real day/night, heartbeat rings from hands; after Listen to Wikipedia + Heart Space).
- Multi-user observations from building it: Submerge has one shared room-sea (who decides? last touch wins for now); Touch and Pulse are personal per station; Drift and Creature are shared memories that grow over the exhibition.
- Artifact (private): https://claude.ai/artifact/8txTG9X8jPeGLfLsCzHpe6
- Not yet: real data, real sound check by ear, a real projector test.

## Open questions
- Live data source for global waves/wind (Open-Meteo grid vs. other) and update rate.
- What the Glow style looks like in fisheye on a real sphere (resolution, brightness).
- Budget and material list.
