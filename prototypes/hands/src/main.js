// Drift · hands prototype
// Glow (plankton) Earth, played with one hand in the air (MediaPipe) or the mouse.
//   open hand            your hand is a moon: the ocean rises towards it (nearer = stronger)
//   move your hand fast  you stir the water: the plankton lights up where you pass
//   fist, then open      the plankton gathers under your fist, opening sends a wave of light round the world
import * as THREE from 'three'
import { geoEquirectangular, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import { startHands } from './hands.js'

const canvas = document.getElementById('c')
const statusEl = document.getElementById('status')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
camera.position.set(0, 0.35, 4.6)
camera.lookAt(0, 0, 0)

// ---------- land mask ----------
const W = 2048, H = 1024
const lc = document.createElement('canvas'); lc.width = W; lc.height = H
const g = lc.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, H)
const proj = geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2])
g.beginPath(); geoPath(proj, g)(feature(window.LAND, window.LAND.objects.land)); g.fillStyle = '#fff'; g.fill()
const soft = document.createElement('canvas'); soft.width = W; soft.height = H
const sg = soft.getContext('2d'); sg.filter = 'blur(3px)'; sg.drawImage(lc, 0, 0)
const landTex = new THREE.CanvasTexture(soft)
landTex.flipY = false // canvas row 0 = north

// ---------- uniforms ----------
const MAXP = 6
const pulls = Array.from({ length: MAXP }, () => new THREE.Vector4())
const storms = Array.from({ length: 6 }, () => new THREE.Vector4())
const U = {
  uLand: { value: landTex }, uTime: { value: 0 }, uPulls: { value: pulls }, uStorms: { value: storms },
  uStir: { value: new THREE.Vector4() },   // xyz: where the hand passes, w: how fast
  uGather: { value: new THREE.Vector4() }, // xyz: under the fist, w: how much gathered (0..1)
  uWave: { value: new THREE.Vector4(0, 0, 1, 99) }, // xyz: where it started, w: seconds since release
  uWavePower: { value: 0 },
}

const COMMON = /* glsl */ `
  uniform sampler2D uLand; uniform float uTime;
  uniform vec4 uPulls[${MAXP}]; uniform vec4 uStorms[6];
  uniform vec4 uStir; uniform vec4 uGather; uniform vec4 uWave; uniform float uWavePower;
  const float PI = 3.14159265;
  vec2 llUv(vec3 d){ return vec2(0.5 + atan(-d.z, d.x) / (2.0*PI), 0.5 - asin(clamp(d.y,-1.0,1.0)) / PI); }
  float land(vec3 d){ return texture2D(uLand, llUv(d)).r; }
  float tide(vec3 d){ float h=0.0; for(int i=0;i<${MAXP};i++){ float c=dot(d,uPulls[i].xyz); h+=uPulls[i].w*(1.5*c*c-0.5);} return h; }
  float storm(vec3 d){ float s=0.0; for(int i=0;i<6;i++){ float c=dot(d,uStorms[i].xyz); s+=uStorms[i].w*smoothstep(0.965,1.0,c);} return clamp(s,0.0,1.0); }
  float hash(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fbm(vec3 p){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=0.5;} return s; }
`

