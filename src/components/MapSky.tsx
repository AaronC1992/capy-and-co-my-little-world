import { memo, useState } from 'react'
import type { CSSProperties } from 'react'
import { MapCloud } from './NeighborhoodArt'
import './map-sky.css'

const Stars = memo(function Stars() {
  // Stable positions keep the constellations still while the village turns.
  return <div className="map-stars">
    {Array.from({ length: 48 }, (_, i) => <i key={i} style={{
      left: (i * 37.4 + 1) % 100 + '%', top: (i * i * 3.7 + 11) % 31 + '%',
      width: i % 4 ? 3 + i % 3 : 11 + i % 7, animationDelay: -(i % 7) * .48 + 's',
    }} />)}
  </div>
})

const Sun = memo(function Sun() {
  return <svg className="map-sun" viewBox="0 0 128 128" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <radialGradient id="sunshine" cx=".4" cy=".28" r=".75">
        <stop stopColor="#fff9ad" /><stop offset=".62" stopColor="#ffdc5c" /><stop offset="1" stopColor="#ff9c3d" />
      </radialGradient>
    </defs>
    <g className="map-rays" stroke="#ef8930" strokeWidth="2">
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30} 64 64)`}>
        <path d="M54 24Q55 12 61 4Q64 0 67 4Q73 13 74 24Z" fill={i % 2 ? '#ffb648' : '#ffda44'} />
        <path d="M61 15 64 9" stroke="#fff4b7" strokeWidth="3" />
      </g>)}
    </g>
    <circle cx="64" cy="64" r="44" fill="url(#sunshine)" stroke="#ed8735" strokeWidth="3" />
    <path d="M32 48Q41 30 60 28" stroke="#fff9c2" strokeWidth="5" />
    <g className="map-sun-face">
      <path d="M44 59v4m40-4v4" stroke="#663629" strokeWidth="8" />
      <path d="M43 58h.5m39.5 0h.5" stroke="#fffae5" strokeWidth="2.8" />
      <path d="M33 73h9m44 0h9" stroke="#ff8b65" strokeWidth="10" />
      <ellipse cx="64" cy="76" rx="17" ry="13" fill="#ffed99" />
      <path d="M57 71q0-5 7-5t7 5q-7 10-14 0Z" fill="#7f462d" />
      <path d="M64 74v4m-10 0q5 6 10 0 5 6 10 0" stroke="#71382a" strokeWidth="3.5" />
    </g>
  </svg>
})

const Moon = memo(function Moon() {
  return <svg className="map-moon" viewBox="0 0 128 128" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <linearGradient id="moonbeam" x2=".3" y2="1">
        <stop stopColor="#ffffed" /><stop offset=".65" stopColor="#fff5a6" /><stop offset="1" stopColor="#ffcd65" />
      </linearGradient>
    </defs>
    <path d="M61 8A56 56 0 1 0 120 82Q85 100 60 62 42 38 61 8Z" fill="url(#moonbeam)" stroke="#f4b758" strokeWidth="3.2" />
    <path d="M17 61q1-25 24-38" stroke="#fff" strokeWidth="6" />
    <circle cx="27" cy="85" r="6" fill="#f8cb72" /><circle cx="39" cy="96" r="3" fill="#f8cb72" />
    <g className="moon-sleeper" stroke="#663b3c" strokeWidth="3">
      <path d="M48 57Q32 39 49 38l10 9m35 4q14-13 16 0l-7 10" fill="#c77748" />
      <path d="M42 68Q42 36 74 37q30-1 30 32 0 22-32 22Q41 91 42 68Z" fill="#e7a467" />
      <path d="M44 46Q47 16 88 17q19 1 22 12-13-4-17 16Z" fill="#8581d5" stroke="#503f83" />
      <path d="M65 23q9 1 12 10m6-11 3 5" stroke="#bdb9ff" strokeWidth="4" />
      <path d="M41 46q14-19 55-6l-2 10q-31-10-49 5Z" fill="#e0e4ff" stroke="#544782" />
      <circle cx="111" cy="32" r="8" fill="#fff0b2" />
      <ellipse cx="73" cy="74" rx="17" ry="12" fill="#ffcf97" stroke="none" />
      <path d="M53 59q5 7 11 0m18 0q6 7 11 0m-29 16q4 6 9 0 5 6 9 0m-9 0v-5" />
      <path d="M70 68h6" strokeWidth="6" />
      <path d="M50 70h4m38 0h4" stroke="#f18472" strokeWidth="6" />
      <path d="M42 92q0-13 10-13t11 13m21 0q0-13 10-13t10 13" fill="#e7a467" />
    </g>
    <path d="M32 86q45 12 88-4c-19 45-69 44-92 16" fill="url(#moonbeam)" stroke="#f4b758" strokeWidth="3" />
    <path d="m97 92 6 9 11 1-8 8 2 11-11-5-9 5 1-11-8-8 11-1Z" stroke="#f4b758" strokeWidth="2.5" fill="#ffffbd" />
    <path d="M27 25q9-2 10-13 1 11 10 13-9 2-10 13-2-11-10-13Z" fill="#fffdea" />
  </svg>
})

export function MapSky({ night, onChangeTime }: { night: boolean; onChangeTime: () => void }) {
  const [played, setPlayed] = useState(false)
  return <>
    <div className="globe-sky" aria-hidden="true">
      <Stars />
      <MapCloud className="globe-sky-cloud globe-sky-cloud-left" />
      <MapCloud className="globe-sky-cloud globe-sky-cloud-right" />
      <MapCloud className="globe-sky-cloud globe-sky-cloud-distant" />
    </div>
    <button className="map-orb" type="button" data-played={played}
      aria-label={night ? 'Moon, wake up the sun' : 'Sun, switch to night'}
      onClick={() => { setPlayed(true); onChangeTime() }}>
      <span aria-hidden="true">
        <Sun /><Moon />
        {played && <span className="sky-sparks" key={String(night)}>
          {Array.from({ length: 9 }, (_, i) => <i key={i} style={{ '--ray': `${i * 40}deg` } as CSSProperties} />)}
        </span>}
      </span>
    </button>
  </>
}
