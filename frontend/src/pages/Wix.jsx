/* ═══════════════════════════════════════════════════════════════════════════
   WIX — /wix, the "about me" video for the Wix social media manager
   application.

   UNLISTED: nothing on the site links here (not the nav, not Projects, not
   the footer); it is reached only by its link, shared directly or found by
   searching. Keep it that way: don't add it to the nav's ORDER or any list.

   Behind the video, rows of "Hired", "Let's chat", "Call me" and "I'm ready
   for this" in Worldstar drift past forever, every other row the other way,
   on the site's night / light ground.

   THE VIDEO: put the file at public/video/wix-about-me.mp4 (and, if you
   like, a still at public/video/wix-about-me-poster.jpg). Until it is
   there, the frame says so.
   ═══════════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from 'react'
import { useMode, useThemedBody } from '../components/dashboard/mode'
import '../styles/dashboard.css'
import '../styles/wix.css'

const VIDEO = '/video/wix-about-me.mp4'
const POSTER = '/video/wix-about-me-poster.jpg'

/* The lines in the background. Each row cycles through them from a
   different starting point, so no two rows read the same. */
const PHRASES = ['Hired', 'Let\u2019s chat', 'Call me', 'I\u2019m ready for this']
const ROWS = 9          // rows filling the screen
const PER_ROW = 8       // phrases in one run; the run is drawn twice so it loops seamlessly

export default function Wix() {
  const [mode] = useMode()
  useThemedBody(mode)
  const [missing, setMissing] = useState(false)
  const [muted, setMuted] = useState(false)
  const video = useRef(null)

  /* Plays as soon as the page opens. Browsers only allow that with the
     sound on if the visitor has already interacted with the site, so it
     tries with sound first, and if that is refused, plays muted and shows
     a "Tap for sound" button. */
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = false
    v.play().catch(() => {
      v.muted = true
      setMuted(true)
      v.play().catch(() => {})
    })
  }, [missing])
  const unmute = () => {
    const v = video.current
    if (!v) return
    v.muted = false
    setMuted(false)
    v.play().catch(() => {})
  }

  useEffect(() => {
    const previous = document.title
    document.title = 'Kataliya Sungkamee × Wix'
    return () => { document.title = previous }
  }, [])

  return (
    <main className={`dash dash-${mode} wix`}>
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
          <p className="wix-kicker">For Wix · Social Media Manager</p>
          <h1 className="wix-title">Kataliya Sungkamee</h1>
        </header>

        {/* The phone (public/wix/phone-frame.png), with the video set into
            its screen and the camera island drawn back over the top. */}
        <div className="wix-frame">
          <img className="wix-phone" src="/wix/phone-frame.png" alt="" aria-hidden="true" />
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
                autoPlay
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
  )
}
