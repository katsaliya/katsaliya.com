/* ═══════════════════════════════════════════════════════════════════════════
   DASHBOARD — the home page (Figma: PROTOTYPE › "Hero (stlyed)", 118:1524)

   Wide screens: the cards sit on a 1440 × 929 board at the Figma positions,
   zoomed as large as fits the window, so nothing scrolls. Whatever space
   the window has beyond the board's shape goes into the cards, which grow
   to fill it; margins and gaps keep their Figma sizes (see layout()).
   Each card keeps its contents in place as it grows. Screens taller
   than they are wide (phones, tablets upright): the board's two halves stack,
   each zoomed to the screen width, and the nav floats at the bottom.
   Every card lives in components/dashboard/, its content in data/dashboard.js.
   ═══════════════════════════════════════════════════════════════════════════ */

import { useEffect, useState } from 'react'
import IdCard from '../components/dashboard/IdCard'
import ContactCard from '../components/dashboard/ContactCard'
import ReelCard from '../components/dashboard/ReelCard'
import Clock from '../components/dashboard/Clock'
import ModeSwitch from '../components/dashboard/ModeSwitch'
import { CurrentlyCard, DiscoveringCard, MoodBoard } from '../components/dashboard/SmallCards'
import WorldView from '../components/dashboard/WorldView'
import DashFooter from '../components/dashboard/DashFooter'
import { useMode, useThemedBody } from '../components/dashboard/mode'
import '../styles/dashboard.css'

/* The board is two halves, as in Figma: columns 1–2 (ID, Contact, Mood
   Board) and columns 3–4 (Reel, World View, clock, Currently, Discovering).
   Side by side on wide screens; stacked on tall ones, each zoomed to the
   screen width, so the cards in a half keep their Figma arrangement. */

/* Each card's place inside its half: [left, top, width, height], as in
   Figma. `k` is how much Figma scaled the card up from its component: the
   card is drawn at component size and zoomed by k, so its insides keep the
   component's coordinates. `col` is the column it sits in (for stretching). */
const SLOTS = {
  id:          { half: 'a', col: 0, box: [0, 0, 337.658, 437.348],          k: 1.07193 },
  contact:     { half: 'a', col: 1, box: [357.66, 1.093, 288.811, 434.814], k: 1.06572 },
  mood:        { half: 'a', col: 0, box: [0, 457.35, 647.275, 340.307],     k: 1.04071 },
  reel:        { half: 'b', col: 2, box: [0, 0, 417.611, 556.477],          k: 1.01362 },
  world:       { half: 'b', col: 2, box: [0, 575.977, 416, 221],            k: 1.01362 },
  currently:   { half: 'b', col: 3, box: [437.34, 144.675, 306, 188.718],   k: 1.0662 },
  /* Fills the space the Clients card had (ClientsCard is still in
     SmallCards.jsx, unused, if it comes back). */
  discovering: { half: 'b', col: 3, box: [437.34, 353.393, 309, 442.754],   k: 1 },
}
const HALF_BOX = { a: [13, 24, 647.275, 797.3], b: [679.66, 24, 742.26, 797] }
const BOARD_W = 1440
const BOARD_H = 929
const CORNER_LEFT = 478.72   // clock + mode switch, against the right edge of half b
/* Board px taken from the cards' height and given to the footer strip
   under them, so @katsaliya there can be bigger than Figma's 108px strip
   allows. Keep in step with .dash-foot's height in dashboard.css. */
const FOOT_EXTRA = 40

/* ── Filling the window ─────────────────────────────────────────────────────
   On wide screens the board is zoomed as large as fits, then made exactly
   the window's shape by growing the CARDS, never the gaps: the extra width
   is shared by the four columns in proportion to their Figma widths, and
   each column's extra height by its cards. The spans below are on the board
   (x, or y within a column); everything between them (margins, gaps, the
   clock corner) keeps its Figma size. */
const COL_X = [[13, 350.658], [370.66, 659.471], [679.66, 1097.271], [1117, 1426]]
const COL_Y = [
  [[24, 461.348], [481.35, 821.657]],        // ID / Mood
  [[24, 461.348], [481.35, 821.657]],        // Contact / Mood
  [[24, 580.477], [599.977, 821]],           // Reel / World View
  [[168.675, 357.393], [377.393, 820.147]],  // Currently / Discovering (clock corner fixed)
]

