import { SmallPlayArt } from './SmallPlayArt'
import '../toy-shop.css'

export default function PortableToyPlay({ toy, plays }: { toy: ToyItem | 'jack'; plays: number }) {
  return <span className="toy-picture world-portable-toy" data-playing="true" key={plays}>
    {toy === 'jack' ? <ToySecretArt secret="jack" open={plays % 4 === 3} turns={plays % 4} />
      : <ToyItemArt toy={toy} step={plays % 2} played />}
  </span>
}

export const FLAGS = ['#dfa5a4', '#e3bf80', '#a9bea4', '#adbed0', '#bca9c6']
export function Illustration({ kind }: { kind: 'bear' | 'star' | 'bunny' }) {
  return <g stroke="#896f67" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><SmallPlayArt kind={kind} /></g>
}

export type ToyItem = 'teddy' | 'duck' | 'robot' | 'rocket' | 'plane'

export function ToyItemArt({ toy, step = 0, played = false }: { toy: ToyItem; step?: number; played?: boolean }) {
  return <svg viewBox="-48 -48 96 96" aria-hidden="true">
    <ellipse className="toy-ground-shadow" cy="35" rx="34" ry="7" fill="#99796a" opacity=".18" />
    <g strokeLinecap="round" strokeLinejoin="round">
      {toy === 'teddy' && <g transform="translate(0 -2) scale(1.47)">
        <ellipse cy="18" rx="14.7" ry="10" fill="#c89a76" stroke="#8e7061" strokeWidth="1.7" />
        <g className="toy-bear-head"><Illustration kind="bear" /></g>
        <path className="toy-bear-paw toy-bear-paw-left" d="M-14 13q-13 0-12 8 1 5 6 5 9-3 11-10Z" fill="#d0a17d" stroke="#957565" strokeWidth="1.45" />
        <path className="toy-bear-paw toy-bear-paw-right" d="M14 13q13 0 12 8-1 5-6 5-9-3-11-10Z" fill="#d0a17d" stroke="#957565" strokeWidth="1.45" />
        <path d="m-9 18 9 4 8-4 2 9-10-3-10 3Z" fill="#dda9a4" stroke="#ac7c83" strokeWidth="1.3" />
        {played && <path className="toy-hug-heart" d="M15-14q-10-7-2-11 4-1 5 3 4-7 8-3 6 6-11 11Z" fill="#e7a9ad" stroke="#ac8793" strokeWidth="1.2" />}
      </g>}
      {toy === 'duck' && <g className="toy-duck">
        <path d="M-29 9q-1-9-8-14 13 3 19 10l13-2V-8q3-18 16-17 17 3 17 18 0 6-6 10l-4 7q-4 23-29 21-16-1-18-22Z"
          fill="#eac47f" stroke="#af8b63" strokeWidth="2.7" />
        <path className="toy-duck-wing" d="M-19 14q12-2 24 2-2 14-17 11-8-1-7-13Z" fill="#d9a765" stroke="#bc945f" strokeWidth="1.9" />
        <circle cx="18" cy="-10" r="2.3" fill="#735b50" /><ellipse cx="18" cy="-2" rx="3.8" ry="2.5" fill="#e5a48d" />
        <path d="M25-9q10-3 16 3-4 6-17 6Z" fill="#dca36d" stroke="#af825e" strokeWidth="2" />
        <path className="toy-duck-beak" d="M24-1h15q-5 7-15 5Z" fill="#e7ad70" stroke="#af825e" strokeWidth="1.6" />
      </g>}
      {toy === 'robot' && <g data-powered={step === 1}>
        <path className="toy-robot-leg" d="M-16 24l-6 11h13" fill="none" stroke="#879f97" strokeWidth="6.5" />
        <path className="toy-robot-leg toy-robot-leg-right" d="M15 24l8 11H9" fill="none" stroke="#879f97" strokeWidth="6.5" />
        <path className="toy-robot-arm" d="M-24 11-34 24" stroke="#879f97" strokeWidth="6.3" />
        <path className="toy-robot-arm toy-robot-arm-right" d="M23 11l11 13" stroke="#879f97" strokeWidth="6.3" />
        <rect x="-22" y="-12" width="44" height="39" rx="9" fill="#a1bbb0" stroke="#7f9d94" strokeWidth="2.6" />
        <g className="toy-robot-head">
          <path d="M-9-29v-13m18 13v-13" stroke="#8d978b" strokeWidth="3.3" />
          <circle className="toy-robot-lamp" cx="-9" cy="-42" r="4.2" fill="#d7b486" stroke="#a78c77" strokeWidth="1.6" />
          <circle className="toy-robot-lamp" cx="9" cy="-42" r="4.2" fill="#d7b486" stroke="#a78c77" strokeWidth="1.6" />
          <rect x="-29" y="-32" width="58" height="38" rx="11" fill="#b2c8b9" stroke="#819c92" strokeWidth="2.8" />
          <rect x="-22" y="-24" width="44" height="22" rx="8" fill={step ? '#e6dfaa' : '#d9dbb5'} stroke="#8ca699" strokeWidth="1.6" />
          <path d={step ? 'M-13-13q4-6 8 0m10 0q4-6 8 0' : 'M-11-12h.1m22 0h.1'} fill="none" stroke="#6b8273" strokeWidth="3.1" />
        </g>
        <rect x="-14" y="12" width="28" height="9" rx="3" fill="#e7b5ac" stroke="#aa8e86" strokeWidth="1.5" />
        <circle className="toy-robot-lamp" cy="16" r="3.5" fill={step ? '#ffe391' : '#f1dac0'} />
      </g>}
      {toy === 'rocket' && <><g className="toy-rocket">
        <path d="M-15 7q-12 5-18 23l22-6M15 7q12 5 18 23l-22-6" fill="#bb91ae" stroke="#977890" strokeWidth="2.6" />
        <path d="M-17 22q-8-30 17-61 25 31 17 61Z" fill="#ead0b1" stroke="#a6867a" strokeWidth="2.7" />
        <path d="M-13-19 0-39l13 20q-12 6-26 0Z" fill="#cb9aac" stroke="#a37d97" strokeWidth="2.3" />
        <circle cy="-4" r="10.7" fill="#b6cdc7" stroke="#9d889a" strokeWidth="3" />
        <path d="m-5-2 7-7m-5 12 7-7M-15 18h30" stroke="#fff0d6" strokeWidth="2.8" />
        {played && <path className="toy-rocket-flame" d="M-11 23q-7 12 11 22 18-10 11-22Z" fill="#edc585" stroke="#c39b6d" strokeWidth="2" />}
      </g>
      {played && <g className="toy-rocket-smoke" fill="#f9e7c6" stroke="#d9b897" strokeWidth="1.3">
        <circle cx="-18" cy="31" r="7" /><circle cy="33" r="9" /><circle cx="17" cy="32" r="6.5" />
      </g>}</>}
      {toy === 'plane' && <g className="toy-plane">
        <path d="M1-48v30" stroke="#a48879" strokeWidth="2.6" />
        <path d="M-31 1q6-13 19-9l12 6 18-8 11 1-8 10q21 2 18 12-2 8-23 8H-8q-18 0-23-9Z"
          fill="#acc3be" stroke="#88a6a0" strokeWidth="2.5" />
        <path d="M-15 5Q-12-21 2-19L13 6Zm4 8 22 20 14-4-12-15Z" fill="#d8a4ad" stroke="#a38091" strokeWidth="2.3" />
        <g className="toy-plane-propeller"><path d="M32-7 38 29" stroke="#c0a0b8" strokeWidth="4.8" /></g>
        <circle cx="35" cy="11" r="5" fill="#e5c58e" stroke="#a88e78" strokeWidth="1.7" />
      </g>}
    </g>
  </svg>
}

