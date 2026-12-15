/* ═══════════════════════════════════════════════════════════════════════════
   PROJECTS — /work (Figma: PROTOTYPE › "Hero (styled)", 82:1018)

   "Selected work (s)": filter chips, then the work as a bento grid: case
   studies in rows of three (Figma's 523 / 334 / 484 widths), featured reels
   in rows of four tall cards. A Grid / Wheel switch swaps the grid for the
   original ring carousel (pages/WorkCarousel.jsx), full screen.

   Like the Dashboard, the page is drawn at Figma px on a 1440-wide page and
   zoomed to the window width; narrow screens restack it (projects.css).
   Content: data/projects.js.
   ═══════════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useMode, useThemedBody } from '../components/dashboard/mode'
import WorkCarousel from './WorkCarousel'
import DeckViewer from '../components/DeckViewer'
import { CASE_STUDIES, FILTERS, VIDEOS } from '../data/projects'
import '../styles/dashboard.css'
import '../styles/projects.css'

const PAGE_W = 1440
const NARROW = 900     // below this the grid restacks instead of zooming

/* Case studies three to a row, reels four to a row, alternating, as in
   Figma (a row of three, then a row of four). Like a feed grid, a card
   past the third starts the next row at its usual size. */
function rows(studies, videos) {
  const chunk = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n))
  const a = chunk(studies, 3)
  const b = chunk(videos, 4)
  const out = []
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) out.push({ kind: 'studies', items: a[i] })
    if (b[i]) out.push({ kind: 'videos', items: b[i] })
  }
  return out
}

function StudyCard({ p }) {
  const body = (
    <>
      <img className="proj-card-img" src={p.image} alt="" fetchpriority="high" decoding="async" />
      <span className="proj-card-meta">
        <span className="proj-card-name">{p.name}</span>
        <span className="proj-card-type">{p.type} · {p.year}</span>
      </span>
      {!p.href && !p.pdf && <span className="proj-card-soon">Coming soon</span>}
    </>
  )
  if (p.slides) return <DeckCard p={p}>{body}</DeckCard>
  return p.href
    ? <Link to={p.href} className="dash-card proj-card" aria-label={`${p.name}, ${p.type}, ${p.year}`}>{body}</Link>
    : <div className="dash-card proj-card is-soon" role="group" aria-label={`${p.name}, coming soon`}>{body}</div>
}

/* A deck: the card pops out into the slides, in place, instead of leaving. */
function DeckCard({ p, children }) {
  const [open, setOpen] = useState(false)
  const card = useRef(null)
  return (
    <>
      <button ref={card} type="button" className="dash-card proj-card" aria-haspopup="dialog" aria-label={`${p.name}, ${p.type}, view the deck`} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && <DeckViewer deck={p} card={card.current} onClose={() => setOpen(false)} />}
    </>
  )
}

/* A reel: the poster until hovered or focused, then it plays (muted). */
function VideoCard({ v }) {
  const video = useRef(null)
  const play = () => video.current?.play().catch(() => {})
  const stop = () => { const el = video.current; if (el) { el.pause(); el.currentTime = 0 } }
  const Tag = v.link ? 'a' : 'div'
  return (
    <Tag
      className="dash-card proj-card proj-video"
      {...(v.link ? { href: v.link, target: '_blank', rel: 'noreferrer', 'aria-label': `Reel on ${v.account}, opens ${/instagram\.com/.test(v.link) ? 'Instagram' : /lnkd\.in|linkedin\.com/.test(v.link) ? 'LinkedIn' : 'TikTok'}` } : { role: 'group', 'aria-label': `Reel on ${v.account}` })}
      tabIndex={v.link ? undefined : 0}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
    >
      <video ref={video} className="proj-card-img" src={v.src} poster={v.poster} muted loop playsInline preload="none" />
      <span className="proj-card-meta">
        <span className="proj-card-name">{v.account}</span>
        {/* The video's own views; failing that, the account's total, labelled so. */}
        {v.views
          ? <span className="proj-card-type">{v.views} views</span>
          : v.impressions && <span className="proj-card-type">{v.impressions} account impressions</span>}
      </span>
    </Tag>
  )
}

