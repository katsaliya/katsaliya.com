/* ═══════════════════════════════════════════════════════════════════════════
   MINI NAV — the bottom bar on a case study, after xiangyidesign.com: the
   full nav collapses into two small pills, a light / dark toggle and the
   way out (home, LinkedIn, About).
   ═══════════════════════════════════════════════════════════════════════════ */

import { Link } from 'react-router-dom'
import { LINKEDIN } from '../../data/dashboard'

export default function MiniNav({ mode, setMode }) {
  const dark = mode === 'dark'
  return (
    <nav className="mini-nav" aria-label="Main">
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label="Dark mode"
        className={`mini-pill mini-mode ${dark ? 'is-dark' : ''}`}
        onClick={() => setMode(dark ? 'light' : 'dark')}
      >
        <span className="mini-mode-knob">
          {/* cropped as in the Dashboard's ModeSwitch */}
          {dark
            ? <img src="/dashboard/moon.webp" alt="" style={{ width: '125.6%', height: '154.36%', left: '-12.63%', top: '-27.18%' }} />
            : <img src="/dashboard/sun.webp" alt="" style={{ width: '151.9%', height: '202.53%', left: '-24.89%', top: '-35.15%' }} />}
        </span>
      </button>

      <div className="mini-pill mini-links">
        <Link to="/" aria-label="Home" className="mini-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
          </svg>
        </Link>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="mini-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
            <path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2c0-1.4.9-2.3 2.1-2.3s1.9.9 1.9 2.3V16M11.5 10.5V16" />
          </svg>
        </a>
        <Link to="/about" aria-label="About" className="mini-icon mini-person">
          <img src="/dashboard/nav-person.webp" alt="" />
        </Link>
      </div>
    </nav>
  )
}
