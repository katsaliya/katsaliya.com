import { CONTACT, EMAIL, LINKEDIN } from '../../data/dashboard'
import { centred, fromEnd } from './fit'

const H = 408   // the card's Figma height: rows below the middle keep their distance from the bottom

/* One labelled row: grey label on the left, white action on the right. */
function Row({ top, bottom, label, children }) {
  const y = (v) => (bottom ? fromEnd(v, H) : v)
  return (
    <>
      <img className="dash-contact-rule" src="/dashboard/divider-contact.svg" alt="" style={{ top: y(top - 6) }} />
      <span className="dash-contact-label" style={{ top: y(top) }}>{label}</span>
      <span className="dash-contact-action" style={{ top: y(top + 1) }}>{children}</span>
    </>
  )
}

export default function ContactCard() {
  return (
    <div className="dash-card dash-contact">
      <span className="dash-label" style={{ left: 8.74, top: 10.78 }}>Contact</span>
      <a className="dash-contact-arrow" href={`mailto:${EMAIL}`} aria-label="Email Kataliya">
        <img src="/dashboard/arrow.svg" alt="" />
      </a>

      <Row top={91.57} label="E-mail:">
        <a href={`mailto:${EMAIL}`}>Email Me</a>
      </Row>
      <Row top={309.89} bottom label="other:">
        {CONTACT.resume
          ? <a href={CONTACT.resume} target="_blank" rel="noreferrer">My Resume</a>
          : <span>My Resume</span>}
      </Row>

      <a
        className="dash-contact-social"
        style={{ left: centred(102.51, 271), top: fromEnd(367.51, H) }}
        href={CONTACT.tiktok || undefined}
        target="_blank"
        rel="noreferrer"
        aria-label="TikTok"
      >
        <img src="/dashboard/tiktok.webp" alt="" />
      </a>
      <a
        className="dash-contact-social"
        style={{ left: centred(137.51, 271), top: fromEnd(367.51, H), borderRadius: 8 }}
        href={LINKEDIN}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <img src="/dashboard/linkedin.webp" alt="" />
      </a>
    </div>
  )
}