export function ToySecretArt({ secret, open, turns }: { secret: 'jack' | 'curtain'; open: boolean; turns: number }) {
  return <svg viewBox="-48 -48 96 96" aria-hidden="true">
    <g strokeLinecap="round" strokeLinejoin="round">
      {secret === 'curtain' && <>
        <path d="M8-48V8" stroke="#dfc39b" strokeWidth="4.2" />
        <path d="M8-3q-15 9-13 23 2 13 13 16 10-3 12-16Q22 5 8-3Z"
          fill="none" stroke="#e7bd85" strokeWidth="5.6" />
        <path d="M-5 18q1-12 10-16" fill="none" stroke="#f8dfb3" strokeWidth="2.1" />
      </>}
      {secret === 'jack' && <g data-jack-turns={turns} data-jack-open={open}>
        <ellipse cx="-4" cy="44" rx="41" ry="7" fill="#795f68" opacity=".18" />
        <path d="M-36 13 31 13 38 3h-67Z" fill="#795f7c" stroke="#957a9c" strokeWidth="2" />
        {open && <>
          <path className="toy-jack-lid" d="m-34 6 5-23 63-23-6 22Z" fill="#d6b7cb" stroke="#9f829d" strokeWidth="2.4" />
          <g className="toy-jack-spring">
            <path d="M-14 15q35-4 30-8-5-4-31-2Q25 1 15-4-1-8-18-6q48-5 32-11-12-3-31-1 40-6 28-11"
              fill="none" stroke="#896e86" strokeWidth="3.2" />
            <path d="M-11 13q25-4 24-6m-24-5q28-4 23-7m-24-2q27-4 21-8" fill="none" stroke="#edcfd4" strokeWidth="1.3" />
            <g transform="translate(-4 -46)">
              <g className="toy-jack-bunny">
                <path d="M-17 11Q-17 1 0 0t18 11q3 10-18 10T-17 11Z" fill="#e7beac" stroke="#ab7f86" strokeWidth="1.9" />
                <ellipse cx="-17" cy="11" rx="6" ry="4.5" fill="#f3d4ba" stroke="#ab7f86" strokeWidth="1.5" />
                <ellipse cx="17" cy="10" rx="6" ry="4.5" fill="#f3d4ba" stroke="#ab7f86" strokeWidth="1.5" />
                <g transform="scale(1.15)"><Illustration kind="bunny" /></g>
                <path d="M-12 12 0 15l11-3-3 10L0 18l-8 4Z" fill="#9bbcaf" stroke="#779b8e" strokeWidth="1.5" />
              </g>
            </g>
          </g>
          {[-63, -49, -35, -22, -10, 10, 25, 38, 52, 63].map((x, index) => <g key={x} transform={`translate(${x} ${-42 - index % 4 * 12})`}>
            <path className="toy-jack-confetti" style={{ animationDelay: `${index % 5 * 35}ms` }}
              d={index % 2 ? 'M-3-3 3-5 4 2-2 4Z' : 'M-5 0h10M0-5v10'}
              fill={FLAGS[index % FLAGS.length]} stroke={FLAGS[index % FLAGS.length]} strokeWidth="2.9" />
          </g>)}
        </>}
        <path d="M-36 13h61v31h-61Z" fill="#b89dbf" stroke="#9a819d" strokeWidth="2.5" />
        <path d="M25 13l10-9v31l-10 9Z" fill="#a688ac" stroke="#977b9b" strokeWidth="2" />
        {!open && <path className="toy-jack-closed-lid" d="m-38 8 13-10h65L31 13Z" fill="#e4c2d3" stroke="#9f829d" strokeWidth="2.2" />}
        <path d="M-31 18h51v21h-51Z" fill="#c9a9cf" stroke="#a284a9" strokeWidth="1.4" />
        {[0, 1, 2].map(index => <circle key={index} cx={-23 + index * 17} cy="28" r="4.2"
          fill={open || index < turns ? '#f7dc90' : '#ae8eab'} stroke="#9d7e99" strokeWidth="1.4" />)}
        <g transform={`rotate(${open ? 48 : [0, 95, 190][turns]} 35 24)`}>
          <path d="M32 24h9v-10h6" fill="none" stroke="#9c796e" strokeWidth="3.8" />
          <circle cx="46" cy="14" r="4" fill="#edc089" stroke="#a88972" strokeWidth="1.5" />
        </g>
      </g>}
    </g>
  </svg>
}
