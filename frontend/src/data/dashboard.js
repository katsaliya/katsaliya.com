/* ═══════════════════════════════════════════════════════════════════════════
   DASHBOARD CONTENT — everything the home dashboard says or links to.

   The cards in components/dashboard/ only lay this out, so changing a link,
   a line of copy or a logo happens here rather than inside a card.
   Anything marked TODO is a placeholder waiting on real content.
   ═══════════════════════════════════════════════════════════════════════════ */

const A = '/dashboard/'

export const EMAIL = 'kataliyasun@gmail.com'
export const LINKEDIN = 'https://linkedin.com/in/katsaliya'

export const ID_CARD = {
  name: 'Kataliya Sungkamee',
  basedIn: 'los angeles, open to relocation',
  // "Known for" types each of these out, then backspaces to the next.
  knownFor: ['product marketing', 'go to market', 'social media', 'content creation', 'branding', 'growth'],
  // The TLDR, handwritten in the front NOTES box
  intro: 'A multidisciplinary creative working where people, storytelling, and technology meet. I\u2019ve helped launch brands and products and tell their stories through go-to-market, content, and design. I love making people want to be part of something that makes them feel bigger.',
  photo: '/dashboard/polaroid.webp', // the polaroid on the back, frame included
  photoAlt: 'Polaroid of Kataliya at her graduation, smiling in cap and gown in a ballpark full of graduates',
}

export const CONTACT = {
  other: { label: 'About Me', to: '/about' },   // the "other:" row: her About page
  tiktok: 'https://www.tiktok.com/@katsaliya',
}

/* The phone in the Content Reel card plays these in order; swipe or scroll
   on the phone to skip. The account and numbers rows under it, and the
   link icon, change with each video.
   account: the account it was posted on · link: the post itself (until there
   is one, the account's page).
   views: the video's own view count. Where there isn't one yet, the card
   shows the account's total instead, labelled "account impressions", so
   it never reads as one video's reach (IMPRESSIONS below).
   TODO (owner): views for the founder intro (69.9K given, to confirm), First
   Date Code ep. 1, the summer series and the Emporium reels; and swap each
   link for the post's own URL. */
const IMPRESSIONS = {
  '@known': '3M+',          // Known's 3M+ across social, from the case study
  '@celesteamadon': '3M+',  // TODO: same Known total — confirm or give this account its own
  'Emporium Thai': '70.2K', // Emporium Thai's account impressions
  '@katsaliya': '21K+',     // her own TikTok, impressions in the last 30 days (Dec 2026)
}
export const REEL = {
  videos: [
    { src: '/video/known-founder-intro.mp4', poster: '/video/known-founder-intro-poster.jpg',
      account: '@celesteamadon', link: 'https://www.instagram.com/share/IMk6nvqI3' },  // the post itself (Instagram)
    { src: '/video/known-first-date-code-ep1.mp4', poster: '/video/known-first-date-code-ep1-poster.jpg',
      account: '@known', link: 'https://www.tiktok.com/@known' },
    { src: '/video/known-summer-series.mp4', poster: '/video/known-summer-series-poster.jpg',
      account: '@known', link: 'https://www.tiktok.com/@known' },
    { src: '/video/emporium-honey-ribs.mp4', poster: '/video/emporium-honey-ribs-poster.jpg',
      account: 'Emporium Thai', link: null },
    { src: '/video/known-1000-singles-recap.mp4', poster: '/video/known-1000-singles-recap-poster.jpg',
      account: '@known', link: 'https://lnkd.in/p/gDww7dCN', views: '89.9K' }, // 1000 Singles party recap (the green one), on LinkedIn
  ].map((v) => ({ ...v, impressions: IMPRESSIONS[v.account] })),
}

/* The clock shows the time where Kataliya is, not where the visitor is. */
export const CLOCK = {
  timeZone: 'America/Los_Angeles',
  place: 'Los Angeles, California',
}

/* The Currently At card switches between these every 12 seconds.
   link: where clicking the card goes while that one shows (none for RTG
   until it has a page). */
export const CURRENTLY = {
  every: 12000,
  places: [
    { id: 'etm', name: 'Emporium Thai Market', role: 'Creative & Growth Lead', link: '/emporium-thai-market' },
    { id: 'rtg', name: 'Regenerative Therapy Group', role: 'Web Developer & Brand Strategist', link: null },
  ],
}

