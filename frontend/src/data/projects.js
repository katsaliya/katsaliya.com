/* ═══════════════════════════════════════════════════════════════════════════
   PROJECTS PAGE — content for /work (pages/Projects.jsx)

   The case studies are the same list the Wheel view (the ring) uses, so a
   project added there shows in both views. Here each gets the filters it
   belongs to. The videos are the Content Reel's featured reels.
   ═══════════════════════════════════════════════════════════════════════════ */

import { PROJECTS as RING } from '../components/WorkCarousel/ring/projects'
import { REEL } from './dashboard'

/* The filter chips. `all` shows everything. The ids stay short and stable
   (/content links to 'social'), the labels are what shows. */
export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pmm', label: 'Product Marketing' },
  { id: 'social', label: 'Social & Content' },
  { id: 'build', label: 'Design & Build' },
]

/* Which filters each case study belongs to, by name. */
const TAGS = {
  Known: ['pmm', 'social'],
  BlueCore: ['pmm', 'build'],
  'Emporium Thai Market': ['pmm', 'social', 'build'],
  'Allied Global Marketing': ['pmm'],   // hidden until its case study is published
}

export const CASE_STUDIES = RING.map((p) => ({
  ...p,
  image: '/' + p.file,
  tags: TAGS[p.name] || [],
}))

/* Featured reels: all Content. */
export const VIDEOS = REEL.videos.map((v) => ({ ...v, tags: ['social'] }))
