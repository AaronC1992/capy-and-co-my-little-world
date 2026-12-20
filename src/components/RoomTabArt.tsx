import type { RoomId } from '../game/home'

export function RoomTabArt({ room, willow = false, size = 23, x, y }: {
  room: RoomId; willow?: boolean; size?: number; x?: number; y?: number
}) {
  return <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#947960"
    strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {willow && room === 'living-room' ? <>
      <path d="M12 16q1-7-4-11m5 7q2-5 5-6" stroke="#7d9a6d" />
      <path d="M11 10Q5 10 4 4q7-1 7 6Zm3 2q0-6 6-7 1 6-6 7Z" fill="#a8b88b" stroke="#789270" />
      <path d="M6 15h13l-3 7h-7Z" fill="#d0a48a" /><path d="M7 17h11" stroke="#f4ddba" />
    </> : willow && room === 'bedroom' ? <>
      <path d="M16 3q-5 4-3 9 2 5 8 4-3 6-9 5Q3 20 4 12q1-8 12-9Z" fill="#edce88" />
      <path d="M9 7q-6 7 2 11m8-12v5m-2.5-2.5h5" stroke="#faf1cd" strokeWidth="1.4" />
    </> : willow && room === 'kitchen' ? <>
      <path d="M3 13q-1-7 8-9 7-3 10 2 4 7-3 9-4 1-3 4 1 3-4 2-8-1-8-8Z" fill="#e5bd99" />
      <circle cx="8" cy="10" r="1.5" fill="#b3be97" stroke="none" /><circle cx="13" cy="7" r="1.5" fill="#b2a7c7" stroke="none" />
      <circle cx="18" cy="9" r="1.5" fill="#d79ba8" stroke="none" /><ellipse cx="10" cy="16" rx="2" ry="1.5" fill="#f6e4c8" />
    </> : willow && room === 'bathroom' ? <>
      <path d="M18 10q6-1 4 4-1 2-5 2M5 18h14" /><path d="M5 10h13q0 10-7 9-5 0-6-9Z" fill="#d5b0bd" />
      <path d="M3 21h19M9 8q2-2 0-4m5 4q2-2 0-5" stroke="#a99686" />
    </> : willow && room === 'backyard' ? <>
      <path d="M12 12Q2 14 2 7q1-7 10 3 9-10 10-3 0 7-10 5 8 7 3 9-2 0-3-5-1 5-3 5-5-2 3-9Z" fill="#d3aac0" />
      <path d="M12 16v-6m0 0-3-5m3 5 3-5" /><path d="M5 8l2 2m12-2-2 2" stroke="#f9e7c8" strokeWidth="1.8" />
    </> : room === 'living-room' ? <>
      <rect x="4" y="5" width="16" height="13" rx="5" fill="#d9a6a6" /><path d="M6 19v2m12-2v2M12 7v6" />
      <path d="M3 12q3-1 4 2h10q1-3 4-2v6q0 1-2 1H5q-2 0-2-1Z" fill="#edc5ba" />
    </> : room === 'bedroom' ? <>
      <path d="M4 20V5q0-2 2-2h2v17m12-3v3" fill="#caa080" />
      <path d="M5 12h13q3 0 3 3v3H5Z" fill="#b3a4c5" /><path d="M7 12q-1-5 5-4l2 4Z" fill="#f3e4cf" />
      <path d="M6 15h14m-6-2v4m3-4v4" stroke="#e9dcea" />
    </> : room === 'bathroom' ? <>
      <path d="M5 11V6q0-4 4-3m-1 3h4M6 18l-1 3m13-3 1 3" />
      <path d="M3 11h18l-2 6q-1 2-4 2H8q-3 0-4-2Z" fill="#a2c0b7" /><path d="M5 13h14" stroke="#e4eed7" />
    </> : room === 'kitchen' ? <>
      <path d="M5 11h14l-2 9H7Z" fill="#a6b9a0" /><path d="M2 12h3m14 0h3M5 9q7-4 14 0v2H5Z" fill="#c9d4af" />
      <path d="M12 8V6m-4-1q2-1 1-3m7 3q2-1 1-3" /><path d="M8 16h8" stroke="#e7ecd0" />
    </> : room === 'backyard' ? <>
      <path d="M11 12h3l1 9h-5Z" fill="#bd997c" />
      <path d="M4 8Q4 5 8 5q0-4 5-4 4 0 5 4 4 0 4 5 1 4-5 5H7q-7-1-3-7Z" fill="#a9b98c" stroke="#81976f" />
      <path d="M6 8q2-1 4 0m4-3q3-1 4 2" stroke="#d6dfb0" />
    </> : <>
      <rect x="3" y="5" width="18" height="14" rx="6" fill="#dfb6bc" /><path d="M6 9h11m-10 0v5m3-5v5m3-5v5m3-5v5" />
    </>}
  </svg>
}