const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 48), new THREE.ShaderMaterial({
  uniforms: U,
  vertexShader: COMMON + /* glsl */ `
    varying vec3 vDir; varying vec3 vWorld; varying vec3 vN;
    void main(){
      vec3 d = normalize(position); vDir = d;
      vec3 wd = normalize(mat3(modelMatrix) * d);
      float sea = 1.0 - smoothstep(0.3, 0.6, land(d));
      vec4 wp = modelMatrix * vec4(d * (1.0 + sea * 0.02 * tide(wd)), 1.0);
      vWorld = wp.xyz; vN = wd;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,
  fragmentShader: COMMON + /* glsl */ `
    varying vec3 vDir; varying vec3 vWorld; varying vec3 vN;
    void main(){
      vec3 V = normalize(cameraPosition - vWorld);
      vec3 wN = normalize(vN);
      float rim = pow(1.0 - max(dot(wN, V), 0.0), 3.0);
      vec3 d = vDir; vec3 wd = wN;
      float L = land(d), t = tide(wd), s = storm(d);
      // plankton drifting on slow swirling currents
      vec3 q = d * 2.2;
      vec3 warp = vec3(fbm(q + vec3(0.0, uTime*0.04, 0.0)), fbm(q + vec3(5.2, 1.3, uTime*0.035)), fbm(q + vec3(uTime*0.03, 9.1, 2.7))) - 0.5;
      vec3 p = (d + warp * 0.12) * 95.0 + vec3(uTime*0.6, uTime*0.25, -uTime*0.4);
      vec3 cell = floor(p);
      float r = hash(cell);
      vec3 c = fract(p) - 0.5 - (vec3(hash(cell+1.3), hash(cell+2.7), hash(cell+4.1)) - 0.5) * 0.6;
      float dot1 = smoothstep(0.45, 0.0, length(c));
      float tw = 0.5 + 0.5*sin(uTime*(1.0+3.0*r) + r*40.0);
      float swell = 0.5 + 0.5*sin(dot(d, normalize(vec3(0.6,0.2,0.75))) * 18.0 - uTime*0.9 + fbm(d*3.0)*6.0);
      float swell2 = 0.5 + 0.5*sin(dot(d, normalize(vec3(-0.5,0.4,0.3))) * 11.0 - uTime*0.6);
      float energy = 0.3 + 0.55*swell*swell2 + 2.3*smoothstep(0.0, 1.2, t) + 1.6*s*(0.5+0.5*sin(uTime*3.0 + r*20.0));
      // stirring: plankton lights up where the hand passes (real bioluminescence does this)
      float aStir = acos(clamp(dot(wd, uStir.xyz), -1.0, 1.0));
      energy += uStir.w * 6.0 * exp(-aStir*aStir*30.0) * (0.6 + 0.4*sin(uTime*9.0 + r*30.0));
      // gathering under the fist: brighter and denser
      float aG = acos(clamp(dot(wd, uGather.xyz), -1.0, 1.0));
      float gath = uGather.w * exp(-aG*aG*14.0);
      energy += gath * 2.2;
      // the wave of light after opening the fist, travelling round the world
      float aW = acos(clamp(dot(wd, uWave.xyz), -1.0, 1.0));
      float front = uWave.w * 1.1;
      float wave = exp(-pow((aW - front) * 9.0, 2.0)) * exp(-uWave.w * 0.35) * uWavePower;
      energy += wave * 3.5;
      float sea = 1.0 - smoothstep(0.4, 0.55, L);
      vec3 glow = mix(vec3(0.1,0.55,0.75), vec3(0.55,1.0,0.9), smoothstep(0.4,1.0,t) + wave*0.6);
      vec3 col = vec3(0.004, 0.01, 0.015);
      col += glow * 2.6 * dot1 * step(0.6 - 0.45*clamp(energy,0.0,1.0), r) * (0.35+0.65*tw) * energy * sea;
      col += glow * (0.03 + 0.24 * smoothstep(0.1, 1.2, t) + 0.25*wave + 0.12*gath) * sea;
      float coast = smoothstep(0.3,0.5,L) * (1.0 - smoothstep(0.5,0.7,L));
      col += vec3(0.2,0.5,0.55) * coast * (0.08 + 0.5*smoothstep(0.3,1.2,t) + 0.8*wave);
      col += vec3(0.1,0.35,0.45) * rim * 0.18;
      gl_FragColor = vec4(col, 1.0);
    }`,
}))
globe.rotation.x = 0.35
scene.add(globe)

// a soft ring on the surface where the hand points
const rc = document.createElement('canvas'); rc.width = rc.height = 128
const rg = rc.getContext('2d'); rg.strokeStyle = 'rgba(216,195,154,0.9)'; rg.lineWidth = 3
rg.beginPath(); rg.arc(64, 64, 50, 0, Math.PI * 2); rg.stroke()
const ring = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(rc), transparent: true, depthTest: false, blending: THREE.AdditiveBlending }))
ring.scale.set(0.16, 0.16, 1); scene.add(ring)

// ---------- input: one "hand" state, fed by the camera or the mouse ----------
const hand = { present: false, x: 0.5, y: 0.5, size: 0, fist: false, source: 'none' }
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
const sph = new THREE.Sphere(new THREE.Vector3(), 1), hit = new THREE.Vector3()
const handDir = new THREE.Vector3(0, 0, 1)
function dirFromScreen(x, y, out) {
  ndc.set(x * 2 - 1, -(y * 2 - 1)); ray.setFromCamera(ndc, camera)
  if (ray.ray.intersectSphere(sph, hit)) return out.copy(hit).normalize()
  ray.ray.closestPointToPoint(new THREE.Vector3(), hit); return out.copy(hit).normalize()
}

// mouse fallback
let mouseDown = false, rightDown = false
canvas.addEventListener('contextmenu', e => e.preventDefault())
canvas.addEventListener('pointerdown', e => { if (e.button === 2) rightDown = true; else mouseDown = true; mouseMove(e) })
canvas.addEventListener('pointermove', mouseMove)
addEventListener('pointerup', e => { if (e.button === 2) rightDown = false; else mouseDown = false })
function mouseMove(e) {
  if (hand.source === 'camera') return
  const r = canvas.getBoundingClientRect()
  hand.x = (e.clientX - r.left) / r.width; hand.y = (e.clientY - r.top) / r.height
  hand.source = 'mouse'
}

// camera
const camBtn = document.getElementById('cam')
let stopHands = null
camBtn.onclick = async () => {
  if (stopHands) { stopHands(); stopHands = null; camBtn.classList.remove('on'); camBtn.textContent = 'Start camera'; hand.source = 'none'; hand.present = false; return }
  camBtn.textContent = 'Starting…'
  try {
    stopHands = await startHands(document.getElementById('video'), h => {
      hand.source = 'camera'
      hand.present = !!h
      if (h) { hand.x = h.x; hand.y = h.y; hand.size = h.size; hand.fist = h.fist }
    })
    camBtn.classList.add('on'); camBtn.textContent = 'Camera on'
  } catch (err) {
    console.error(err); camBtn.textContent = 'Camera failed'
    statusEl.textContent = 'No camera (or no permission). The mouse still works.'
  }
}

// ---------- simulated weather + auto visitors ----------
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const stormState = storms.map(() => ({ lat: (rnd() - 0.5) * 1.6, lon: rnd() * 6.28, vlon: (rnd() - 0.3) * 0.05, life: rnd() * 40, max: 25 + rnd() * 40 }))
const wanderers = [0, 1].map(i => ({ az: i * Math.PI + 0.5, v: (i ? -1 : 1) * 0.12, s: 0, ph: rnd() * 10 }))
let crowd = true
const crowdBtn = document.getElementById('crowd')
crowdBtn.onclick = () => { crowd = !crowd; crowdBtn.classList.toggle('on', crowd); crowdBtn.textContent = crowd ? 'Visitors: auto' : 'Visitors: off' }

function resize() {
  renderer.setSize(innerWidth, innerHeight, false)
  camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < 0.8 ? 46 : 30; camera.updateProjectionMatrix()
}
addEventListener('resize', resize); resize()

// ---------- loop ----------
let time = 0, pull = 0, gather = 0, wasFist = false, stir = 0
const lastDir = new THREE.Vector3(0, 0, 1)
const v = new THREE.Vector3()
function frame(dt) {
  time += dt; U.uTime.value = time
  globe.rotation.y += dt * 0.03

  // what the hand is doing
  const active = hand.source === 'camera' ? hand.present : (mouseDown || rightDown)
  const isFist = hand.source === 'camera' ? (hand.present && hand.fist) : rightDown
  if (hand.source !== 'none') dirFromScreen(hand.x, hand.y, handDir)
  // strength: nearer hand (bigger in the image) pulls harder; the mouse pulls at full strength
  const want = active && !isFist ? (hand.source === 'camera' ? THREE.MathUtils.clamp((hand.size - 0.08) / 0.14, 0.15, 1) * 1.3 : 1.2) : 0
  pull += (want - pull) * Math.min(1, dt * (want > pull ? 1.4 : 0.8))
  pulls[0].set(handDir.x, handDir.y, handDir.z, pull)
  // stir: how fast the pointed spot moves over the surface
  const speed = handDir.angleTo(lastDir) / Math.max(dt, 1e-3); lastDir.copy(handDir)
  stir += (THREE.MathUtils.clamp((speed - 0.4) / 3, 0, 1) * (hand.source === 'none' ? 0 : 1) - stir) * Math.min(1, dt * 6)
  U.uStir.value.set(handDir.x, handDir.y, handDir.z, stir)
  // fist: gather; opening it sends the wave
  if (isFist) gather = Math.min(1, gather + dt / 2.2)
  if (wasFist && !isFist && gather > 0.25) { U.uWave.value.set(handDir.x, handDir.y, handDir.z, 0); U.uWavePower.value = 0.4 + gather }
  if (!isFist) gather = Math.max(0, gather - dt * 1.5)
  wasFist = isFist
  U.uGather.value.set(handDir.x, handDir.y, handDir.z, gather)
  U.uWave.value.w += dt

  ring.position.copy(handDir).multiplyScalar(1.03)
  ring.material.opacity = hand.source === 'none' ? 0 : (hand.source === 'camera' && !hand.present ? 0.15 : 0.35 + 0.5 * Math.max(pull, gather))
  const rs = 0.12 + 0.1 * (isFist ? 1 - gather * 0.6 : pull); ring.scale.set(rs, rs, 1)

  // storms
  stormState.forEach((st, i) => {
    st.life += dt; st.lon += st.vlon * dt
    if (st.life > st.max) { st.life = 0; st.lat = (rnd() - 0.5) * 1.6; st.lon = rnd() * 6.28; st.max = 25 + rnd() * 40 }
    storms[i].set(Math.cos(st.lat) * Math.cos(st.lon), Math.sin(st.lat), -Math.cos(st.lat) * Math.sin(st.lon), Math.sin(Math.PI * st.life / st.max))
  })
  // auto visitors (only when nobody is playing)
  const playing = pull > 0.05 || gather > 0.05
  wanderers.forEach((w, i) => {
    w.az += w.v * dt; w.ph += dt * 0.25
    const t = crowd && !playing ? Math.max(0, Math.sin(w.ph)) * 0.9 : 0
    w.s += (t - w.s) * Math.min(1, dt * 0.7)
    v.set(Math.sin(w.az) * 0.95, 0.3, Math.cos(w.az) * 0.95); pulls[1 + i].set(v.x, v.y, v.z, w.s)
  })
  const busy = Math.min(1, pull + wanderers.reduce((a, w) => a + w.s, 0))
  v.set(Math.sin(time * 0.12) * 0.95, 0.3, Math.cos(time * 0.12) * 0.95)
  pulls[MAXP - 1].set(v.x, v.y, v.z, 0.95 * (1 - busy) + 0.15)

  if (hand.source === 'camera') statusEl.textContent = !hand.present ? 'Hold up a hand' : isFist ? `Fist · gathering ${Math.round(gather * 100)}%` : `Open hand · pull ${Math.round(pull / 1.3 * 100)}%`
  renderer.render(scene, camera)
}
let last = performance.now()
window.__drift = { frame, hand, U }
if (!/still/.test(location.search)) renderer.setAnimationLoop(now => { const dt = Math.min((now - last) / 1000, 0.1); last = now; frame(dt) })