/* A map from Figma board position to stretched position: positions inside
   a span move apart by the span's share of `extra`; gaps just shift. */
function stretch(spans, extra) {
  const f = extra / spans.reduce((t, [a, b]) => t + b - a, 0)
  return (v) => spans.reduce((out, [a, b]) => out + Math.max(0, Math.min(v, b) - a) * f, v)
}

function layout(ex, ey) {
  const X = stretch(COL_X, ex)
  const Y = COL_Y.map((spans) => stretch(spans, ey))
  const halves = {}
  for (const [name, [l, t, w, h]] of Object.entries(HALF_BOX)) {
    const ys = Object.values(SLOTS).filter((s) => s.half === name).map((s) => Y[s.col])
    halves[name] = {
      left: X(l), top: t, width: X(l + w) - X(l),
      height: Math.max(...ys.map((y) => y(t + h))) - t,
    }
  }
  const slots = {}
  for (const [name, { half, col, box: [l, t, w, h], k }] of Object.entries(SLOTS)) {
    const [hl, ht] = HALF_BOX[half]
    const y = Y[col]
    slots[name] = {
      left: X(hl + l) - halves[half].left, top: y(ht + t) - ht,
      width: X(hl + l + w) - X(hl + l), height: y(ht + t + h) - y(ht + t), k,
    }
  }
  return {
    halves,
    slots,
    cornerLeft: halves.b.width - (HALF_BOX.b[2] - CORNER_LEFT),
  }
}

function Half({ box, children }) {
  return (
    <div className="dash-half" style={{ '--l': box.left, '--t': box.top, '--w': box.width, '--h': box.height }}>
      {children}
    </div>
  )
}

function Slot({ box, children }) {
  return (
    <div className="dash-slot" style={{ '--l': box.left, '--t': box.top, '--w': box.width, '--h': box.height, '--k': box.k }}>
      <div className="dash-slot-inner">{children}</div>
    </div>
  )
}

export default function Dashboard() {
  const [mode, setMode] = useMode()   /* shared with Projects; opens in night mode (mode.js) */
  const [vw, setVw] = useState(() => window.innerWidth)
  const [vh, setVh] = useState(() => window.innerHeight)

  useEffect(() => {
    const onResize = () => {
      setVw(document.documentElement.clientWidth)
      setVh(window.innerHeight)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  /* The page background belongs to <body>, so overscroll shows the theme too. */
  useThemedBody(mode)

  useEffect(() => { document.title = 'Kataliya Sungkamee' }, [])

  /* Wide windows (tall ones use the CSS stacked layout at Figma sizes):
     zoom so the whole board fits, then grow the cards into what's left. */
  const wide = vw > vh
  const z = Math.min(vw / BOARD_W, vh / BOARD_H)
  const ex = wide ? vw / z - BOARD_W : 0
  const ey = wide ? vh / z - BOARD_H : 0
  const L = layout(ex, wide ? ey - FOOT_EXTRA : ey)

  return (
    <main className={`dash dash-${mode}`} style={{
      '--vw': vw, '--vh': vh, '--z': z, '--ex': ex, '--ey': ey,
      '--corner-x': L.cornerLeft,
    }}>
      <div className="dash-board">
        <h1 className="dash-wordmark">Kataliya Sungkamee</h1>

        <Half box={L.halves.a}>
          <Slot box={L.slots.id}><IdCard /></Slot>
          <Slot box={L.slots.contact}><ContactCard /></Slot>
          <Slot box={L.slots.mood}><MoodBoard /></Slot>
        </Half>

        <Half box={L.halves.b}>
          <div className="dash-corner">
            <Clock />
            <ModeSwitch mode={mode} onChange={setMode} />
          </div>
          <Slot box={L.slots.reel}><ReelCard /></Slot>
          <Slot box={L.slots.world}><WorldView /></Slot>
          <Slot box={L.slots.currently}><CurrentlyCard /></Slot>
          <Slot box={L.slots.discovering}><DiscoveringCard /></Slot>
        </Half>

        <DashFooter />
      </div>
    </main>
  )
}
