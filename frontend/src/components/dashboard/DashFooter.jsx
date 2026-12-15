/* The strip under the cards: her name split either side of the nav,
   Kataliya on the left and Sungkamee against the right edge. */
export default function DashFooter() {
  return (
    <footer className="dash-foot">
      {/* Raised like Karen Lou's footer name: the letters are near the
          page colour, and a light from the upper left picks out their
          edges (see the filter below). */}
      {/* First name on the left, surname against the right edge, the nav
          between them. */}
      <p className="dash-foot-handle"><span>Kataliya</span> <span>Sungkamee</span></p>
      <svg className="dash-foot-defs" aria-hidden="true" width="0" height="0">
        <filter id="dash-foot-emboss" x="-5%" y="-20%" width="110%" height="140%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="bump" />
          {/* Highlight: light from the upper left catching the near edges. */}
          <feSpecularLighting in="bump" surfaceScale="2.5" specularConstant="1" specularExponent="16" lightingColor="#fff" result="hi">
            <feDistantLight azimuth="225" elevation="38" />
          </feSpecularLighting>
          {/* Shade: the same light seen from the far side, darkening the
              lower right edges. */}
          <feSpecularLighting in="bump" surfaceScale="2.5" specularConstant="1" specularExponent="12" lightingColor="#fff" result="lo">
            <feDistantLight azimuth="45" elevation="38" />
          </feSpecularLighting>
          <feComposite in="SourceGraphic" in2="hi" operator="arithmetic" k2="1" k3="0.85" result="lit" />
          <feComposite in="lit" in2="lo" operator="arithmetic" k2="1" k3="-0.35" result="shaded" />
          <feComposite in="shaded" in2="SourceAlpha" operator="in" />
        </filter>
        {/* Light mode: the same, with the shading doing more of the work,
            since a highlight barely shows on paper. */}
        <filter id="dash-foot-emboss-light" x="-5%" y="-20%" width="110%" height="140%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="bump" />
          <feSpecularLighting in="bump" surfaceScale="2.5" specularConstant="1" specularExponent="16" lightingColor="#fff" result="hi">
            <feDistantLight azimuth="225" elevation="38" />
          </feSpecularLighting>
          <feSpecularLighting in="bump" surfaceScale="2.5" specularConstant="1" specularExponent="12" lightingColor="#fff" result="lo">
            <feDistantLight azimuth="45" elevation="38" />
          </feSpecularLighting>
          <feComposite in="SourceGraphic" in2="hi" operator="arithmetic" k2="1" k3="0.5" result="lit" />
          <feComposite in="lit" in2="lo" operator="arithmetic" k2="1" k3="-1.1" result="shaded" />
          <feComposite in="shaded" in2="SourceAlpha" operator="in" />
        </filter>
      </svg>
    </footer>
  )
}
