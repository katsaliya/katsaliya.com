/* A short sparkle, made in the browser with the Web Audio API, so there's
   no sound file to load: a soft rising shimmer under a quick run of bell-like
   high notes. Call it from a tap or click: browsers only allow sound after one. */
export function playSparkle() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  const ctx = new AC()
  const now = ctx.currentTime + 0.02
  const out = ctx.createGain()
  out.gain.value = 0.22
  out.connect(ctx.destination)

  // A light echo so the notes ring into each other.
  const echo = ctx.createDelay()
  echo.delayTime.value = 0.09
  const feedback = ctx.createGain()
  feedback.gain.value = 0.35
  echo.connect(feedback).connect(echo)
  echo.connect(out)

  // The rising shimmer underneath.
  const sweep = ctx.createOscillator()
  const sweepGain = ctx.createGain()
  sweep.type = 'sine'
  sweep.frequency.setValueAtTime(900, now)
  sweep.frequency.exponentialRampToValueAtTime(3200, now + 0.45)
  sweepGain.gain.setValueAtTime(0, now)
  sweepGain.gain.linearRampToValueAtTime(0.12, now + 0.05)
  sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5)
  sweep.connect(sweepGain).connect(out)
  sweep.start(now)
  sweep.stop(now + 0.55)

  // The run of high notes (an E major pentatonic climb).
  const notes = [1318.5, 1661.2, 1975.5, 2637, 3322.4, 3951.1]
  notes.forEach((f, i) => {
    const t = now + 0.06 + i * 0.055
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'triangle'
    o.frequency.value = f
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.5, t + 0.005)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
    o.connect(g)
    g.connect(out)
    g.connect(echo)
    o.start(t)
    o.stop(t + 0.4)
  })

  setTimeout(() => ctx.close(), 1500)
}
