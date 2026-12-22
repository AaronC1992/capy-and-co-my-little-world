// Shared scale and outline for the four actions that sit above the room.
export function WorldControlArt({ action }: { action: 'map' | 'street' | 'play' | 'decorate' }) {
  return <svg viewBox="0 0 36 36" width="34" height="34" fill="none" stroke="#49332f" strokeWidth="1.9"
    strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {action === 'map' ? <>
      <path d="M2 10 12 6l11 4 10-4v22l-10 4-11-4-10 4Z" fill="#aad58b" />
      <path d="M12 7v20l11 4V11Z" fill="#7abf9c" stroke="none" />
      <path d="M4 26q5-7 11-4t8 1l8-5" stroke="#fff9dd" strokeWidth="4" />
      <path d="M12 7v20m11 0v4" opacity=".58" />
      <path d="M23 23c-3-4-9-9-9-14a9 9 0 0 1 18 0c0 5-6 11-9 14Z" fill="#ed6874" />
      <circle cx="23" cy="9" r="3.6" fill="#fff0c5" strokeWidth="1.4" />
      <path d="M17 8q1-4 5-5" stroke="#ffb7a3" />
    </> : action === 'street' ? <>
      <path d="M25 9Q22 5 12 7V3L3 9l9 6v-4q9-3 13-2Z" fill="#55b8a4" />
      <path d="M5 27v-4q0-4 6-4l4-6q2-3 7-3 6 0 8 9 4 1 4 6v2q0 2-3 2H8q-3 0-3-2Z" fill="#f3b747" />
      <path d="m14 19 4-6h4q4 0 5 6Z" fill="#c3ece6" strokeWidth="1.4" />
      <path d="M21 13v6" strokeWidth="1.4" />
      <path d="M7 23h3" stroke="#fff4c9" strokeWidth="3" />
      {[12,27].map(x => <circle key={x} cx={x} cy="29" r="3.6" fill="#a2877b" />)}
    </> : action === 'play' ? <>
      <path d="M7 7Q7 2 12 5l18 10q5 3 0 6L12 32q-5 2-5-4Z" fill="#219382" />
      <path d="M11 21V9l10 6" stroke="#98e1c0" strokeWidth="2.6" />
      <path d="M28 2l1.6 4.3L34 8l-4.4 1.5L28 14l-1.7-4.5L22 8l4.3-1.7Z" fill="#ffd364" strokeWidth="1.5" />
    </> : <>
      <path d="M5 16v7q0 4 3 4t3-4v-5q3 4 6 0l2-4Z" fill="#ed7c91" strokeWidth="1.4" />
      <path d="M28 9h2q3 0 3 3v3q0 2-4 3l-10 3v4" strokeWidth="2.6" />
      <rect x="3" y="4" width="25" height="12" rx="4" fill="#ed7085" />
      <path d="M7 8h15" stroke="#ffc7af" strokeWidth="2.8" />
      <rect x="15" y="22" width="8" height="12" rx="3.5" fill="#ffc659" />
      <path d="M17.8 25v4" stroke="#fff1be" />
    </>}
  </svg>
}
