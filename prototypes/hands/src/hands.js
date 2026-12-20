// Camera → one hand → { x, y, size, fist } in screen space (0..1), or null when no hand.
// Same approach as our bachelor project (agora): MediaPipe Hand Landmarker, mirrored,
// an "active area" of the camera image mapped to the screen, and a curl ratio for the fist.
// The video is processed on this computer only; nothing is shown, saved or uploaded.
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'

const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm'
const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'

const ACTIVE = { left: 0.2, right: 0.8, top: 0.15, bottom: 0.75 }
const FIST_ON = 1.25, FIST_OFF = 1.45
const SMOOTH = 0.35 // 0..1, higher = follows faster

const WRIST = 0
const FINGERS = [[8, 5], [12, 9], [16, 13], [20, 17]] // [tip, knuckle]

export async function startHands(video, onHand) {
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false })
  video.srcObject = stream
  await video.play()
  const fileset = await FilesetResolver.forVisionTasks(WASM_URL)
  const landmarker = await HandLandmarker.createFromOptions(fileset, {
    baseOptions: { modelAssetPath: MODEL_URL, delegate: 'GPU' },
    runningMode: 'VIDEO',
    numHands: 1,
  })

  let running = true, fist = false, sx = 0.5, sy = 0.5, ss = 0, lastTime = -1
  const aspect = () => (video.videoWidth || 640) / (video.videoHeight || 480)
  function loop() {
    if (!running) return
    if (video.readyState >= 2 && video.currentTime !== lastTime) {
      lastTime = video.currentTime
      const res = landmarker.detectForVideo(video, performance.now())
      const h = res.landmarks && res.landmarks[0]
      if (!h) onHand(null)
      else {
        const a = aspect()
        const d = (p, q) => Math.hypot((p.x - q.x) * a, p.y - q.y)
        // palm centre: wrist, index knuckle, pinky knuckle; mirrored like a mirror
        const px = 1 - (h[0].x + h[5].x + h[17].x) / 3, py = (h[0].y + h[5].y + h[17].y) / 3
        const nx = clamp01((px - ACTIVE.left) / (ACTIVE.right - ACTIVE.left))
        const ny = clamp01((py - ACTIVE.top) / (ACTIVE.bottom - ACTIVE.top))
        const size = d(h[WRIST], h[9]) // wrist to middle knuckle, as a share of the image height
        const curl = FINGERS.map(([t, m]) => d(h[t], h[WRIST]) / Math.max(d(h[m], h[WRIST]), 1e-6)).reduce((s, r) => s + r, 0) / 4
        fist = fist ? curl < FIST_OFF : curl < FIST_ON
        sx += (nx - sx) * SMOOTH; sy += (ny - sy) * SMOOTH; ss += (size - ss) * SMOOTH
        onHand({ x: sx, y: sy, size: ss, fist })
      }
    }
    requestAnimationFrame(loop)
  }
  loop()
  return () => { running = false; stream.getTracks().forEach(t => t.stop()); landmarker.close() }
}

const clamp01 = v => Math.max(0, Math.min(1, v))
