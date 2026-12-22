import { SmallPlayArt } from './SmallPlayArt'
import '../toy-shop.css'

export default function PortableToyPlay({ toy, plays }: { toy: ToyItem | 'jack'; plays: number }) {
  return <span className="toy-picture world-portable-toy" data-playing="true" key={plays}>
    {toy === 'jack' ? <ToySecretArt secret="jack" open={plays % 4 === 3} turns={plays % 4} />
      : <ToyItemArt toy={toy} step={plays % 2} played />}
  </span>
}

export const FLAGS = ['#ef6560', '#ffbd39', '#47ba9f', '#64b6dc', '#ab80c9']
export function Illustration({ kind }: { kind: 'bear' | 'star' | 'bunny' }) {
  return <g stroke="#49332f" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
    {kind === 'bear' ? <>
      {[-12,12].map(x => <g key={x}>
        <circle cx={x} cy="-9" r="8" fill="#d9874b" />
        <circle cx={x} cy="-9" r="4.7" fill="#f6ac7a" strokeWidth="1" />
      </g>)}
      <path d="M-18 4q0-17 18-17t18 17Q20 20 0 20T-18 4Z" fill="#e69d5b" />
      <path d="M-12-5Q-7-12 5-10" stroke="#ffca81" strokeWidth="2.4" fill="none" />
      <path d="M0-11v12" stroke="#9c562f" strokeDasharray="1 2" strokeWidth="1"/>
      <path d="M-7 1h.1m14 0h.1" strokeWidth="3.6"/>
      <path d="M-12 6h2m20 0h2" stroke="#ec7b67" strokeWidth="3" />
      <ellipse cy="10" rx="9" ry="6.4" fill="#ffdfa2" strokeWidth="1"/>
      <path d="M-2 8h4l-2 2Z" fill="#49332f" />
      <path d="M0 10v2m-4 0q2 2 4 0 2 2 4 0" fill="none" strokeWidth=".95" />
    </> : <>
      <SmallPlayArt kind={kind} tone={kind === 'star' ? '#ffcb3e' : '#fff5db'} />
      {kind === 'star'
        ? <path d="M-14-4l10-1L0-15" fill="none" stroke="#fff2a8" strokeWidth="3.5" />
        : <path d="M-10-22l2 11m18-11L8-11" stroke="#fa988a" strokeWidth="4" />}
    </>}
  </g>
}

export type ToyItem = 'teddy' | 'duck' | 'robot' | 'rocket' | 'plane'

