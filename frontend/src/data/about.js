/* ═══════════════════════════════════════════════════════════════════════════
   ABOUT PAGE — content for /about (pages/About.jsx)

   The places are "Where I've been", the rest the Dashboard's ID card.
   Edit those and this page follows.
   ═══════════════════════════════════════════════════════════════════════════ */

import { ENTRIES } from '../components/WhereIveBeen'
import { ID_CARD } from './dashboard'

/* "How I got here", written for this page. */
export const STORY = [
  { text: 'I\u2019ve been making things for the internet since I was ten, when I started filming vlogs and DIYs for YouTube and taught myself to edit.' },
  { text: 'In college I couldn\u2019t pick between building things and telling people about them, so I studied both: computer science and marketing at San Francisco State. That in-between is still where I do my best work. I helped a startup\u2019s founders build its brand and first audience before it had a name, led design on an AI product with a team across San Francisco and Paris, and grew my own community of 60K+ along the way.' },
  { text: 'Today I lead creative and growth for a restaurant group in Los Angeles and take on freelance brand and web projects. What I love most is finding the story in a product and getting the right people to care about it, working alongside the founders, engineers and creators who make it. That\u2019s the work I want to do next.' },
]

/* Each place's logo, by name. `mono`: a one-colour logo, turned white in
   night mode so it shows on black. `text`: no logo, just this name set in
   type (Emporium: the name instead of the elephant logo). TODO: no logo file yet for
   Apple; until there is, the name is set in type. */
const LOGOS = {
  /* Its wordmark, set in type (Inter, caps, the logo's navy) rather than
     an image, so it stays sharp and turns white in night mode. */
  'Emporium Thai Market': { text: 'EMPORIUM THAI', wordmark: 'etm' },
  Known: { src: '/images/case-studies/known-logo.png', mono: true },
  'Allied Global Marketing': { src: '/dashboard/client-allied.webp', mono: true },
  'SUGAR Network': { src: '/images/about/sugar-logo.png', mono: true },
  Apple: null,
}

/* Newest first, left to right along the timeline (as the source list
   is; it has gaps in it, holes in the array). */
export const PLACES = ENTRIES.filter(Boolean)
  .map((p) => ({ ...p, logo: LOGOS[p.org] ?? null }))

/* The Skills card: three short groups, cut to sit no taller than the
   story beside it. */
export const SKILLS = [
  { group: 'Go-to-market', items: ['Launch strategy', 'Positioning & messaging', 'Audience research', 'Campaign measurement'] },
  { group: 'Content & social', items: ['Short-form video', 'Creator partnerships', 'Content strategy'] },
  { group: 'Design & build', items: ['Brand identity', 'Front-end development', 'AI-assisted building'] },
]

/* The tags under the heading, go-to-market first. Title case; the
   Dashboard's ID card keeps its own lower-case list. */
export const KNOWN_FOR = ['Go-to-Market', 'Social Media', 'Branding', 'Product Marketing', 'UX/UI', 'Video Editing']
export const PHOTO = { src: ID_CARD.photo, alt: ID_CARD.photoAlt }
