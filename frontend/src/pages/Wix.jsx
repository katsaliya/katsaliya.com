/* ═══════════════════════════════════════════════════════════════════════════
   WIX — /wix, the "about me" video for the Wix social media manager
   application.

   UNLISTED: nothing on the site links here (not the nav, not Projects, not
   the footer); it is reached only by its link, shared directly or found by
   searching. Keep it that way: don't add it to the nav's ORDER or any list.

   Behind the video, rows of "Hired", "Let's chat", "Call me" and "I'm ready
   for this" in Worldstar drift past forever, every other row the other way,
   on the site's night / light ground.

   A plum loading screen (one pink line, like xiangyidesign.com's) holds the
   page back until the fonts, the phone and the first seconds of the video
   are in, then asks for a tap: that tap is what lets the browser play the
   sparkle sound and the video with sound.

   THE VIDEO: put the file at public/video/wix-about-me.mp4 (and, if you
   like, a still at public/video/wix-about-me-poster.jpg). Until it is
   there, the frame says so.
   ═══════════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from 'react'
import { useMode, useThemedBody } from '../components/dashboard/mode'
import { playSparkle } from '../components/sparkle'
import '../styles/dashboard.css'
import '../styles/wix.css'

const VIDEO = '/video/wix-about-me.mp4'
const POSTER = '/video/wix-about-me-poster.jpg'

/* The lines in the background. Each row cycles through them from a
   different starting point, so no two rows read the same. */
const PHRASES = ['Hired', 'Let\u2019s chat', 'Call me', 'I\u2019m ready for this']
/* The loader holds the page back until these are in, or MAX_WAIT passes. */
const PHONE = '/wix/phone-frame.png'
const VIDEO_AHEAD = 8   // seconds of video buffered before the page shows
const MIN_SHOW = 900    // ms: the line always gets to draw
const MAX_WAIT = 12000  // ms: on a very slow connection, show it anyway

const ROWS = 9          // rows filling the screen
const PER_ROW = 8       // phrases in one run; the run is drawn twice so it loops seamlessly

