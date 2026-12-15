import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { REEL } from '../../data/dashboard'
import { fromEnd } from './fit'

const VIDEOS = REEL.videos
const SWIPE = 40          // px dragged (on screen) before a swipe counts
const WHEEL_GAP = 650     // ms between wheel steps, so one flick = one video

/* A filled circle with the glyph cut out of it, so the card shows through. */
function CutoutIcon({ className, viewBox, shape, children }) {
  const id = useId()
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true">
      <mask id={id}>
        <rect width="100%" height="100%" fill="#fff" />
        <g fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {children}
        </g>
      </mask>
      {shape(`url(#${id})`)}
    </svg>
  )
}

function VolumeIcon({ muted }) {
  return (
    <CutoutIcon className="dash-reel-icon" viewBox="0 0 36 36" shape={(m) => <circle cx="18" cy="18" r="18" fill="currentColor" mask={m} />}>
      <path d="M9.5 15.2h3.6l5.4-4.6v14.8l-5.4-4.6H9.5z" fill="#000" />
      {muted ? (
        <path d="M22.6 15l5.6 6M28.2 15l-5.6 6" />
      ) : (
        <>
          <path d="M22.2 14.6a4.8 4.8 0 0 1 0 6.8" />
          <path d="M25.2 11.6a9 9 0 0 1 0 12.8" />
        </>
      )}
    </CutoutIcon>
  )
}

/* Just the chain, drawn in the text colour. */
function LinkIcon() {
  return (
    <svg className="dash-reel-icon" viewBox="0 0 40 22" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 4.5h-5.5a6.5 6.5 0 0 0 0 13H17" />
      <path d="M23 4.5h5.5a6.5 6.5 0 0 1 0 13H23" />
      <path d="M14 11h12" />
    </svg>
  )
}

/* A phone playing featured reels. Swipe (or scroll, or arrow keys) on the
   screen to move between them; each one moves on to the next when it ends.
   Tap the screen to pause. Muted until the speaker button is pressed, since
   browsers only autoplay muted video. */
export default function ReelCard() {
  const [index, setIndex] = useState(0)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)
  const [drag, setDrag] = useState(null)        // px the finger has moved, while dragging
  const videos = useRef([])
  const screen = useRef(null)
  const pointer = useRef(null)
  const lastWheel = useRef(0)
  const video = VIDEOS[index]

  const go = useCallback((step) => {
    setPaused(false)
    setIndex((i) => (i + step + VIDEOS.length) % VIDEOS.length)
  }, [])

  /* Only the video on screen plays; the rest rewind and wait. */
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return
      v.muted = muted
      if (i === index && !paused) v.play().catch(() => {})
      else v.pause()
      if (i !== index && v.currentTime) v.currentTime = 0
    })
  }, [index, muted, paused])

  /* The wheel listener has to be non-passive to stop the page scrolling. */
  useEffect(() => {
    const el = screen.current
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) < 8) return
      e.preventDefault()
      const now = Date.now()
      if (now - lastWheel.current < WHEEL_GAP) return
      lastWheel.current = now
      go(e.deltaY > 0 ? 1 : -1)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [go])

  /* The board is zoomed, so finger movement is divided by the screen's
     rendered scale to get px inside the phone. */
  const scale = () => screen.current.getBoundingClientRect().height / screen.current.offsetHeight || 1

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    pointer.current = { y: e.clientY, s: scale(), id: e.pointerId }
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag(0)
  }
  const onPointerMove = (e) => {
    if (!pointer.current) return
    setDrag((e.clientY - pointer.current.y) / pointer.current.s)
  }
  const onPointerUp = (e) => {
    if (!pointer.current) return
    const moved = (e.clientY - pointer.current.y) / pointer.current.s
    pointer.current = null
    setDrag(null)
    if (moved < -SWIPE) go(1)
    else if (moved > SWIPE) go(-1)
    else if (Math.abs(moved) < 4) setPaused((p) => !p)   // a tap
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setPaused((p) => !p) }
  }

  return (
    <div className="dash-card dash-reel">
      <span className="dash-label" style={{ left: 8.51, top: 10.51 }}>Content Reel</span>

      <button
        type="button"
        className="dash-reel-volume"
        onClick={() => setMuted((m) => !m)}
        aria-pressed={!muted}
        aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      >
        <VolumeIcon muted={muted} />
      </button>

      <div className="dash-reel-phone">
        <div
          ref={screen}
          className={`dash-reel-screen ${drag !== null ? 'is-dragging' : ''}`}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={`Reel ${index + 1} of ${VIDEOS.length}, posted on ${video.account}. Swipe or use the arrow keys for the next one; press Enter to ${paused ? 'play' : 'pause'}.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        >
          <div
            className="dash-reel-track"
            style={{ transform: `translateY(calc(${-index * 100}% + ${drag ?? 0}px))` }}
          >
            {VIDEOS.map((v, i) => (
              <div key={v.src} className="dash-reel-slide">
                <video
                  ref={(el) => { videos.current[i] = el }}
                  className="dash-reel-video"
                  src={v.src}
                  poster={v.poster}
                  muted
                  playsInline
                  preload={Math.abs(i - index) <= 1 ? 'auto' : 'none'}
                  onEnded={i === index ? () => go(1) : undefined}
                />
              </div>
            ))}
          </div>
          {paused && <span className="dash-reel-paused" aria-hidden="true" />}
          <span className="dash-reel-dots" aria-hidden="true">
            {VIDEOS.map((v, i) => <i key={v.src} className={i === index ? 'is-on' : ''} />)}
          </span>
        </div>
        <span className="dash-reel-island" />
      </div>

      <span className="dash-reel-rule" aria-hidden="true" style={{ top: fromEnd(445.51, 549) }} />
      <span className="dash-reel-key" style={{ top: fromEnd(454.51, 549), left: 26.51 }}>account:</span>
      <span key={`a${index}`} className="dash-reel-value" style={{ top: fromEnd(454.51, 549) }}>{video.account}</span>
      <span className="dash-reel-rule" aria-hidden="true" style={{ top: fromEnd(494.51, 549) }} />
      {/* The video's own views where known; otherwise the account's total,
          labelled as such so it doesn't read as this video's reach. */}
      <span className="dash-reel-key" style={{ top: fromEnd(500.51, 549), left: 25.51 }}>{video.views ? 'views:' : 'account impressions:'}</span>
      <span key={`i${index}`} className="dash-reel-value" style={{ top: fromEnd(500.51, 549) }}>{video.views ?? video.impressions ?? '—'}</span>

      {video.link && (
        <a className="dash-reel-link" href={video.link} target="_blank" rel="noreferrer" aria-label={`Watch on ${video.account}`}>
          <LinkIcon />
        </a>
      )}
    </div>
  )
}
