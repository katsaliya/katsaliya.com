import { useEffect, useState } from 'react'
import { CLOCK } from '../../data/dashboard'

const fmt = (opts) => new Intl.DateTimeFormat('en-US', { timeZone: CLOCK.timeZone, ...opts })
const timeFmt = fmt({ hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })
const dayFmt = fmt({ weekday: 'long' })
const dateFmt = fmt({ month: 'long', day: 'numeric', year: 'numeric' })

/* "8:27 PM GMT" → "8:27PM WET"-style: no space before AM/PM. Intl gives
   "GMT" for Lisbon in winter; the design spells it WET. */
function timeString(d) {
  const parts = timeFmt.formatToParts(d)
  const get = (t) => parts.find((p) => p.type === t)?.value ?? ''
  let zone = get('timeZoneName')
  if (CLOCK.timeZone === 'Europe/Lisbon') zone = zone === 'GMT+1' ? 'WEST' : 'WET'
  return `${get('hour')}:${get('minute')}${get('dayPeriod')} ${zone}`
}

export default function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    /* Tick on the minute boundary, then every minute. */
    let interval
    const timeout = setTimeout(() => {
      setNow(new Date())
      interval = setInterval(() => setNow(new Date()), 60_000)
    }, 60_000 - (Date.now() % 60_000))
    return () => { clearTimeout(timeout); clearInterval(interval) }
  }, [])

  return (
    <p className="dash-clock">
      <time dateTime={now.toISOString()} className="dash-clock-time">{timeString(now)}</time>
      <span>{dayFmt.format(now)},</span>
      <span>{dateFmt.format(now)}</span>
      <span>{CLOCK.place}</span>
    </p>
  )
}