export default function Wix() {
  const [mode] = useMode()
  useThemedBody(mode)
  const [missing, setMissing] = useState(false)
  const [muted, setMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)   // line full: "Tap to enter" shows
  const [ready, setReady] = useState(false)     // tapped: loader starts fading
  const [gone, setGone] = useState(false)       // loader removed
  const video = useRef(null)

  /* The loader: a dark plum screen with one pink line that fills as the
     fonts, the phone, the poster and the first seconds of video arrive,
     then fades to reveal the page. */
  useEffect(() => {
    let done = { fonts: 0, phone: 0, poster: 0, video: 0 }
    let finished = false
    const start = performance.now()
    const update = () => {
      const p = (done.fonts + done.phone + done.poster + done.video * 3) / 6
      setProgress((prev) => Math.max(prev, p))
      if (p >= 1) finish()
    }
    const finish = () => {
      if (finished) return
      finished = true
      setProgress(1)
      const wait = Math.max(0, MIN_SHOW - (performance.now() - start))
      setTimeout(() => setLoaded(true), wait + 350)   // let the line reach the end
    }
    const load = (src, key) => {
      const img = new Image()
      img.onload = img.onerror = () => { done[key] = 1; update() }
      img.src = src
    }
    document.fonts.ready.then(() => { done.fonts = 1; update() })
    load(PHONE, 'phone')
    load(POSTER, 'poster')

    const v = video.current
    const onProgress = () => {
      if (!v || !v.duration) return
      const ahead = v.buffered.length ? v.buffered.end(0) : 0
      done.video = Math.min(1, ahead / Math.min(VIDEO_AHEAD, v.duration))
      update()
    }
    const onEnough = () => { done.video = 1; update() }
    if (v) {
      v.addEventListener('progress', onProgress)
      v.addEventListener('loadedmetadata', onProgress)
      v.addEventListener('canplaythrough', onEnough)
      v.addEventListener('error', onEnough)
    } else done.video = 1
    const cap = setTimeout(finish, MAX_WAIT)
    return () => {
      clearTimeout(cap)
      if (v) {
        v.removeEventListener('progress', onProgress)
        v.removeEventListener('loadedmetadata', onProgress)
        v.removeEventListener('canplaythrough', onEnough)
        v.removeEventListener('error', onEnough)
      }
    }
  }, [])

  /* The tap that lifts the loader. Browsers only allow sound after the
     visitor taps or clicks, so this tap plays the sparkle and starts the
     video with sound, both right here inside the tap. If the browser still
     refuses sound, it plays muted with a "Tap for sound" button. */
  const enter = () => {
    if (ready) return
    playSparkle()
    setReady(true)
    const v = video.current
    if (!v) return
    v.muted = false
    v.play().catch(() => {
      v.muted = true
      setMuted(true)
      v.play().catch(() => {})
    })
  }
  const unmute = () => {
    const v = video.current
    if (!v) return
    v.muted = false
    setMuted(false)
    v.play().catch(() => {})
  }

  useEffect(() => {
    const previous = document.title
    document.title = 'Kataliya Sungkamee × Wix & Base44'
    return () => { document.title = previous }
  }, [])

  return (
    <>
    {!gone && (
      <div
        className={`wix-loader ${loaded ? 'is-loaded' : ''} ${ready ? 'is-done' : ''}`}
        onClick={loaded ? enter : undefined}
        onTransitionEnd={(e) => { if (ready && e.target === e.currentTarget) setGone(true) }}
      >
        <span
          className="wix-loader-track"
          role="progressbar"
          aria-label="Loading"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <span className="wix-loader-line" style={{ transform: `scaleX(${progress})` }} />
        </span>
        {loaded && (
          <button type="button" className="wix-enter" onClick={(e) => { e.stopPropagation(); enter() }} autoFocus>
            Tap to enter
          </button>
        )}
      </div>
    )}
    <main className={`dash dash-${mode} wix ${ready ? 'is-ready' : ''}`}>
      {/* The background: endless rows of the phrases. Decorative only. */}
      <div className="wix-field" aria-hidden="true">
        {Array.from({ length: ROWS }, (_, r) => (
          <div key={r} className={`wix-row ${r % 2 ? 'is-reverse' : ''}`} style={{ '--r': r }}>
            {[0, 1].map((copy) => (
              <span key={copy} className="wix-run">
                {Array.from({ length: PER_ROW }, (_, i) => (
                  <span key={i} className="wix-word">{PHRASES[(r + i) % PHRASES.length]}</span>
                ))}
              </span>
            ))}
          </div>
        ))}
      </div>

      <section className="wix-stage">
        <header className="wix-head">
          <p className="wix-kicker">For Wix &amp; Base44 · Social Media Manager / Social Video Content Creator</p>
          <h1 className="wix-title">Kataliya Sungkamee</h1>
        </header>

        {/* The phone (public/wix/phone-frame.png), with the video set into
            its screen and the camera island drawn back over the top. */}
        <div className="wix-frame">
          <img className="wix-phone" src={PHONE} alt="" aria-hidden="true" />
          <div className="wix-screen">
          {missing ? (
            <div className="wix-missing">Video coming soon</div>
          ) : (
            <>
              <video
                ref={video}
                className="wix-video"
                src={VIDEO}
                poster={POSTER}
                controls
                playsInline
                preload="auto"
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                onError={() => setMissing(true)}
              />
              {muted && (
                <button type="button" className="wix-unmute" onClick={unmute}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
                    <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
                  </svg>
                  Tap for sound
                </button>
              )}
            </>
          )}
          </div>
          <span className="wix-island" aria-hidden="true" />
        </div>
      </section>
    </main>
    </>
  )
}
