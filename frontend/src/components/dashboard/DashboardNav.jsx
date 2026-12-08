import { Link, useLocation } from 'react-router-dom'
import { EMAIL, LINKEDIN } from '../../data/dashboard'

/* The nav's three states, from the Figma component (nav-dashboard,
   Page=Dashboard / Projects / Page3): where the grey pill sits for each.
   The pill glides between them (dashboard.css).
   Page3 is the person icon: the About page. */
/* Pages deeper than the three tabs, lit as Projects. */
export const CASE_STUDIES = ['/bluecore', '/known', '/emporium-thai-market']

const PAGES = {
  me:        { to: '/about',    pill: { left: 10, width: 72 } },
  dashboard: { to: '/',     pill: { left: 116, width: 188 } },
  projects:  { to: '/work', pill: { left: 315, width: 129 } },
}

/* The floating bar at the bottom: person icon, Dashboard / Projects, then
   socials. */
export default function DashboardNav() {
  const { pathname } = useLocation()
  /* A case study belongs to Projects. */
  const current = Object.values(PAGES).find((p) => p.to === pathname) ?? (CASE_STUDIES.includes(pathname) ? PAGES.projects : null)
  const tab = (key, label) => {
    const p = PAGES[key]
    const on = p === current
    return (
      <Link to={p.to} className={`dash-nav-tab ${on ? 'is-active' : ''}`} aria-current={on ? 'page' : undefined}>
        {label}
      </Link>
    )
  }
  const person = <img src="/dashboard/nav-person.webp" alt="" />

  return (
    <nav className="dash-nav" aria-label="Main">
      <div className="dash-nav-tabs">
        <span className="dash-nav-pill" style={current ? current.pill : { opacity: 0 }} />
        <div className="dash-nav-row">
          {PAGES.me.to
            ? <Link to={PAGES.me.to} className="dash-nav-person" aria-label="About" aria-current={current === PAGES.me ? 'page' : undefined}>{person}</Link>
            : <span className="dash-nav-person">{person}</span>}
          {tab('dashboard', 'Dashboard')}
          {tab('projects', 'Projects')}
        </div>
      </div>
      <div className="dash-nav-socials">
        <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ left: 7.21, top: 5.21, width: 46, height: 46 }}>
          <img src="/dashboard/linkedin-round.webp" alt="" />
        </a>
        <a href={`mailto:${EMAIL}`} aria-label="Email" style={{ left: 58.21, top: 7.21, width: 42, height: 42 }}>
          <img src="/dashboard/mail-round.webp" alt="" />
        </a>
      </div>
    </nav>
  )
}