export const CLIENTS = [
  { name: 'Regenerative Therapy Group', src: A + 'client-regenerative.webp', w: 214.05, h: 58.22, img: { w: 110.73, h: 254.45, l: -5.26, t: -71.5 } },
  { name: 'Walmart', src: A + 'client-walmart.webp', w: 114.1, h: 81.78 },
  { name: 'Allied Global Marketing', src: A + 'client-allied.webp', w: 200.72, h: 55.08 },
  { name: 'Emporium Thai Market', src: A + 'client-emporium.webp', w: 153.25, h: 84.71, img: { w: 100.03, h: 150.55, l: 0.01, t: -10.19 } },
  { name: "L'Oréal", src: A + 'client-loreal.webp', w: 203.22, h: 49.87, img: { w: 113.89, h: 348.11, l: -6.02, t: -125 } },
]

/* The Currently Discovering card: apps (shown as app icons, with their
   names under them) and ideas being explored (shown as thought clouds).
   App: { name, icon (an image in public/dashboard/), link }; fill: true
   for an icon that is already a full app tile (no padding). */
export const DISCOVERING = {
  apps: [
    { name: 'Voyager', icon: A + 'voyager-disc.webp', link: null }, // TODO: link for Voyager
    { name: 'Rotato', icon: A + 'app-rotato.webp', fill: true, link: 'https://rotato.app' },
  ],
  /* Ideas: { name, to } — `to` (optional) draws a little diagram of where
     the idea leads, branching from the cloud. */
  ideas: [],
  /* Photos under the apps, e.g. what Kataliya is reading. */
  photos: [
    {
      src: A + 'reading-everything-i-know-about-love.webp',
      alt: "Kataliya's copy of Everything I Know About Love by Dolly Alderton, lying on a white bedsheet",
      caption: 'Reading: Everything I Know About Love, Dolly Alderton',
    },
  ],
}

/* Mood Board: the tiles have their places in a row, in this order, left
   to right, as in the reference screenshot, but only one shows at a time:
   each appears at its own place, stays `hold` ms, and the next replaces it. */
export const MOOD = {
  hold: 1300,
  tiles: [
    { src: A + 'tiles/tile-1.jpg', name: 'Burgundy tile' },
    { src: A + 'tiles/tile-2.jpg', name: 'Pale blue tile' },
    { src: A + 'tiles/tile-3.jpg', name: 'Blush pink tile' },
    { src: A + 'tiles/tile-4.jpg', name: 'Indigo tile' },
    { src: A + 'tiles/tile-5.jpg', name: 'Celadon tile' },
  ],
}

/* World View: the globe turns from place to place, in this order, and can
   be dragged round by hand; whichever place faces front, its photo fades
   into the frame. location: [latitude, longitude]. photo: a square crop in
   public/dashboard/travel/ (480px; the Los Angeles one is cropped above the
   house number on the kerb). */
const T = A + 'travel/'
export const WORLD = {
  hold: 3500,     // ms resting on each place
  travel: 1600,   // ms turning to the next
  places: [
    { name: 'Los Angeles', location: [34.05, -118.24], photo: T + 'los-angeles.jpg' },
    { name: 'San Francisco', location: [37.77, -122.42], photo: T + 'san-francisco.jpg' },
    { name: 'Madrid', location: [40.42, -3.7], photo: T + 'madrid.jpg' },
    { name: 'Klosters, Switzerland', location: [46.87, 9.88], photo: T + 'klosters.jpg' },
    { name: 'Hamburg, Germany', location: [53.55, 9.99], photo: T + 'hamburg.jpg' },
    { name: 'Seoul, South Korea', location: [37.57, 126.98], photo: T + 'seoul.jpg' },
    { name: 'Tokyo, Japan', location: [35.68, 139.69], photo: T + 'tokyo.jpg' },
    { name: 'Bangkok, Thailand', location: [13.76, 100.5], photo: T + 'bangkok.jpg' },
    { name: 'Jiuzhaigou, China', location: [33.26, 103.92], photo: T + 'jiuzhaigou.jpg' },
  ],
}
