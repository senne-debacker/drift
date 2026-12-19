# Glow v2
70,000 plankton particles drifting on the ocean, drawn as glowing streaks with bloom.

- Currents: zonal bands + five slow gyres (illustrative, not real currents yet).
- Storms: simulated (RNG) cyclones that spiral the plankton; to be replaced by live wind/wave data.
- Tide: real tidal formula (exaggerated); the water lifts and brightens towards whoever pulls, and on the far side.
- Pull: press and hold on the Earth. The water circulates around you instead of piling up.
- Idle: auto visitors (moons) come and go; with nobody there, the moon takes over. City lights on the night side.
- Three.js r128 + UnrealBloomPass (WebGL) for this sketch; CPU particle update (~70k/frame).
