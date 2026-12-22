import { useId } from 'react'

function Fir({ x, y, size }: { x: number; y: number; size: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="1" cy="0" rx="14" ry="3.1" fill="#688268" opacity=".25" />
    <path d="M-2.3 0-2.9-18h5.1L2.8 0Q.2 1.7-2.3 0Z" fill="#ae8968" stroke="#61412e" strokeWidth="1.1" />
    <path d="M-2-1l1-8" fill="none" stroke="#d1a982" strokeWidth="1.2" />
    <path d="M-1-33q5 9 9 13l-3-.1q6 8 11 13-4 2-8 .2l1.3 2Q4-3-1-5q-5 2-10 0l.9-2q-3.3 1.9-6.4 1 4.5-4.7 10.1-14l-3.5 1q5.4-6.9 8.9-14Z"
      fill="#217861" stroke="#345444" strokeWidth="1.2" />
    <path d="M-1-36q3.2 7.4 8.3 12.3l-2.4-.3 5.7 7q-3.2 2-6.1.4l.8 1.4Q.9-13.6-1-15.8q-2.5 2.3-7.3 1.2l1.3-1.8q-3.9 1.4-5.6.5l6.7-7.7-3.1.9q5.5-6 8-13.3Z"
      fill="#63b668" stroke="#356041" strokeWidth="1.1" />
    <path d="M-.9-31q-2.1 5.4-5.2 8.4m4.3 4.2q-2.4 3.3-6.7 6.5m12.3-6.1 4.1 4.4m-10.6 5q-2.1 1.6-4.8 2" fill="none" stroke="#b9e980" strokeWidth="1.15" />
    <path d="m3.4-20.9 2.3 3.2m-7.2 9.9q2.8 2 6.5 1.3" fill="none" stroke="#214a39" strokeWidth="1" />
  </g>
}

function OrchardTree() {
  return <g transform="translate(944 422)" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="1" rx="15" ry="3.2" fill="#718566" opacity=".32" />
    <path d="M-4 0q2.5-6.4 2.1-15l-4.5-5.5 2.6-1.6 4.7 5.5 3-6.7 2.2 1.3-3.4 9.3Q2-6.3 5 0 0 1.6-4 0Z" fill="#a27d62" stroke="#61412e" strokeWidth="1.25" />
    <path d="M-10-14q-9-1-8.5-7.7.2-4.3 4.8-5.5 2.2-6.8 8.7-6.4 2.7-4.6 8.9-3.6 6.1.9 7 5.9 6.6 1.5 7.3 6.7 1.8 8.4-7 10.1-1.6 5-8.2 4.4-4.7.4-6.6-2.4-4.2 2.3-6.4-1.5Z"
      fill="#489e57" stroke="#3b5d35" strokeWidth="1.2" />
    <path d="M-14-23q1.8-3.9 6-4.2 1.3-4.5 6.5-5.1 3.9-3.4 8.3.7 4 .9 5.8 4.7-3-2.4-6.4-1.2-1.5-3.2-5.5-2.6-2.5 1.2-3.7 3.6-5.3-1.2-9 4.9Z"
      fill="#a7db64" />
    <path d="M-9-17q2-2.3 4.9-1.9m6.5 4.4q3.5.6 6.4-1.7m1.2-6.5 3.9 1.4" fill="none" stroke="#356437" strokeWidth="1.05" />
    <path d="M-9-22h.1m8.4 3.8h.1m5-7.7h.1m7.8 5h.1" fill="none" stroke="#fa6646" strokeWidth="3.4" />
  </g>
}

function Cottage() {
  return <g data-train-scenery="cottage" transform="translate(864 424) scale(1 .78)" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-30 2q8-6 37-4 21-6 43-.2 6 3-2 7-40 6-76 1Z" fill="#879376" opacity=".35" />
    <path d="M-28-22 9-27 32-33l.4 29-20 7-40-2Z" fill="#fff1c4" stroke="#61412e" strokeWidth="1.3" />
    <path d="M9-24 32-33l.4 29-20 7Z" fill="#e8ad6b" />
    <path d="M-28-24-9-39 10-23Z" fill="#ffdf98" stroke="#61412e" strokeWidth="1.2" />
    <path d="m-28-23 2 21 39 3-2-23" fill="none" stroke="#ac8a6d" strokeWidth="1" />
    <path d="M-26-7q13 1 36 2m-33-13h27m-25 5h26m8 8 16-5m-17 3 17-5" fill="none" stroke="#d1ad8a" strokeWidth=".8" />
    <path d="m-33-23 23-19 24 19-4.7 2.4L-10-36l-19 15.5Z" fill="#ff794e" stroke="#61412e" strokeWidth="1.35" />
    <path d="m-10-42 26-5.4 22 16.5-24 8.1Z" fill="#da4e3d" stroke="#61412e" strokeWidth="1.35" />
    <path d="M-7-40 16-45m-15 10 20-5.4m-14 9.3 21-6m-16 10.5 22-6.9" fill="none" stroke="#ffb258" strokeWidth="1.1" />
    <path d="m2.5-40 2 2.8m7.4-5 2 2.6M9.2-33l2.5 2.8m7.7-5.6 2.4 2.6M17-28.1l2.2 2.5m7.6-5.2 2.3 2.3" fill="none" stroke="#9e3229" strokeWidth=".9" />
    <path d="M20-42v-8.5l7-2.2 3.1 2.1v10l-3 2.1Z" fill="#de7751" stroke="#61412e" strokeWidth="1.1" />
    <path d="M19-51.4 27-54l4 2.6-4 2.5Z" fill="#ebbd99" stroke="#61412e" strokeWidth=".75" />
    <path d="M23-47l6-2m-8 5 7-2.3m-3 .7v3" fill="none" stroke="#61412e" strokeWidth=".9" />
    <path d="M-23-16h10v9h-10Zm40-2.7 9-3v9l-9 3Z" fill="#39baba" stroke="#61412e" strokeWidth="1.15" />
    <path d="M-18-16v9m-4.5-4.5h9m34.9-8.4v8.9m-4.2-3 8.6-3.1" fill="none" stroke="#f0d4a3" strokeWidth="1" />
    <path d="M-23-7h10l-1.5 3.5h-7Z" fill="#95a77e" stroke="#9b7e65" strokeWidth=".85" />
    <path d="M-21-6h.1m3-.4h.1m3 .3h.1" stroke="#f9536b" strokeWidth="1.9" />
    <path d="M-7-1v-11.7a5 5 0 0 1 10 0V0Z" fill="#83a797" stroke="#61412e" strokeWidth="1.1" />
    <path d="M-4-12v9m5-5h.1m-11 8h16l2 2.8H-12Z" fill="#d5b896" stroke="#9d8067" strokeWidth=".95" />
    <path d="M-12-25v-5a2 2 0 0 1 4 0v5Z" fill="#7fd7d4" stroke="#ab846a" strokeWidth=".85" />
    <path d="M-12-28h4" fill="none" stroke="#fff0c5" strokeWidth=".8" />
  </g>
}

function Millpond() {
  const water = useId()
  return <g data-train-scenery="pond" strokeLinecap="round" strokeLinejoin="round">
    <defs><linearGradient id={water} x2="0" y2="1">
      <stop stopColor="#9ceade" /><stop offset="1" stopColor="#3da7ce" />
    </linearGradient></defs>
    <path d="M730 402q-5-8 14-11 13-4 27 0 16-7 34-4 21 5 18 15-3 11-21 13-9 1-15 6-11 6-30 5-26-.4-33-9-7-6 6-15Z"
      fill="#88a082" opacity=".45" />
    <path d="M733 402q-6-8 12-10 15-4 27-.2 15-6.8 32-3 17 4 13 13-4 9-19 11-9 1-15 5.6-11 5.4-29 4.3-24-1.5-29-7.4-5.6-6 8-13.3Z"
      fill="#d5eaa6" stroke="#73a362" strokeWidth="1.1" />
    <path d="M736 403q-7-7 9.6-9 12-3 26-.2 18-6 31-3 13 3 9.7 10.8-4 8-19 9.8-7.6.9-13.6 5.3-10 4-26 3-19-1.4-24-6.4-4.1-4.2 7-10.3Z"
      fill={`url(#${water})`} stroke="#1d808b" strokeWidth="1" />
    <path d="M742 398q9-3 17-1m29-2q11-2 16 .6m-69 14q7 2 15 1m-9 6q15 2 25 .7m24-10.2 8-1m-39-6h6m21.4 3.6 6-.6m-22 12 6-.7"
      fill="none" stroke="#f1ffe4" strokeWidth="1.15" opacity=".85" />
    <g transform="translate(769 407) rotate(-12)">
      <ellipse cx="1" cy="3.5" rx="12" ry="2.4" fill="#6e9391" opacity=".38" />
      <path d="M-10-1Q0-7 11-2 9 3 2 3.7-4 4-10-1Z" fill="#f38c43" stroke="#643c2c" strokeWidth=".9" />
      <path d="M-7-1Q0-5 7-2 2 .8-7-1Z" fill="#805f50" />
      <path d="m-3-3 1.5 3m4-3.8 1.8 3m-6 2.3q5 .6 8-1.1" fill="none" stroke="#e5c39b" strokeWidth=".9" />
      <path d="m-3-5 6 7 2 1" fill="none" stroke="#ead1a3" strokeWidth=".9" />
    </g>
    <g fill="#569b49" stroke="#246654" strokeWidth=".8">
      <path d="M735 412q-1-3 4-3 4 .5 3 2l-3 .2 1.2.8q-4 1-5.2 0Zm3 3q-.2-2.1 2.9-2.4 3.2 0 2.7 1.5l-2.6 .2 1.2 1q-3 .7-3.2-.3Z" />
      <path d="M801 397q.5-3 4.5-2.6 3.8 1 2.2 2.3l-2.6-.5.7 1.5q-4.4.6-4.8-.7Z" />
    </g>
    <path d="M742 413q0-2.3 1.3-1.7 1.3-1.2 2.4.2-.3 1.4-1.7 2.3Z" fill="#f66478" stroke="#9b424a" strokeWidth=".65" />
    <path d="m810 402 13-3 3 3-14 3Z" fill="#dfb88b" stroke="#9c856b" strokeWidth=".95" />
    <path d="m813 402 1.3 2.7m3.3-3.9 1.5 2.7m2.6-3.5 1.4 2.5" fill="none" stroke="#b18a6b" strokeWidth=".9" />
  </g>
}

function RockGarden() {
  return <g transform="translate(642 419)" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-24 0q16-7 50-4l9 6q-28 7-54 3Z" fill="#a4ae82" opacity=".68" />
    <path d="m-22 0 5-8 10-2 7 6v5l-16 2Zm17-3 7-14 14-5 13 5 1 10-9 5ZM19 2l7-11 10-.5 6 6-.7 4-11 4Z" fill="#a5aa99" stroke="#7d8c82" strokeWidth="1.15" />
    <path d="m-17-8 4 3 10-1m5-11 6 3 11-3 10 .1m-21 3-3 7 16-1 8 1m-3-2.5 6 3L39-8" stroke="#c2c6ab" strokeWidth="1" />
    <path d="m-19-.7 4 .8 4-2.7m26-16 4 1 2.5-2m7 20q4-2.5 7-1.1" stroke="#84a477" strokeWidth="1.7" />
    <path d="M-27 3q-.5-2.7-2.1-3.8m2 3.9 1.7-3.2m71 0q.3-3.6 1.8-4.6m-1.8 4.6-2.2-2.6" stroke="#7d9c71" strokeWidth="1.15" />
  </g>
}

export function ToyTrainScenery() {
  return <g data-train-scenery="miniature" pointerEvents="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M522 430q70-29 136-32 45-2 79 7 111-30 190-15 51.6 9.7 115 27-22 31-121 34H628q-74 0-106-21Z" fill="#8fca6b" />
    <path d="M590 410q67-17 112-8 46 12 77 7 61-24 137-14 36 6 65 19-45-14-82-12-70-2-120 16-46 9-81-4-46-12-108-4Z" fill="#c5e686" />
    <path d="M599 424q57-13 104-9 8 11 48 13-83-1-132 6Zm281 7q29-13 75-10l32 8q-43 7-107 2Z" fill="#88c375" opacity=".75" />
    <path d="M799 421q15-11 27-4 10 6 22 5l22-1m-26 2q-4 7-16 9" fill="none" stroke="#a5ab88" strokeWidth="6.5" opacity=".72" />
    <path d="M799 421q15-11 27-4 10 6 22 5l22-1m-26 2q-4 7-16 9" fill="none" stroke="#ffda84" strokeWidth="4.2" />
    <path d="m807 417 3-.8m8 .2 3 .7m11 4.2 3 1m13-.2h2.7m-12 6.1-2 1" fill="none" stroke="#cfb78d" strokeWidth=".85" />
    <path d="M587 410q6-3 17-4m-11 21 17 2m89-1q6 2 15 2m108-37 15-2m75 40 13-.6m52-13 7 1.1"
      fill="none" stroke="#e0dbad" strokeWidth="1.55" />
    <g fill="none" stroke="#509351" strokeWidth="1.22">
      <path d="m605 414-2-3m2 3 1.5-3m80 17-2.3-3.4m2.3 3.4 2.2-2.5m20 .4-.9-3.1m.9 3.1 2.1-2.4m102-30.3 1.2-2.7m8.2 36.4 1.3-2.4m83 2.6-1.7-3m1.7 3 1.7-2.4m61-7.7-1.7-3.4m1.7 3.4 1.7-2.3" />
    </g>
    <Fir x={624} y={412} size={.76} />
    <Fir x={653} y={407} size={.74} />
    <Fir x={705} y={412} size={.87} />
    <RockGarden />
    <Fir x={681} y={424} size={1.02} />
    <Millpond />
    <Cottage />
    <path d="m908 410 20-3m-20 6 20-3m-20 5v-8m7 7v-8m7 7v-8m6 7v-8" fill="none" stroke="#9d7d61" strokeWidth="1.3" />
    <path d="m910 410 17-2.5m-18 5 18-2.8" fill="none" stroke="#ddbb8d" strokeWidth=".9" />
    <OrchardTree />
    <g fill="none" strokeWidth="1.9">
      <path d="M693 425h.1m3.5 1h.1m6.4-3h.1m22 4h.1m7-2h.1m64 1h.1m6 .8h.1m11-2h.1m89 .9h.1m6 1h.1m48-2h.1m6-2h.1" stroke="#e9c184" />
      <path d="M698 424h.1m20 1.5h.1m25 2.2h.1m49-2.3h.1m13 .4h.1m94 2h.1m13-2h.1m44-3h.1" stroke="#ebafb0" />
    </g>
  </g>
}
