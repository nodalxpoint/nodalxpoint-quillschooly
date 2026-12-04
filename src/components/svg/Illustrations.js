// Brand mark: a white quill on a rounded blue tile (as on the brochure cover).
export function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="qs-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2F64F0" />
          <stop offset="1" stopColor="#1A43C2" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#qs-tile)" />
      <path d="M33.5 9.5c-7 2.2-12.6 8.6-14.6 17.2l-1.4 5.8 4.6-3.2c6.6-4.4 11-11.2 11.4-19.8z" fill="#fff" />
      <path d="M31 12.5C25.5 18 21.4 25.5 17.6 35.5" stroke="#1D4ED8" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M17.6 35.5l-1.6 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Underline() {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 10C40 2 80 3 120 6s55 3 77-2" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// NodalXpoint wordmark, as written on nodalxpoint.com ("nodal" + teal "X" + "point").
// Text, not an image, so it stays sharp and readable by search engines. Colours: --nx, --nx-x.
export function NxWordmark({ size = "1.4rem" }) {
  return <span className="nxmark" style={{ fontSize: size }} aria-label="NodalXpoint">nodal<span>X</span>point</span>;
}
