/* ═══════════════════════════════════════════════════════════════════════════
   ABOUT PAGE — content for /about (pages/About.jsx)

   The places are "Where I've been", the rest the Dashboard's ID card.
   Edit those and this page follows.
   ═══════════════════════════════════════════════════════════════════════════ */

import { ENTRIES } from '../components/WhereIveBeen'
import { ID_CARD } from './dashboard'

/* "How I got here", written for this page. */
export const STORY = [
  { text: 'I\'ve been making things for the internet since I was ten, I filmed vlogs and DIYs for YouTube and taught myself to edit.' },
  { text: 'In college I couldn\'t pick between building things and telling people about them, so I studied both: computer science and marketing at San Francisco State, and that in-between is still where I do my best work. I\'ve designed and coded AI prototypes, built a startup\'s brand before it had a name, and grown my own community of 60K+ along the way.' },
  { text: 'Today I lead creative and growth for a restaurant group in Los Angeles and take on freelance brand and web projects. I like work where I get to do the thinking and the making: the strategy, the design, the code, the content. What I want to do next is product marketing: launching products and telling their story.' },
]

/* Each place's logo, by name. `mono`: a one-colour logo, turned white in
   night mode so it shows on black. `text`: no logo, just this name set in
   type (Emporium: the name instead of the elephant logo). TODO: no logo files yet for SUGAR
   Network or Apple; until there are, the name is set in type. */
const LOGOS = {
  'Emporium Thai Market': { text: 'Emporium Thai' },
  Known: { src: '/images/case-studies/known-logo.png', mono: true },
  'Allied Global Marketing': { src: '/dashboard/client-allied.webp', mono: true },
  'SUGAR Network': null,
  Apple: null,
}

/* Newest first, left to right along the timeline (as the source list
   is; it has gaps in it, holes in the array). */
export const PLACES = ENTRIES.filter(Boolean)
  .map((p) => ({ ...p, logo: LOGOS[p.org] ?? null }))

/* The Skills card: three short groups, cut to sit no taller than the
   story beside it. */
export const SKILLS = [
  { group: 'Product & UX/UI', items: ['User research', 'Prototyping', 'Design systems', 'Figma'] },
  { group: 'Front-end', items: ['React', 'SwiftUI', 'GSAP', 'Vercel'] },
  { group: 'Content & brand', items: ['Video editing', 'Final Cut Pro', 'CapCut', 'Identity', 'Content strategy'] },
]

/* The tags under the heading, go-to-market first. Title case; the
   Dashboard's ID card keeps its own lower-case list. */
export const KNOWN_FOR = ['Go-to-Market', 'Social Media', 'Branding', 'Product Design', 'UX/UI', 'Video Editing']
export const PHOTO = { src: ID_CARD.photo, alt: ID_CARD.photoAlt }