function Chip({ on, onClick, children, ...rest }) {
  return (
    <button type="button" className={`proj-chip ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}

/* Bento / Wheel: a segmented switch with its own icons; the look and
   motion are in projects.css. */
const BentoIcon = () => (
  <svg className="icon-bento" viewBox="0 0 20 20" aria-hidden="true">
    <rect x="2" y="2" width="7.5" height="9" rx="2.2" />
    <rect x="11.5" y="2" width="6.5" height="6" rx="2.2" />
    <rect x="2" y="13" width="7.5" height="5" rx="2.2" />
    <rect x="11.5" y="10" width="6.5" height="8" rx="2.2" />
  </svg>
)
const WheelIcon = () => (
  <svg className="icon-wheel" viewBox="0 0 20 20" aria-hidden="true">
    <rect x="4.5" y="2" width="11" height="3" rx="1.5" opacity="0.55" />
    <rect x="3" y="6.5" width="14" height="7" rx="2.4" />
    <rect x="4.5" y="15" width="11" height="3" rx="1.5" opacity="0.55" />
  </svg>
)

function ViewSwitch({ view, setView }) {
  return (
    <div className={`proj-views is-${view}`} role="group" aria-label="View">
      <span className="proj-views-pill" aria-hidden="true" />
      <button type="button" className={`proj-view ${view === 'grid' ? 'is-on' : ''}`} aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
        <BentoIcon /> Bento
      </button>
      <button type="button" className={`proj-view ${view === 'wheel' ? 'is-on' : ''}`} aria-pressed={view === 'wheel'} onClick={() => setView('wheel')}>
        <WheelIcon /> Wheel
      </button>
    </div>
  )
}

export default function Projects() {
  const [mode] = useMode()   /* set from the Dashboard's switch */
  /* Opens on a filter handed over by a link, e.g. /content → Content. */
  const { state } = useLocation()
  const [filter, setFilter] = useState(() => (FILTERS.some((f) => f.id === state?.filter) ? state.filter : 'all'))
  const [view, setView] = useState('grid')
  const [listSlot, setListSlot] = useState(null)   // where the Wheel puts its project list
  const [vw, setVw] = useState(() => document.documentElement.clientWidth)

  useEffect(() => {
    const onResize = () => setVw(document.documentElement.clientWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => { document.title = 'Selected work — Kataliya Sungkamee' }, [])

  /* The page colour belongs to <body>, as on the Dashboard. The Wheel adds
     its own body class too (and takes it away when it goes). */
  useThemedBody(mode)

  /* The Wheel starts where the header ends: its bottom, on screen, goes to
     the ring as --ring-top. */
  const head = useRef(null)
  useLayoutEffect(() => {
    if (view !== 'wheel') return
    const root = document.documentElement.style
    const set = () => root.setProperty('--ring-top', `${head.current.getBoundingClientRect().bottom}px`)
    set()
    const watch = new ResizeObserver(set)
    watch.observe(head.current)
    return () => { watch.disconnect(); root.removeProperty('--ring-top') }
  }, [view])

  /* Back to the top when switching views or filters. */
  useEffect(() => { window.__lenis?.scrollTo(0, { immediate: true }) }, [view])

  const wide = vw >= NARROW
  const z = wide ? vw / PAGE_W : 1

  const show = (item) => filter === 'all' || item.tags.includes(filter)
  const grid = rows(CASE_STUDIES.filter(show), VIDEOS.filter(show))

  const header = (
    <header className="proj-head" ref={head}>
      <h1 className="proj-title">Selected work (s)</h1>
      <div className="proj-bar">
        {view === 'wheel'
          /* The ring puts its list of projects here, in a row (Carousel's listTarget). */
          ? <div className="proj-ring-list" ref={setListSlot} />
          : (
            <div className="proj-chips" role="group" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <Chip key={f.id} on={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</Chip>
              ))}
            </div>
          )}
        <ViewSwitch view={view} setView={setView} />
      </div>
    </header>
  )

  if (view === 'wheel') {
    /* The ring fills the screen below the header, drawn for the current
       mode; a new key rebuilds it when the mode changes (it picks up on the
       same project, without replaying its entry). */
    return (
      <main className={`dash dash-${mode} proj is-wheel`} style={{ '--z': z }}>
        {listSlot && <WorkCarousel key={mode} nav={false} dark={mode === 'dark'} listTarget={listSlot} />}
        <div className="proj-page proj-page-fixed">{header}</div>
      </main>
    )
  }

  return (
    <main className={`dash dash-${mode} proj`} style={{ '--z': z }}>
      <div className="proj-page">
        {header}
        <div className="proj-grid" key={filter}>
          {grid.map((row, i) => (
            <div key={i} className={`proj-row proj-row-${row.kind}`} style={{ '--i': i }}>
              {row.items.map((item, n) => row.kind === 'studies'
                ? <div key={item.name} className={`proj-cell proj-cell-${n}`}><StudyCard p={item} /></div>
                : <div key={item.src} className="proj-cell"><VideoCard v={item} /></div>)}
            </div>
          ))}
          {grid.length === 0 && <p className="proj-empty">Nothing here yet.</p>}
        </div>
      </div>
    </main>
  )
}
