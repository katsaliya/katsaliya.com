import { useEffect, useState } from 'react'
import { ID_CARD } from '../../data/dashboard'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Types a phrase, holds it, backspaces it, then moves to the next. */
function TypeCycle({ words }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [still] = useState(reducedMotion)

  useEffect(() => {
    if (still) return
    const word = words[i]
    let wait
    if (!deleting && n < word.length) wait = setTimeout(() => setN(n + 1), 85)
    else if (!deleting) wait = setTimeout(() => setDeleting(true), 1800)
    else if (n > 0) wait = setTimeout(() => setN(n - 1), 45)
    else wait = setTimeout(() => { setDeleting(false); setI((i + 1) % words.length) }, 400)
    return () => clearTimeout(wait)
  }, [i, n, deleting, words, still])

  if (still) return <>{words[0]}</>
  return (
    <>
      {words[i].slice(0, n)}
      <span className="dash-id-caret" />
    </>
  )
}

/* A paper ID card. Click it to flip it over: a polaroid is stuck on the back. */
export default function IdCard() {
  const [flipped, setFlipped] = useState(false)
  const v = (role) => `dash-id-v is-${role}`

  return (
    <button
      type="button"
      className={`dash-id ${flipped ? 'is-flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={flipped
        ? `Photo of ${ID_CARD.name}. Flip back to the ID card`
        : `ID card: ${ID_CARD.name}, based in ${ID_CARD.basedIn}, known for ${ID_CARD.knownFor.join(', ')}. Flip to see a photo`}
    >
      <span className="dash-id-flip">
        <span className="dash-id-face dash-id-front">
          <span className="dash-id-box" style={{ top: 38, height: 106 }} />
          <img className="dash-id-rule" src="/dashboard/id-line.svg" alt="" style={{ top: 70 }} />
          <img className="dash-id-rule" src="/dashboard/id-line.svg" alt="" style={{ top: 105 }} />
          <span className="dash-id-title">ID card</span>
          <span className="dash-id-label" style={{ top: 50 }}>NAME:</span>
          <span className="dash-id-label" style={{ top: 84 }}>BASED IN:</span>
          <span className="dash-id-label" style={{ top: 119 }}>KNOWN FOR:</span>
          <span className={v('name')}>{ID_CARD.name}</span>
          <span className={v('based')}>{ID_CARD.basedIn}</span>
          <span className={v('known')}><TypeCycle words={ID_CARD.knownFor} /></span>
          <span className="dash-id-box" style={{ top: 161, height: 'calc(100% - 176px)' }} />
          <span className="dash-id-label" style={{ top: 172 }}>NOTES:</span>
          <span className={v('intro')}>{ID_CARD.intro}</span>
        </span>

        <span className="dash-id-face dash-id-back">
          <img className="dash-id-photo" src={ID_CARD.photo} alt={ID_CARD.photoAlt} loading="lazy" />
          <span className="dash-id-tape" />
        </span>
      </span>
    </button>
  )
}
