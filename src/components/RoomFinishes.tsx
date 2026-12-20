import { useId } from 'react'
import type { RoomDecor } from '../game/worldDecor'

export const PAINT_COLORS = { original: '#f8eee3', sage: '#cbdaba', rose: '#edc4c6', sky: '#c4dce6', butter: '#f6e6a8' }
export const FLOOR_COLORS = { original: '#dbcab9', oak: '#d7a677', checker: '#e3c3a6', cork: '#c58d62', lilac: '#bdb1cf' }

export function WallFinish({ decor, originalPaint, height, striped = false }: {
  decor?: RoomDecor; originalPaint: string; height: number; striped?: boolean
}) {
  const pattern = useId()
  if (!decor || (decor.paint === 'original' && decor.wallpaper === 'original')) return null
  const paper = decor.wallpaper === 'original' ? (striped ? 'stripes' : 'plain') : decor.wallpaper

  return <g data-wall-paint={decor.paint} data-wallpaper={decor.wallpaper}>
    <defs><pattern id={pattern} width="52" height="48" patternUnits="userSpaceOnUse">
      {paper === 'stripes' && <rect width="26" height="48" fill="#fff9ed" opacity=".34" />}
      {paper === 'dots' && <path d="M13 12h.1m26 24h.1" stroke="#fffaf0" strokeWidth="8" strokeLinecap="round" opacity=".7" />}
      {paper === 'flowers' && [[13, 12], [39, 36]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>
        <path d="M-5 0h10M0-5V5" stroke="#fffaf0" strokeWidth="6" strokeLinecap="round" />
        <circle r="2.3" fill="#d9a561" />
      </g>)}
    </pattern></defs>
    <rect width="1520" height={height} fill={decor.paint === 'original' ? originalPaint : PAINT_COLORS[decor.paint]} />
    {paper !== 'plain' && <rect width="1520" height={height} fill={`url(#${pattern})`} />}
  </g>
}

export function FloorFinish({ decor, top = 413 }: { decor?: RoomDecor; top?: number }) {
  const pattern = useId()
  if (!decor || decor.floor === 'original') return null
  const { floor } = decor
  return <g data-flooring={floor}>
    <defs><pattern id={pattern} width="144" height="48" patternUnits="userSpaceOnUse" y={top}>
      {floor === 'checker' ? <path d="M0 0h36v24H0Zm72 0h36v24H72ZM36 24h36v24H36Zm72 0h36v24h-36Z" fill="#fff4e6" opacity=".67" />
        : floor === 'cork' ? <path d="M16 8h1m35 28h2m31-18h2m43 18h1m-98-19h1m65 22h1" stroke="#794c38" strokeWidth="3" strokeLinecap="round" opacity=".35" />
          : <path d="M0 0h144M0 24h144M45 0v24m62 0v24M9 13h22m54 23h16m17-23h12" fill="none" stroke="#69546a" strokeWidth="1.3" opacity=".27" />}
    </pattern></defs>
    <rect y={top} width="1520" height={520 - top} fill={FLOOR_COLORS[floor]} />
    <rect y={top} width="1520" height={520 - top} fill={`url(#${pattern})`} />
    <path d={`M0 ${top}h1520`} stroke="#786254" strokeWidth="3" opacity=".4" />
  </g>
}
