import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CLIENTS, CURRENTLY, DISCOVERING, MOOD } from '../../data/dashboard'

/* ── Currently At ──────────────────────────────────────────────────────── */
/* Each place's logo, drawn at the card's Figma coordinates. */
const CURRENTLY_LOGOS = {
  etm: (
    <>
      <img src="/dashboard/etm-word-1.webp" alt="" style={{ left: 56.26, top: 42.51, width: 136.12, height: 24.41 }} />
      <img src="/dashboard/etm-word-2.webp" alt="" style={{ left: 86.89, top: 61.76, width: 75.49, height: 24.42 }} />
      <img src="/dashboard/etm-animated.webp" alt="" style={{ left: 40.51, top: 68.65, width: 167.13, height: 85.86 }} />
    </>
  ),
  /* Two files: on the dark card "THERAPY GROUP" is lightened, since the
     brand's dark teal disappears there. */
  rtg: (
    <>
      <img className="is-light-only" src="/dashboard/rtg-logo.webp" alt="" style={{ left: 43.5, top: 72, width: 200, height: 34.91 }} />
      <img className="is-dark-only" src="/dashboard/rtg-logo-dark.webp" alt="" style={{ left: 43.5, top: 72, width: 200, height: 34.91 }} />
    </>
  ),
}

/* Switches between the places in CURRENTLY every 12 seconds, crossfading
   the logo and the role under it. */
export function CurrentlyCard() {
  const { places, every } = CURRENTLY
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % places.length), every)
    return () => clearInterval(t)
  }, [places.length, every])
  const place = places[i]

  /* One element throughout, so the crossfade isn't cut by a remount; the
     click target is a link laid over the card, only for a place with a page. */
  const label = `Currently at ${place.name}, ${place.role}`
  return (
    <div className="dash-card dash-currently" role="group" aria-label={label} aria-live="polite">
      <span className="dash-label" style={{ left: 15.51, top: 13.51 }}>Currently At</span>
      <span className="dash-currently-stage" style={{ '--sw': '287px', '--sh': '177px' }}>
        {places.map((p, n) => (
          <span key={p.id} className={`dash-currently-slide ${n === i ? 'is-on' : ''}`} aria-hidden="true">
            {CURRENTLY_LOGOS[p.id]}
            <span className="dash-currently-role">{p.role}</span>
          </span>
        ))}
      </span>
      {place.link && <Link to={place.link} className="dash-currently-hit" aria-label={label} />}
    </div>
  )
}

/* ── Clients: a folder with client logos sliding through it ────────────── */
function Logo({ c }) {
  return (
    <span className="dash-client" style={{ width: c.w, height: c.h }}>
      <img
        src={c.src}
        alt={c.name}
        style={c.img
          ? { width: `${c.img.w}%`, height: `${c.img.h}%`, left: `${c.img.l}%`, top: `${c.img.t}%` }
          : { width: '100%', height: '100%', left: 0, top: 0, objectFit: 'cover' }}
      />
    </span>
  )
}

export function ClientsCard() {
  /* Two copies back to back so the loop has no seam. */
  return (
    <div className="dash-card dash-clients">
      <span className="dash-folder-back" />
      <img className="dash-folder-tab" src="/dashboard/folder-tab.svg" alt="" />
      <div className="dash-folder-window">
        <div className="dash-client-reel">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <Logo key={i} c={i < CLIENTS.length ? c : { ...c, name: '' }} />
          ))}
        </div>
      </div>
      <span className="dash-clients-title">Clients</span>
    </div>
  )
}

/* ── Mood board: one tile at a time, each at its own place in the row ── */
export function MoodBoard() {
  const { tiles, hold } = MOOD
  const [on, setOn] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setOn((i) => (i + 1) % tiles.length), hold)
    return () => clearInterval(id)
  }, [tiles.length, hold])
  return (
    <div className="dash-card dash-mood">
      <span className="dash-label" style={{ left: 8.51, top: 10.51 }}>Mood Board:</span>
      <div className="dash-mood-row">
        {tiles.map((t, i) => (
          <img
            key={t.src}
            className={`dash-mood-tile${i === on ? ' is-on' : ''}`}
            src={t.src}
            alt={i === on ? t.name : ''}
            aria-hidden={i === on ? undefined : true}
            decoding="async"
          />
        ))}
      </div>
    </div>
  )
}

/* ── Currently discovering: apps as app icons, ideas as thought clouds ── */
function App({ app }) {
  const Tag = app.link ? 'a' : 'span'
  return (
    <Tag className="dash-app" {...(app.link ? { href: app.link, target: '_blank', rel: 'noreferrer' } : {})}>
      <span className={`dash-app-icon ${app.fill ? 'is-fill' : ''}`}><img src={app.icon} alt="" /></span>
      <span className="dash-app-name">{app.name}</span>
    </Tag>
  )
}

/* An idea: a thought cloud, and if it leads somewhere, lines branching
   down from it to where (e.g. Dropshipping → Shopify, Amazon FBA). */
function Idea({ idea, i }) {
  const to = idea.to || []
  const xs = to.map((_, n) => ((n + 0.5) / to.length) * 100)   // each branch's x, in % of the width
  return (
    <li className="dash-idea-map" style={{ '--i': i }} aria-label={to.length ? `${idea.name}, leading to ${to.join(' and ')}` : idea.name}>
      <span className="dash-idea">{idea.name}</span>
      {to.length > 0 && (
        <>
          <svg className="dash-idea-lines" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            {xs.map((x) => (
              <path key={x} d={`M50 0 C50 22 ${x} 18 ${x} 40`} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <span className="dash-idea-ends" aria-hidden="true">
            {to.map((t) => <span key={t} className="dash-idea-end"><span>{t}</span></span>)}
          </span>
        </>
      )}
    </li>
  )
}

export function DiscoveringCard() {
  return (
    <div className="dash-discovering">
      <span className="dash-discovering-label">Currently Discovering</span>
      <div className="dash-card dash-discovering-card">
        <div className="dash-discover-apps">
          {DISCOVERING.apps.map((app) => <App key={app.name} app={app} />)}
        </div>
        {DISCOVERING.ideas.length > 0 && (
          <ul className="dash-discover-ideas" aria-label="Ideas">
            {DISCOVERING.ideas.map((idea, i) => <Idea key={idea.name} idea={idea} i={i} />)}
          </ul>
        )}
        {DISCOVERING.photos.map((p) => (
          <figure key={p.src} className="dash-discover-photo">
            <img src={p.src} alt={p.alt} loading="lazy" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
