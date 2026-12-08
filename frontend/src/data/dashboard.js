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
  basedIn: 'los angeles, open to moving',
  // "Known for" types each of these out, then backspaces to the next.
  knownFor: ['social media', 'go to market', 'product design', 'branding'],
  // The TLDR, handwritten in the front NOTES box
  intro: 'A multidisciplinary creative working where people, storytelling, and technology meet. I design brands and products, and I crave making people want to be a part of something.',
  photo: '/dashboard/polaroid.webp', // the polaroid on the back, frame included
  photoAlt: 'Polaroid of Kataliya at her graduation, smiling in cap and gown in a ballpark full of graduates',
}

export const CONTACT = {
  resume: null, // TODO: link to the résumé PDF
  tiktok: null, // TODO: TikTok profile link
}

/* The phone in the Content Reel card plays these in order; swipe or scroll
   on the phone to skip. The account and impressions rows under it, and the
   link icon, change with each video.
   account: the account it was posted on · link: the post itself (until there
   is one, the account's page). Impressions are per account, not per video,
   since there are no exact numbers for every video (IMPRESSIONS below).
   TODO: confirm each account, and swap each link for the post's own URL. */
const IMPRESSIONS = {
  '@known': '3M+',          // Known's 3M+ across social, from the case study
  '@celesteamadon': '3M+',  // TODO: same Known total — confirm or give this account its own
  'Emporium Thai': null,    // TODO: Emporium's number
}
export const REEL = {
  videos: [
    { src: '/video/known-founder-intro.mp4', poster: '/video/known-founder-intro-poster.jpg',
      account: '@celesteamadon', link: 'https://www.tiktok.com/@celesteamadon' },
    { src: '/video/known-first-date-code-ep1.mp4', poster: '/video/known-first-date-code-ep1-poster.jpg',
      account: '@known', link: 'https://www.tiktok.com/@known' },
    { src: '/video/emporium-mango-sticky-rice.mp4', poster: '/video/emporium-mango-sticky-rice-poster.jpg',
      account: 'Emporium Thai', link: null },
    { src: '/video/known-summer-series.mp4', poster: '/video/known-summer-series-poster.jpg',
      account: '@known', link: 'https://www.tiktok.com/@known' },
    { src: '/video/emporium-honey-ribs.mp4', poster: '/video/emporium-honey-ribs-poster.jpg',
      account: 'Emporium Thai', link: null },
    { src: '/video/known-1000-singles-recap.mp4', poster: '/video/known-1000-singles-recap-poster.jpg',
      account: '@known', link: 'https://www.tiktok.com/@known' },
  ].map((v) => ({ ...v, impressions: IMPRESSIONS[v.account] })),
}

/* The clock shows the time where Kataliya is, not where the visitor is.
   TODO: confirm — the design shows Lisbon. */
export const CLOCK = {
  timeZone: 'Europe/Lisbon',
  place: 'Lisbon, Portugal',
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

/* World View: the globe turns from place to place; as each comes round to
   the front its photo fades into the frame. location: [latitude, longitude].
   photo: an image in public/dashboard/travel/ (until there is one, the
   frame shows the place's name).
   TODO: Kataliya's travels — places and photos. These two are from the
   site's own details (based in LA; the clock's Lisbon) as stand-ins. */
export const WORLD = {
  hold: 3500,     // ms resting on each place
  travel: 1600,   // ms turning to the next
  places: [
    { name: 'Los Angeles', location: [34.05, -118.24], photo: null },
    { name: 'Lisbon', location: [38.72, -9.14], photo: null },
  ],
}
