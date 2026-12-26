import type { Decal } from '../game/garage'

// One small patch in local artwork coordinates, including the Garage swatches.
export function VehicleDecal({ decal, x = 0, y = 0, size = 40 }: {
  decal: Decal; x?: number; y?: number; size?: number
}) {
  if (decal === 'none') return null
  return <g data-decal={decal} transform={`translate(${x} ${y}) scale(${size / 40})`}
    stroke="#49332f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="#fff8da">
    {decal === 'flower' && <>
      <path d="M-7-8C-10-22 10-22 7-8C19-15 24 3 10 4C22 13 5 24 0 11C-5 24-22 13-10 4C-24 3-19-15-7-8Z" fill="#ff889d"/>
      <circle r="7" fill="#ffd251"/>
      <path d="M-3-2L-1-4" stroke="#fff9cb"/>
    </>}
    {decal === 'star' && <>
      <path d="M0-18L6-6L19-4L9 5L11 17L0 11L-11 17L-9 5L-19-4L-6-6Z" fill="#ffca39"/>
      <path d="M-9-2L-3-3L0-9" stroke="#fff9cb" fill="none"/>
    </>}
    {decal === 'stripes' && <>
      <path d="M-19 13L-8-13H19L8 13Z"/>
      <path d="M-14 10L-6-10H0L-8 10Z" fill="#f45a59" stroke="none"/>
      <path d="M-4 10L4-10H14L6 10Z" fill="#187e83" stroke="none"/>
    </>}
    {decal === 'paw' && <>
      <circle r="18.5"/>
      <g fill="#663e36" stroke="none">
        <ellipse cx="-11" cy="-4" rx="3.5" ry="4.5"/>
        <ellipse cx="-4" cy="-10" rx="3.5" ry="4.5"/>
        <ellipse cx="5" cy="-10" rx="3.5" ry="4.5"/>
        <ellipse cx="12" cy="-4" rx="3" ry="4.5"/>
        <path d="M-10 6Q0-10 10 6Q14 15 0 12Q-14 15-10 6"/>
      </g>
    </>}
  </g>
}
