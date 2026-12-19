---
layout: post
date: 2026-12-17
title: "How does the sphere know where you are?"
---
I made a small experiment that turns my Mac's live Wi-Fi signal into visuals. Fun, but the Mac only gives one number (signal strength): it can tell *that* something moved, not *where*.

I compared the options for Drift:
- **Wi-Fi CSI** with 6–8 ESP32s: a vague blob, 0.5–1.5 m, very hard to build.
- **A camera**: good, but Drift stands in a dark room.
- **A ring of ToF sensors**: fine, but people can hide each other.
- **LD2450 mmWave radar**: a dot per person (x, y), 15–50 cm, up to 3 people per module, works in the dark and even through plastic.

**Choice: three radars hidden in the base**, read by one ESP32. Nice bonus: my Wi-Fi experiment already has the architecture I need (sensor → small server → browser).
