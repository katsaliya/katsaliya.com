import { useLayoutEffect, useSyncExternalStore } from 'react'

/* Night / light mode, shared by the Dashboard and Projects pages so the
   switch carries over when moving between them. Every visit opens in night
   mode; the choice lasts for the visit (not saved). */
let mode = 'dark'
const listeners = new Set()

export function setMode(next) {
  if (next === mode) return
  mode = next
  listeners.forEach((l) => l())
}

export function useMode() {
  const m = useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l) },
    () => mode,
  )
  return [m, setMode]
}

/* Gives <body> the page colour for the current mode. Counted, because
   during a page slide two pages that both use it are mounted at once, and
   the one leaving must not take the class away from the one arriving. */
let users = 0
export function useThemedBody(m) {
  useLayoutEffect(() => {
    users++
    document.body.classList.add('page-dashboard')
    return () => {
      if (--users === 0) {
        document.body.classList.remove('page-dashboard')
        delete document.body.dataset.dashMode
      }
    }
  }, [])
  useLayoutEffect(() => { document.body.dataset.dashMode = m }, [m])
}
