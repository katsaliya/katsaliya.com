/* Cards grow past their Figma size to fill the window (see layout() in
   pages/Dashboard.jsx). Contents are placed in Figma px; these keep them
   where they belong as the card grows.

   at(v, size, share): v px from the start edge, plus `share` of the extra
   room. share 0 = stay put, 0.5 = stay centred, 1 = stay against the far
   edge. `size` is the card's Figma width (for left) or height (for top). */
export const at = (v, size, share) => `calc(${v}px + (100% - ${size}px) * ${share})`
export const centred = (v, size) => at(v, size, 0.5)
export const fromEnd = (v, size) => at(v, size, 1)
