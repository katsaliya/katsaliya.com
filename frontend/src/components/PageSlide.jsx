/* ═══════════════════════════════════════════════════════════════════════════
   PAGE SLIDE — how pages change.

   About, Dashboard and Projects sit side by side like iPad home screen
   pages: moving between them, both pages travel together, the old one out
   one side as the new one comes in the other, and they can be swiped
   between (trackpad or finger, usePageSwipe below). Their order is ORDER,
   the nav's order.

   Any other page (a case study) is deeper: it comes in like iOS
   navigation, sliding over the page it came from, which drifts a little
   left and dims; going back, it slides off to the right.

   During the slide both pages are mounted, each in a full-screen layer; the
   one leaving keeps where it was scrolled to. Once the slide ends, the new
   page is back in the normal flow of the document.

   Also here: the shared bottom nav (AppNav), kept outside the sliding
   pages so it stays still and its highlight glides to the new tab.
   ═══════════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import DashboardNav, { CASE_STUDIES } from './dashboard/DashboardNav'
import { useMode } from './dashboard/mode'
import MiniNav from './dashboard/MiniNav'
import '../styles/page-slide.css'

/* Left to right as in the nav: About (the person icon), Dashboard, Projects. */
const ORDER = { '/about': 0, '/': 1, '/work': 2 }
const PAGES = Object.keys(ORDER)
const depth = (path) => ORDER[path] ?? 3
/* Pages that get the mini nav but belong to no tab (unlisted pages). */
const MINI_ONLY = ['/wix']
const DURATION = { push: 520, pop: 520, next: 620, prev: 620 }   // ms; match page-slide.css

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function PageSlide({ render }) {
  const location = useLocation()
  const [layers, setLayers] = useState([{ loc: location, role: 'idle', y: 0 }])
  const [dir, setDir] = useState('push')
  const timer = useRef(null)

  useLayoutEffect(() => {
    const current = layers[layers.length - 1]
    if (current.loc.pathname === location.pathname) {
      if (current.loc !== location) setLayers((ls) => ls.map((l, i) => (i === ls.length - 1 ? { ...l, loc: location } : l)))
      return
    }
    clearTimeout(timer.current)
    if (reducedMotion()) {
      setLayers([{ loc: location, role: 'idle', y: 0 }])
      window.scrollTo(0, 0)
      return
    }
    const from = current.loc.pathname, to = location.pathname
    const forward = depth(to) >= depth(from)
    const d = from in ORDER && to in ORDER ? (forward ? 'next' : 'prev') : (forward ? 'push' : 'pop')
    setDir(d)
    const y = current.role === 'idle' ? window.scrollY : current.y
    setLayers([{ loc: current.loc, role: 'out', y }, { loc: location, role: 'in', y: 0 }])
    window.__lenis?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    timer.current = setTimeout(() => {
      setLayers([{ loc: location, role: 'idle', y: 0 }])
    }, DURATION[d])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  useEffect(() => () => clearTimeout(timer.current), [])

  /* Scroll-driven effects on the new page measured while it sat in its
     layer; measure again now it is in the page. */
  const settled = layers.length === 1
  useEffect(() => { if (settled) ScrollTrigger.refresh() }, [settled])

  usePageSwipe(location.pathname, settled)

  return (
    <div className={`ps ps-${dir}`}>
      {layers.map((l) => (
        <div key={l.loc.pathname} className={`ps-layer ps-${l.role}`}>
          <div className="ps-scroll" style={l.y ? { transform: `translateY(${-l.y}px)` } : undefined}>
            {render(l.loc)}
          </div>
        </div>
      ))}
    </div>
  )
}

/* One bottom nav for every page (case studies too, with Projects lit), the same size and place on
   both: zoomed like the Dashboard's board, or as wide as fits on tall screens. */
export function AppNav() {
  const { pathname } = useLocation()
  const [mode, setMode] = useMode()
  const [size, setSize] = useState(() => [window.innerWidth, window.innerHeight])
  useEffect(() => {
    const on = () => setSize([document.documentElement.clientWidth, window.innerHeight])
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  const mini = CASE_STUDIES.includes(pathname) || MINI_ONLY.includes(pathname)
  if (!(pathname in ORDER) && !mini) return null
  /* On a case study the nav collapses to the mini bar (mode + home,
     LinkedIn, About), as on xiangyidesign.com. */
  if (mini) {
    return (
      <div key="mini" className={`dash dash-${mode} app-nav app-nav--mini`}>
        <MiniNav mode={mode} setMode={setMode} />
      </div>
    )
  }
  const [vw, vh] = size
  const wide = vw > vh
  const nz = wide ? Math.min(vw / 1440, vh / 929) : Math.min(1, (vw - 16) / 589)
  const nb = wide ? 40 * nz : 16
  return (
    <div key="full" className={`dash dash-${mode} app-nav`} style={{ '--nz': nz, '--nb': `${nb}px` }}>
      <DashboardNav />
    </div>
  )
}

/* ── Swiping between the home pages ─────────────────────────────────────────
   A sideways swipe on About, Dashboard or Projects goes to the page beside
   it, as on an iPad home screen: swipe left for the page on the right.
   Trackpads: a two-finger sideways scroll (which would otherwise be the
   browser's Back / Forward). Touch: a quick sideways flick. Ignored on
   anything that has its own sideways drag (the ring in Projects' Wheel
   view, or anything marked data-no-page-swipe), and while a slide is on. */
const WHEEL_DISTANCE = 90    // px of sideways scroll that make a swipe
const FLICK_DISTANCE = 60    // px a finger must travel sideways
const SWIPE_LOCK = 750       // ms before another swipe counts

function usePageSwipe(pathname, settled) {
  const navigate = useNavigate()
  const state = useRef({ x: 0, idle: null, locked: 0, touch: null })

  useEffect(() => {
    if (!(pathname in ORDER)) return
    const st = state.current
    const i = PAGES.indexOf(pathname)
    const go = (step) => {
      const to = PAGES[i + step]
      if (!to || !settled || Date.now() < st.locked) return
      st.locked = Date.now() + SWIPE_LOCK
      navigate(to)
    }
    const excluded = (t) => t instanceof Element && t.closest('.wc-stage, [data-no-page-swipe], input, textarea, select')

    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2 || excluded(e.target)) return
      e.preventDefault()   // keeps the browser's own Back / Forward swipe out of it
      st.x += e.deltaX
      clearTimeout(st.idle)
      st.idle = setTimeout(() => { st.x = 0 }, 180)
      if (Math.abs(st.x) > WHEEL_DISTANCE) {
        go(st.x > 0 ? 1 : -1)
        st.x = 0
      }
    }
    const onTouchStart = (e) => {
      const t = e.touches[0]
      st.touch = e.touches.length === 1 && !excluded(e.target) ? { x: t.clientX, y: t.clientY, at: Date.now() } : null
    }
    const onTouchEnd = (e) => {
      const s0 = st.touch
      st.touch = null
      if (!s0) return
      const t = e.changedTouches[0]
      const dx = t.clientX - s0.x, dy = t.clientY - s0.y
      if (Math.abs(dx) > FLICK_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - s0.at < 700) go(dx < 0 ? 1 : -1)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    document.documentElement.style.overscrollBehaviorX = 'none'
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      clearTimeout(st.idle)
      document.documentElement.style.overscrollBehaviorX = ''
    }
  }, [pathname, settled, navigate])
}
