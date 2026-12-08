import { useEffect, useRef, useState } from 'react'
import createGlobe from 'cobe'
import { WORLD } from '../../data/dashboard'

const { places, hold, travel } = WORLD
const rad = (d) => (d * Math.PI) / 180
/* The globe angles that put a [lat, lng] at the front (cobe's own formula),
   with the tilt softened so the globe never turns too far up or down. */
const facing = ([lat, lng]) => [Math.PI - (rad(lng) - Math.PI / 2), rad(lat) * 0.45]
const SCALE = 0.95        // the globe's size in its canvas (cobe's `scale`)

/* ── Photos on the globe ─────────────────────────────────────────────────
   Each place's photo is pinned flat onto the globe's surface at its
   [lat, lng] and turns with it: tilted away near the edge, hidden behind.
   The maths is cobe's own (from its source), so the photos sit exactly on
   the map it draws: a place's direction from the centre, turned by phi
   (spin) and theta (tilt), seen straight on. Returned as a CSS matrix3d
   that lays the photo against the sphere, facing out. */
const dir = (lat, lng) => {
  const r = rad(lat), a = rad(lng) - Math.PI
  return [-Math.cos(r) * Math.cos(a), Math.sin(r), Math.cos(r) * Math.sin(a)]
}
const turn = ([x, y, z], phi, theta) => {
  const cp = Math.cos(phi), sp = Math.sin(phi), ct = Math.cos(theta), st = Math.sin(theta)
  const rx = cp * x + sp * z, ry = y, rz = cp * z - sp * x
  return [rx, -(ct * ry - st * rz), st * ry + ct * rz]   // CSS axes: x right, y down, z toward you
}
const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d]
function pin([lat, lng], phi, theta, radius) {
  const n = turn(dir(lat, lng), phi, theta)                       // out from the surface
  const r = rad(lat), a = rad(lng) - Math.PI
  const north = turn([Math.sin(r) * Math.cos(a), Math.cos(r), -Math.sin(r) * Math.sin(a)], phi, theta)
  const down = north.map((v) => -v)                               // the photo's own "down" points south
  const right = cross(down, n)
  return `matrix3d(${[...right, 0, ...down, 0, ...n, 0, ...n.map((v) => v * radius), 1].join(',')})`
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* A white globe with the world map in dots (cobe, the library behind
   xiangyidesign.com's globe), with a small photo from each place pinned
   onto it, like a sphere of snapshots. It turns from place to place; when
   one comes round to the front, its photo fades into the frame on the right
   and its name shows under the globe. */
export default function WorldView() {
  const canvas = useRef(null)
  const pins = useRef([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = canvas.current
    let [phi, theta] = facing(places[0].location)
    let from = [phi, theta]
    let to = from
    let start = performance.now()
    let current = 0
    let frame

    /* The sphere's radius in CSS px: cobe draws it at 0.8 × scale of half the canvas. */
    const radius = (el.offsetWidth / 2) * 0.8 * SCALE
    const place = () => pins.current.forEach((p, i) => {
      if (p) p.style.transform = `translate(-50%, -50%) ${pin(places[i].location, phi, theta, radius)}`
    })
    const globe = createGlobe(el, {
      devicePixelRatio: 2,
      width: el.offsetWidth * 2,
      height: el.offsetHeight * 2,
      phi,
      theta,
      dark: 0,                        // a white globe
      diffuse: 1.4,
      mapSamples: 14000,
      mapBrightness: 5,
      mapBaseBrightness: 0,
      baseColor: [1, 1, 1],
      markerColor: [0.48, 0.12, 0.24],
      glowColor: [0.85, 0.85, 0.85],
      scale: SCALE,
      markers: [],
    })
    place()

    if (reducedMotion()) {
      /* No spinning: jump between places, still changing photo and name. */
      const t = setInterval(() => {
        current = (current + 1) % places.length
        ;[phi, theta] = facing(places[current].location)
        globe.update({ phi, theta })
        place()
        setActive(current)
      }, hold + travel)
      return () => { clearInterval(t); globe.destroy() }
    }

    /* Rest on a place for `hold` ms, then turn to the next for `travel` ms. */
    let travelling = false
    const tick = (now) => {
      const t = now - start
      if (!travelling && t > hold) {
        current = (current + 1) % places.length
        from = [phi, theta]
        const [p, th] = facing(places[current].location)
        let d = (p - phi) % (2 * Math.PI)      // the short way round
        if (d > Math.PI) d -= 2 * Math.PI
        if (d < -Math.PI) d += 2 * Math.PI
        to = [phi + d, th]
        travelling = true
        start = now
      } else if (travelling) {
        const k = ease(Math.min(1, t / travel))
        phi = from[0] + (to[0] - from[0]) * k
        theta = from[1] + (to[1] - from[1]) * k
        /* The photo changes once the place is most of the way round. */
        if (k > 0.6 && el.dataset.on !== String(current)) {
          el.dataset.on = current
          setActive(current)
        }
        if (t >= travel) { travelling = false; start = now }
      } else {
        phi += 0.0006   // a slow drift while it rests on a place
      }
      globe.update({ phi, theta })
      place()
      frame = requestAnimationFrame(tick)
    }
    el.dataset.on = '0'
    start = performance.now()
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); globe.destroy() }
  }, [])

  const place = places[active]
  return (
    <div className="dash-card dash-world" role="group" aria-label={`World view: ${place.name}`}>
      <span className="dash-label" style={{ left: 8.92, top: 11.02, fontSize: 14.68 }}>World View</span>
      <span className="dash-world-stage" style={{ '--sw': '410.41px', '--sh': '218.03px' }}>
        <canvas ref={canvas} className="dash-world-globe" aria-hidden="true" />
        <span className="dash-world-sphere" aria-hidden="true">
          {places.map((p, i) => (
            <span key={p.name} ref={(e) => { pins.current[i] = e }} className={`dash-world-pin ${i === active ? 'is-on' : ''}`}>
              {p.photo ? <img src={p.photo} alt="" /> : null}
            </span>
          ))}
        </span>
        <span key={`n${active}`} className="dash-world-place">{place.name}</span>
        <span className="dash-world-photo">
          {places.map((p, i) => (
            <span key={p.name} className={`dash-world-shot ${i === active ? 'is-on' : ''}`}>
              {p.photo
                ? <img src={p.photo} alt={i === active ? `${p.name}, from Kataliya's travels` : ''} loading="lazy" />
                : <span className="dash-world-shot-name">{p.name}</span>}
            </span>
          ))}
        </span>
        <img src="/dashboard/picture-frame.svg" alt="" style={{ left: 184.03 - 2.78, top: 37.24 - 2.78, width: 215.04, height: 140.24 }} />
      </span>
    </div>
  )
}