export function ToyItemArt({ toy, step = 0, played = false }: { toy: ToyItem; step?: number; played?: boolean }) {
  const base = toy === 'duck' ? 24 : toy === 'robot' ? 31 : 35
  return <svg viewBox="-48 -48 96 96" aria-hidden="true">
    <ellipse className="toy-ground-shadow" cy={base} rx="32" ry="5" fill="#693d35" opacity=".18" />
    <g strokeLinecap="round" strokeLinejoin="round" transform={toy === 'duck' ? 'translate(0 -8)' : undefined}>
      {toy === 'teddy' && <g transform="translate(0 -2) scale(1.47)">
        <ellipse cy="18" rx="14.7" ry="10" fill="#bd6f3d" stroke="#49332f" strokeWidth="1.7" />
        <g className="toy-bear-head"><Illustration kind="bear" /></g>
        <path className="toy-bear-paw toy-bear-paw-left" d="M-14 13q-13 0-12 8 1 5 6 5 9-3 11-10Z" fill="#df9053" stroke="#49332f" strokeWidth="1.45" />
        <path className="toy-bear-paw toy-bear-paw-right" d="M14 13q13 0 12 8-1 5-6 5-9-3-11-10Z" fill="#df9053" stroke="#49332f" strokeWidth="1.45" />
        <path d="m-9 18 9 4 8-4 2 9-10-3-10 3Z" fill="#42b6a0" stroke="#49332f" strokeWidth="1.3" />
        <circle cy="22" r="3.1" fill="#ffce50" stroke="#49332f" strokeWidth="1"/>
        {played && <path className="toy-hug-heart" d="M15-14q-10-7-2-11 4-1 5 3 4-7 8-3 6 6-11 11Z" fill="#e84f71" stroke="#8e364d" strokeWidth="1.2" />}
      </g>}
      {toy === 'duck' && <g className="toy-duck">
        <path d="M-29 9q-1-9-8-14 13 3 19 10l13-2V-8q3-18 16-17 17 3 17 18 0 6-6 10l-4 7q-4 23-29 21-16-1-18-22Z"
          fill="#ffcf3f" stroke="#49332f" strokeWidth="2.7" />
        <path d="M0-11q3-11 13-10M-25 10l7 1" stroke="#fff7b4" strokeWidth="3.4" fill="none" />
        <path d="M-23 22q13 12 29 0" stroke="#eb8f28" strokeWidth="3" fill="none" />
        <path className="toy-duck-wing" d="M-19 14q12-2 24 2-2 14-17 11-8-1-7-13Z" fill="#ffac27" stroke="#ac5825" strokeWidth="1.9" />
        <circle cx="18" cy="-10" r="2.3" fill="#49332f" /><ellipse cx="18" cy="-2" rx="3.8" ry="2.5" fill="#ff9477" />
        <path d="M25-9q10-3 16 3-4 6-17 6Z" fill="#ff8433" stroke="#49332f" strokeWidth="2" />
        <path className="toy-duck-beak" d="M24-1h15q-5 7-15 5Z" fill="#f26437" stroke="#49332f" strokeWidth="1.6" />
      </g>}
      {toy === 'robot' && <g data-powered={step === 1}>
        <path className="toy-robot-leg" d="M-16 22l-6 9h13" fill="none" stroke="#276361" strokeWidth="6.5" />
        <path className="toy-robot-leg toy-robot-leg-right" d="M15 22l8 9H9" fill="none" stroke="#276361" strokeWidth="6.5" />
        <path className="toy-robot-arm" d="M-24 11-34 24" stroke="#276361" strokeWidth="6.3" />
        <path className="toy-robot-arm toy-robot-arm-right" d="M23 11l11 13" stroke="#276361" strokeWidth="6.3" />
        <rect x="-22" y="-12" width="44" height="39" rx="9" fill="#2ea49a" stroke="#49332f" strokeWidth="2.6" />
        <g className="toy-robot-head">
          <rect x="-33" y="-21" width="66" height="17" rx="5" fill="#ffb239" stroke="#49332f" strokeWidth="2"/>
          <path d="M-9-29v-13m18 13v-13" stroke="#61403b" strokeWidth="3.3" />
          <circle className="toy-robot-lamp" cx="-9" cy="-42" r="4.2" fill="#f87554" stroke="#633b2e" strokeWidth="1.6" />
          <circle className="toy-robot-lamp" cx="9" cy="-42" r="4.2" fill="#f87554" stroke="#633b2e" strokeWidth="1.6" />
          <rect x="-29" y="-32" width="58" height="38" rx="11" fill="#56d6bd" stroke="#49332f" strokeWidth="2.8" />
          <path d="M-21-27h23" stroke="#c3ffe2" strokeWidth="3"/>
          <rect x="-22" y="-24" width="44" height="22" rx="8" fill={step ? '#ffdf72' : '#fff5d2'} stroke="#265b5d" strokeWidth="1.6" />
          <path d={step ? 'M-13-13q4-6 8 0m10 0q4-6 8 0' : 'M-11-12h.1m22 0h.1'} fill="none" stroke="#49332f" strokeWidth="3.1" />
          <path d="M-4-11q4 5 8 0" stroke="#453033" strokeWidth="2" fill="none"/>
          <path d="M-18-9h2m32 0h2" stroke="#ff9680" strokeWidth="3"/>
        </g>
        <rect x="-14" y="12" width="28" height="9" rx="3" fill="#ed6954" stroke="#5a3836" strokeWidth="1.5" />
        <circle className="toy-robot-lamp" cy="16" r="3.5" fill={step ? '#fff078' : '#ffce5c'} />
      </g>}
      {toy === 'rocket' && <><g className="toy-rocket">
        <path d="M-15 7q-12 5-18 23l22-6M15 7q12 5 18 23l-22-6" fill="#299a93" stroke="#49332f" strokeWidth="2.6" />
        <path d="M-17 22q-8-30 17-61 25 31 17 61Z" fill="#fff2cf" stroke="#49332f" strokeWidth="2.7" />
        <path d="M-13-19 0-39l13 20q-12 6-26 0Z" fill="#f15f54" stroke="#49332f" strokeWidth="2.3" />
        <path d="M10-15Q17-1 12 21" fill="none" stroke="#f7c587" strokeWidth="5"/>
        <path d="M-16 16h32" fill="none" stroke="#f0674a" strokeWidth="5"/>
        <circle cy="-4" r="10.7" fill="#67d4ef" stroke="#305168" strokeWidth="3" />
        <path d="m-5-2 7-7m-5 12 7-7M-15 18h30" stroke="#fff0d6" strokeWidth="2.8" />
        {played && <path className="toy-rocket-flame" d="M-11 23q-7 12 11 22 18-10 11-22Z" fill="#ffb528" stroke="#ee6130" strokeWidth="2" />}
      </g>
      {played && <g className="toy-rocket-smoke" fill="#f9e7c6" stroke="#bc8255" strokeWidth="1.3">
        <circle cx="-18" cy="31" r="7" /><circle cy="33" r="9" /><circle cx="17" cy="32" r="6.5" />
      </g>}</>}
      {toy === 'plane' && <g className="toy-plane">
        <path d="M1-48v30" stroke="#926946" strokeWidth="2.6" />
        <path d="M-31 1q6-13 19-9l12 6 18-8 11 1-8 10q21 2 18 12-2 8-23 8H-8q-18 0-23-9Z"
          fill="#51b8df" stroke="#49332f" strokeWidth="2.5" />
        <path d="M-15 5Q-12-21 2-19L13 6Zm4 8 22 20 14-4-12-15Z" fill="#ef6956" stroke="#49332f" strokeWidth="2.3" />
        <path d="M-11 0h20M1 19l15-2" stroke="#ffda5f" strokeWidth="3"/>
        <path d="M-18-3q-7 1-8 7" stroke="#e2f8ff" fill="none" strokeWidth="3"/>
        <circle cx="22" cy="10" r="4.7" fill="#fff7d9" stroke="#49332f" strokeWidth="1.5"/>
        <g className="toy-plane-propeller"><path d="M32-7 38 29" stroke="#66443f" strokeWidth="4.8" /></g>
        <circle cx="35" cy="11" r="5" fill="#ffbe3b" stroke="#49332f" strokeWidth="1.7" />
      </g>}
    </g>
  </svg>
}

