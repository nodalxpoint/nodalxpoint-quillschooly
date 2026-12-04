// Stroke icons on a 24px grid. Paths are separated by " M".
const P = {
  cap: "M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5 M22 9v6",
  cal: "M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4",
  book: "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z M12 6v14",
  wallet: "M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z M3 7l12-3v3 M17 14h2",
  chat: "M4 5h16v11H9l-5 4z M8 9h8 M8 12h5",
  chart: "M5 20V10 M12 20V4 M19 20v-7",
  gear: "M12 9a3 3 0 100 6 3 3 0 000-6z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  users: "M9 11a3 3 0 100-6 3 3 0 000 6z M3 20c0-4 3-6 6-6s6 2 6 6 M17 11a2.5 2.5 0 100-5 M16 14c3 0 5 2 5 5",
  shield: "M12 3l8 3v6c0 5-3 8-8 10-5-2-8-5-8-10V6z M8.5 12l2.5 2.5L16 9.5",
  board: "M3 4h18v12H3z M8 20l4-4 4 4 M7 9h6 M7 12h4",
  exam: "M6 3h9l4 4v14H6z M9 12h7 M9 16h5 M15 3v4h4",
  coin: "M12 3a9 9 0 100 18 9 9 0 000-18z M9 8h6 M9 11h6 M11 8c3 0 3 6 0 6h-1l4 4",
  check: "M5 12l5 5 9-10",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  play: "M12 3a9 9 0 100 18 9 9 0 000-18z M10 8l6 4-6 4z",
  home: "M4 11l8-7 8 7v9H4z M10 20v-5h4v5",
  bell: "M6 17V11a6 6 0 0112 0v6l2 2H4z M10 21h4",
  building: "M4 21V5l8-3 8 3v16 M2 21h20 M9 21v-5h6v5 M8 8h2 M14 8h2 M8 12h2 M14 12h2",
  layers: "M12 3l9 5-9 5-9-5z M3 13l9 5 9-5 M3 17.5l9 5 9-5",
  clock: "M12 3a9 9 0 100 18 9 9 0 000-18z M12 7v5l3 2",
  file: "M6 3h8l5 5v13H6z M14 3v5h5 M9 13h6 M9 17h4",
  whatsapp: "M4 20l1.3-3.9A8 8 0 1 1 8 18.8z M9.2 8.4c.3-.6.9-.6 1.1 0l.6 1.4c.1.3 0 .6-.2.8l-.5.5c.6 1.2 1.6 2.2 2.8 2.8l.5-.5c.2-.2.5-.3.8-.2l1.4.6c.6.2.6.8 0 1.1-1 .6-2.2.8-3.6-.1-1.6-1-2.8-2.4-3.4-4-.3-.9-.1-1.8.5-2.4z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  login: "M10 17l5-5-5-5 M15 12H3 M14 3h5a2 2 0 012 2v14a2 2 0 01-2 2h-5",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  chevron: "M6 9l6 6 6-6",
  menu: "M4 7h16 M4 12h16 M4 17h16",
  close: "M6 6l12 12 M18 6L6 18",
  download: "M12 4v11 M7 10l5 5 5-5 M5 20h14",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
};

export default function Icon({ name, size = 22, className = "", strokeWidth = 1.8 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {(P[name] || "").split(" M").map((d, i) => <path key={i} d={(i ? "M" : "") + d} />)}
    </svg>
  );
}
