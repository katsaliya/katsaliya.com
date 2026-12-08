/* ═══════════════════════════════════════════════════════════════════════════
   PROJECTS PAGE — content for /work (pages/Projects.jsx)

   The case studies are the same list the Wheel view (the ring) uses, so a
   project added there shows in both views. Here each gets the filters it
   belongs to. The videos are the Content Reel's featured reels.
   ═══════════════════════════════════════════════════════════════════════════ */

import { PROJECTS as RING } from '../components/WorkCarousel/ring/projects'
import { REEL } from './dashboard'

/* The filter chips, in Figma's order. `all` shows everything. */
export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'gtm', label: 'Go-to-Market' },
  { id: 'product', label: 'Product Design' },
  { id: 'social', label: 'Content' },
]

/* Which filters each case study belongs to, by name.
   TODO: these are best guesses; check each one. */
const TAGS = {
  'Emporium Thai Market': ['gtm', 'social'],
  Known: ['gtm', 'social'],
  'Allied Global Marketing': ['gtm'],
  BlueCore: ['product'],
  AIdentity: ['product'],
  'katsaliya.com': ['product'],
}

export const CASE_STUDIES = RING.map((p) => ({
  ...p,
  image: '/' + p.file,
  tags: TAGS[p.name] || [],
}))

/* Featured reels: all Content. */
export const VIDEOS = REEL.videos.map((v) => ({ ...v, tags: ['social'] }))