export function ToySecretArt({ secret, open, turns }: { secret: 'jack' | 'curtain'; open: boolean; turns: number }) {
  return <svg viewBox="-48 -48 96 96" aria-hidden="true">
    <g strokeLinecap="round" strokeLinejoin="round">
      {secret === 'curtain' && <>
        <path d="M8-48V3M8-3q-15 9-13 23 2 13 13 16 10-3 12-16Q22 5 8-3Z" stroke="#553829" strokeWidth="9" fill="none" />
        <path d="M8-48V8" stroke="#ffd36a" strokeWidth="4.2" />
        <path d="M8-3q-15 9-13 23 2 13 13 16 10-3 12-16Q22 5 8-3Z"
          fill="none" stroke="#ffc653" strokeWidth="5.6" />
        <rect x="2" y="-10" width="12" height="11" rx="3" stroke="#49332f" fill="#ffb133" strokeWidth="1.8"/>
        <path d="M-5 18q1-12 10-16" fill="none" stroke="#fff3be" strokeWidth="2.1" />
      </>}
      {secret === 'jack' && <g data-jack-turns={turns} data-jack-open={open}>
        <ellipse cx="-4" cy="44" rx="41" ry="7" fill="#795f68" opacity=".18" />
        <path d="M-36 13 31 13 38 3h-67Z" fill="#795f7c" stroke="#957a9c" strokeWidth="2" />
        {open && <>
          <path className="toy-jack-lid" d="m-34 6 5-23 63-23-6 22Z" fill="#ee735c" stroke="#49332f" strokeWidth="2.4" />
          <g className="toy-jack-spring">
            <path d="M-14 15q35-4 30-8-5-4-31-2Q25 1 15-4-1-8-18-6q48-5 32-11-12-3-31-1 40-6 28-11"
              fill="none" stroke="#574061" strokeWidth="3.2" />
            <path d="M-11 13q25-4 24-6m-24-5q28-4 23-7m-24-2q27-4 21-8" fill="none" stroke="#ffe7c3" strokeWidth="1.3" />
            <g transform="translate(-4 -46)">
              <g className="toy-jack-bunny">
                <path d="M-17 11Q-17 1 0 0t18 11q3 10-18 10T-17 11Z" fill="#fff2d6" stroke="#62382d" strokeWidth="1.9" />
                <ellipse cx="-17" cy="11" rx="6" ry="4.5" fill="#fff6df" stroke="#62382d" strokeWidth="1.5" />
                <ellipse cx="17" cy="10" rx="6" ry="4.5" fill="#fff6df" stroke="#62382d" strokeWidth="1.5" />
                <g transform="scale(1.15)"><Illustration kind="bunny" /></g>
                <path d="M-12 12 0 15l11-3-3 10L0 18l-8 4Z" fill="#35af9d" stroke="#304c45" strokeWidth="1.5" />
              </g>
            </g>
          </g>
          {[-63, -49, -35, -22, -10, 10, 25, 38, 52, 63].map((x, index) => <g key={x} transform={`translate(${x} ${-42 - index % 4 * 12})`}>
            <path className="toy-jack-confetti" style={{ animationDelay: `${index % 5 * 35}ms` }}
              d={index % 2 ? 'M-3-3 3-5 4 2-2 4Z' : 'M-5 0h10M0-5v10'}
              fill={FLAGS[index % FLAGS.length]} stroke={FLAGS[index % FLAGS.length]} strokeWidth="2.9" />
          </g>)}
        </>}
        <path d="M-36 13h61v31h-61Z" fill="#ef705b" stroke="#49332f" strokeWidth="2.5" />
        <path d="M25 13l10-9v31l-10 9Z" fill="#b74654" stroke="#49332f" strokeWidth="2" />
        {!open && <path className="toy-jack-closed-lid" d="m-38 8 13-10h65L31 13Z" fill="#ffb839" stroke="#49332f" strokeWidth="2.2" />}
        <path d="M-31 18h51v21h-51Z" fill="#277f80" stroke="#753e33" strokeWidth="1.4" />
        <path d="M-33 14v27m55-27v27" fill="none" stroke="#ffd26a" strokeWidth="3" />
        <path d="M-26 20h42" stroke="#77d9bc" strokeWidth="1.8"/>
        {[0, 1, 2].map(index => <circle key={index} cx={-23 + index * 17} cy="28" r="4.2"
          fill={open || index < turns ? '#fff98a' : '#459599'} stroke="#503636" strokeWidth="1.4" />)}
        <g transform={`rotate(${open ? 48 : [0, 95, 190][turns]} 35 24)`}>
          <path d="M32 24h9v-10h6" fill="none" stroke="#694136" strokeWidth="3.8" />
          <circle cx="46" cy="14" r="4" fill="#ffcb48" stroke="#49332f" strokeWidth="1.5" />
        </g>
      </g>}
    </g>
  </svg>
}
