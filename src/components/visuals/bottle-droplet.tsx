/** Artwork coordinates match the original 1672 × 941 banner photograph. */
export function BottleDroplet() {
  return <svg className="bottle-droplet" viewBox="0 0 1672 941" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="vial-drop-glass" x1="-7" y1="-12" x2="7" y2="10" gradientUnits="userSpaceOnUse">
        <stop stopColor="var(--white)" stopOpacity=".95"/>
        <stop offset=".55" stopColor="var(--accent)" stopOpacity=".8"/>
        <stop offset="1" stopColor="var(--white)" stopOpacity=".45"/>
      </linearGradient>
      <clipPath id="vial-interior"><path d="M1147 455Q1225 429 1304 455L1311 741Q1225 767 1144 741Z"/></clipPath>
    </defs>
    <g clipPath="url(#vial-interior)">
      <g transform="translate(1225 465)">
        <g className="vial-falling-drop">
          <path d="M0-13C-2-8-7-2-7 3A7 7 0 0 0 7 3C7-2 2-8 0-13Z" fill="url(#vial-drop-glass)"/>
          <path d="M-2-5C-4-1-5 1-4 4" stroke="var(--white)" strokeWidth="1.5" strokeLinecap="round" opacity=".85"/>
        </g>
      </g>
      <g className="vial-ripples" transform="translate(1225 580)">
        <ellipse className="vial-ripple ripple-one" rx="67" ry="8" stroke="var(--white)" strokeWidth="1.4"/>
        <ellipse className="vial-ripple ripple-two" rx="61" ry="7" stroke="var(--accent)" strokeWidth="1"/>
        <ellipse className="vial-impact" rx="9" ry="2.5" fill="var(--white)"/>
      </g>
    </g>
  </svg>;
}
