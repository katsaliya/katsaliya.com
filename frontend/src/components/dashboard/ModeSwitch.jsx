import { useRef } from 'react'

/* Vertical light/dark switch: sun at the top for light, moon at the bottom
   for dark. Click, keyboard, or drag the handle along the track. */
export default function ModeSwitch({ mode, onChange }) {
  const drag = useRef(null)
  const isDark = mode === 'dark'

  const onPointerDown = (e) => {
    drag.current = { y: e.clientY, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const dy = e.clientY - drag.current.y
    if (Math.abs(dy) > 12) {
      drag.current.moved = true
      onChange(dy > 0 ? 'dark' : 'light')
    }
  }
  const onPointerUp = () => {
    if (drag.current && !drag.current.moved) onChange(isDark ? 'light' : 'dark')
    drag.current = null
  }

  return (
    <div className="dash-mode">
      <span className="dash-mode-label">Mode</span>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        className={`dash-mode-track ${isDark ? 'is-dark' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(isDark ? 'light' : 'dark') }
          if (e.key === 'ArrowDown') onChange('dark')
          if (e.key === 'ArrowUp') onChange('light')
        }}
      >
        <span className="dash-mode-handle">
          <span className="dash-mode-orb dash-mode-sun">
            <img src="/dashboard/sun.webp" alt="" style={{ width: '151.9%', height: '202.53%', left: '-24.89%', top: '-35.15%' }} />
          </span>
          <span className="dash-mode-orb dash-mode-moon">
            <img src="/dashboard/moon.webp" alt="" style={{ width: '125.6%', height: '154.36%', left: '-12.63%', top: '-27.18%' }} />
          </span>
        </span>
      </button>
    </div>
  )
}
