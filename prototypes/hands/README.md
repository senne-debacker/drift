# Drift · hands
Glow (the plankton Earth) played with one hand in the air, using the same tech as our bachelor project (MediaPipe Hand Landmarker).

| Gesture | Mouse | What happens |
|---|---|---|
| Open hand | hold left button | your hand is a moon: the ocean rises towards it (hand nearer to the camera = stronger) |
| Move your hand fast | move fast while holding | you stir the water: the plankton lights up where you pass |
| Fist, then open | hold right button, release | the plankton gathers under your fist; opening sends a wave of light round the world |

## Run
```bash
npm install
npm run dev
```
Click **Start camera** and allow the camera (needs `localhost` or https). The video stays on your computer: it is not shown, saved or uploaded. Without a camera the mouse works.

## Honest notes
- Weather is simulated (RNG); tide uses the real formula, exaggerated.
- Tested here only with simulated hand input (no camera in the test environment). Tune `ACTIVE`, `FIST_ON/OFF` in `src/hands.js` and the strength range in `src/main.js` on the real setup.
- Drift will stand in a dark room: a normal webcam won't see hands there. Next step: test with an IR camera + IR light, or a Leap Motion.
