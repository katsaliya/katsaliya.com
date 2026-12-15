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

/* Work shown as the file itself, not a case study: the card opens the
   slides in a pop-out viewer (components/DeckViewer.jsx), with the PDF a
   click further. Not in the Wheel, which is case studies only. The Nara
   numbers are a plan's targets, so the card says "Launch plan". Its cover
   is Nara's logo on its cream (nara-cover.svg). */
const FILES = [
  {
    name: 'Nara',
    type: 'Launch plan: 20K followers in 90 days',
    year: '2026',
    image: '/images/cards/nara-cover.svg',
    pdf: '/files/nara-launch-plan.pdf',
    slides: [1, 2, 3, 4, 5].map((n) => `/files/nara/slide-${n}.jpg`),
    tags: ['pmm'],   // Product Marketing only
  },
]

/* Nara leads, so it opens the top row ahead of Emporium. */
export const CASE_STUDIES = [
  ...FILES,
  ...RING.map((p) => ({
    ...p,
    image: '/' + p.file,
    tags: TAGS[p.name] || [],
  })),
]

/* Featured reels: all Content. */
export const VIDEOS = REEL.videos.map((v) => ({ ...v, tags: ['social'] }))
