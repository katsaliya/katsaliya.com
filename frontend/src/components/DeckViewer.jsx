/* A deck, opened in place: the card grows into a panel over the page with
   the slides one under another, and shrinks back into the card on close.
   Used by the Projects page for work shown as its file (the Nara launch
   plan). Rendered into <body>, outside the zoomed page, so the slides are
   sized to the real window.

   Closes on the ×, Escape, or a click on the dimmed page around it. While
   open the page behind can't scroll (Lenis, the site's smooth scroll, is
   paused, and the slides are marked data-lenis-prevent so it leaves their
   wheel alone), and focus returns to the card after. */

import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)'
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* The transform that puts the panel over the card, so it can grow from it. */
function fromCard(card, panel) {
  const c = card.getBoundingClientRect()
  const p = panel.getBoundingClientRect()
  const dx = c.left + c.width / 2 - (p.left + p.width / 2)
  const dy = c.top + c.height / 2 - (p.top + p.height / 2)
  return `translate(${dx}px, ${dy}px) scale(${c.width / p.width}, ${c.height / p.height})`
}

export default function DeckViewer({ deck, card, onClose }) {
  const panel = useRef(null)
  const shade = useRef(null)
  const closeBtn = useRef(null)
  const closing = useRef(false)

  /* Grow out of the card. */
  useLayoutEffect(() => {
    closeBtn.current?.focus({ preventScroll: true })
    if (still() || !card) return
    panel.current.animate(
      [{ transform: fromCard(card, panel.current), borderRadius: '15px', opacity: 0.4 }, { transform: 'none', opacity: 1 }],
      { duration: 420, easing: EASE },
    )
    shade.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' })
  }, [card])

  /* Shrink back into the card, then go. */
  const close = () => {
    if (closing.current) return
    closing.current = true
    const done = () => { onClose(); card?.focus({ preventScroll: true }) }
    if (still() || !card) return done()
    shade.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-in', fill: 'forwards' })
    panel.current.animate(
      [{ transform: 'none', opacity: 1 }, { transform: fromCard(card, panel.current), borderRadius: '15px', opacity: 0 }],
      { duration: 320, easing: EASE, fill: 'forwards' },
    ).finished.then(done, done)
  }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()   // the site's smooth scroll would otherwise take the wheel
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      window.__lenis?.start()
    }
  }, [])

  return createPortal(
    <div className="deck" role="dialog" aria-modal="true" aria-label={`${deck.name}: ${deck.type}`}>
      <div ref={shade} className="deck-shade" onClick={close} />
      <div ref={panel} className="deck-panel">
        <header className="deck-head">
          <span className="deck-title">{deck.name}<span className="deck-type">{deck.type}</span></span>
          <a className="deck-pdf" href={deck.pdf} target="_blank" rel="noreferrer">Open PDF</a>
          <button ref={closeBtn} type="button" className="deck-close" onClick={close} aria-label="Close">×</button>
        </header>
        <div className="deck-slides" data-lenis-prevent>
          {deck.slides.map((src, i) => (
            <img key={src} src={src} alt={`Slide ${i + 1} of ${deck.slides.length}`} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
