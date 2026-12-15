/* ═══════════════════════════════════════════════════════════════════════════
   ABOUT — /about, the person icon in the nav (Figma: nav-dashboard, Page3)

   Not designed in Figma yet: laid out like the Projects page (same header,
   glass cards, 1440-wide page zoomed to the window). A row of three, the
   polaroid, the story and the skills, then the places worked, newest
   first. Content: data/about.js.
   ═══════════════════════════════════════════════════════════════════════════ */

import { Fragment, useEffect, useState } from 'react'
import { useMode, useThemedBody } from '../components/dashboard/mode'
import { KNOWN_FOR, PHOTO, PLACES, SKILLS, STORY } from '../data/about'
import '../styles/dashboard.css'
import '../styles/projects.css'
import '../styles/about.css'

const PAGE_W = 1440
const NARROW = 900

export default function About() {
  const [mode] = useMode()   /* set from the Dashboard's switch */
  const [vw, setVw] = useState(() => document.documentElement.clientWidth)
  useThemedBody(mode)

  useEffect(() => {
    const onResize = () => setVw(document.documentElement.clientWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  useEffect(() => { document.title = 'About — Kataliya Sungkamee' }, [])

  const z = vw >= NARROW ? vw / PAGE_W : 1

  return (
    <main className={`dash dash-${mode} proj about`} style={{ '--z': z }}>
      <div className="proj-page">
        <header className="proj-head">
          <h1 className="proj-title">About me</h1>
          <div className="proj-bar">
            <ul className="proj-chips about-known" aria-label="Known for">
              {KNOWN_FOR.map((k) => <li key={k} className="proj-chip">{k}</li>)}
            </ul>
          </div>
        </header>

        <div className="proj-grid">
          <div className="proj-row about-row-top" style={{ '--i': 0 }}>
            <figure className="dash-card about-photo">
              <img src={PHOTO.src} alt={PHOTO.alt} />
            </figure>

            <section className="dash-card about-story" aria-labelledby="about-story">
              <h2 id="about-story" className="about-label">How I got here</h2>
              {STORY.map((p, i) => (
                <p key={i}>
                  {p.text}
                  {p.handles?.map((h) => {
                    const handle = typeof h === 'string' ? h : h.handle
                    const url = typeof h === 'string' ? `https://www.instagram.com/${h}` : h.url
                    return <Fragment key={handle}> <a href={url} target="_blank" rel="noreferrer">@{handle}</a></Fragment>
                  })}
                </p>
              ))}
            </section>

            <section className="dash-card about-skills" aria-labelledby="about-skills">
              <h2 id="about-skills" className="about-label">Skills</h2>
              {SKILLS.map((g) => (
                <div key={g.group} className="about-skill-group">
                  <h3>{g.group}</h3>
                  <ul>
                    {g.items.map((k) => <li key={k}>{k}</li>)}
                  </ul>
                </div>
              ))}
            </section>
          </div>

          <h2 className="about-label about-places-label">Where I&rsquo;ve been</h2>
          <ol className="about-timeline" style={{ '--n': PLACES.length }}>
            {PLACES.map((p, i) => (
              <li key={p.org} className={`about-stop ${i === 0 ? 'is-now' : ''}`} style={{ '--i': i }}>
                <span className="about-stop-logo">
                  {p.logo?.src
                    ? <img className={p.logo.mono ? 'is-mono' : ''} src={p.logo.src} alt={p.org} loading="lazy" />
                    : <span className={`about-stop-name${p.logo?.wordmark ? ` is-${p.logo.wordmark}` : ''}`}>{p.logo?.text ?? p.org}</span>}
                </span>
                <span className="about-stop-dot" aria-hidden="true" />
                <span className="about-stop-text">
                  <span className="about-stop-dates">{p.dates}</span>
                  <span className="about-stop-role">{p.role}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </main>
  )
}
