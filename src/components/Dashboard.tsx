import type { Ref } from 'react'

export function DriveIcon({ kind }: { kind: 'left'|'right'|'gas'|'brake'|'around'|'turn'|'exit' }) {
  return <svg viewBox="0 0 56 56" fill="#fff5d9" stroke="#49332f" strokeLinejoin="round" strokeLinecap="round" strokeWidth="3" aria-hidden="true">
    {kind === 'brake' && <rect x="10" y="10" width="36" height="36" rx="10"/>}
    {kind === 'around' && <path d="M37 45V23a9 9 0 0 0-18 0v4h8L14 44 2 27h7v-4a19 19 0 0 1 38 0v22Z" fill="#268d83"/>}
    {kind === 'exit' && <>
      <path d="M25 7h21v42H25" fill="#f3c984"/><path d="m25 7-17 6v33l17 4Z" fill="#fa9062"/>
      <circle cx="19" cy="30" r="2" fill="#49332f"/>
      <path d="M30 24h10V16l13 13-13 13v-8H30Z" fill="#5dc4ae"/>
    </>}
    {kind === 'turn' && <path d="M7 50V33q0-20 23-20h3V4l17 15-17 15v-9h-5q-9 0-9 10v15Z" fill="#ffcf58"/>}
    {['left','right','gas'].includes(kind) && <path transform={'rotate('+ (kind==='left' ? -90 : kind==='gas'?0:90)+' 28 28)'}
      d="M8 27 25 7q3-4 6 0l17 20q3 4-2 5H36v13q0 5-5 5h-6q-5 0-5-5V32H10q-5-1-2-5Z"/>}
  </svg>
}

export function Dashboard({ wheel, needle, honk }: {
  wheel: Ref<SVGGElement>; needle: Ref<SVGGElement>; honk: () => void
}) {
  return <>
    <svg className="drive-frame" viewBox="0 0 1200 720" preserveAspectRatio="none" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="bonnet" x2="0" y2="1"><stop stopColor="#a8f1cf"/><stop offset="1" stopColor="#399b91"/></linearGradient>
        <linearGradient id="dash" x2="0" y2="1"><stop stopColor="#337d79"/><stop offset="1" stopColor="#164254"/></linearGradient>
      </defs>
      <path d="M-12 4Q95 36 158 0H51L226 292H164Z" fill="white" opacity=".13"/>
      <path d="M1083 5h42L920 254Z" fill="white" opacity=".16"/>
      <path d="M50 589Q118 520 385 520H815Q1082 520 1150 589L1150 637H50Z" fill="url(#bonnet)" stroke="#30565a" strokeWidth="5"/>
      <path d="M465 525 402 575H484L528 525ZM735 525 798 575H716L672 525Z" fill="#fff2c8" opacity=".82"/>
      <path d="M189 553Q257 535 334 535M1011 553Q943 535 866 535" fill="none" stroke="#dbffe6" strokeWidth="6"/>
      {[0,1].map(i => <g key={i} transform={i?'translate(1200 0) scale(-1 1)':undefined}>
        <path d="M-30-25H174Q19 0 15 81Q10 414 118 566L-10 596Z" fill="#f2b967" stroke="#49332f" strokeWidth="9"/>
        <path d="M-3 106Q-8 421 85 579" fill="none" stroke="#fff2c4" strokeWidth="12"/>
        <path d="M140 570Q290 539 520 566M330 560l-153 32" fill="none" stroke="#344753" strokeWidth="12"/>
        <path d="M142 568Q290 537 520 564" fill="none" stroke="#68848a" strokeWidth="4"/>
      </g>)}
      <path d="M-10-2Q600 24 1210-2" stroke="#49332f" strokeWidth="9" fill="none"/>
      <path d="M-6 550Q130 581 452 574Q600 552 748 574Q1070 581 1206 550V735H-6Z" fill="#f4ba6f" stroke="#49332f" strokeWidth="7"/>
      <path d="M-6 561Q130 592 452 585Q600 563 748 585Q1070 592 1206 561" stroke="#ffe5a7" strokeWidth="9" fill="none"/>
      <path d="M-6 582Q340 609 600 589Q860 609 1206 582V735H-6Z" fill="url(#dash)" stroke="#49332f" strokeWidth="5"/>
      <path d="M-5 594Q340 621 600 601Q860 621 1205 594" stroke="#a7e1bf" strokeDasharray="7 9" strokeWidth="3" fill="none"/>
    </svg>
    <svg className="drive-gauge" viewBox="0 0 188 114" aria-hidden="true">
      <path d="M5 111a89 89 0 1 1 178 0" fill="#24555b" stroke="#49332f" strokeWidth="6"/>
      <path d="M15 106a79 79 0 0 1 158 0" fill="#fff0ce" stroke="#edb066" strokeWidth="7"/>
      {Array.from({length:13},(_,i)=><path key={i} transform={'rotate('+(i*10-60)+' 94 95)'} d={i%3?'M94 33v5':'M94 32v12'}
        stroke={i>9?'#de6e58':'#2d625b'} strokeWidth={i%3?3:6} strokeLinecap="round"/>)}
      <g ref={needle} style={{transformOrigin:'94px 95px'}}>
        <path d="M88 98 94 40 100 98Z" stroke="#b84f3c" strokeWidth="2" fill="#ff804a"/>
      </g>
    </svg>
    <button type="button" aria-label="Honk horn" aria-keyshortcuts="H" className="drive-horn" onClick={honk}>
      <svg viewBox="0 0 220 220" fill="#ffe9b7" stroke="#49332f" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <g ref={wheel} style={{transformOrigin:'110px 110px'}}>
          <path d="M11 92 106 100 207 92 206 118Q125 122 126 199H94Q95 122 14 118Z" fill="#f9b34e"/>
          <circle cx="110" cy="110" r="92" fill="none" strokeWidth="35"/>
          <circle cx="110" cy="110" r="92" fill="none" strokeWidth="24" stroke="#904e3f"/>
          <path d="M29 76Q48 30 100 24M131 26Q159 34 169 47" fill="none" strokeWidth="5" stroke="#da8b63"/>
          {[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':undefined}>
            <path d="M9 83q14 6 22 4M7 103q11 5 20 1M7 123q13-2 22-6" strokeWidth="4"/>
            <path d="M56 104h10" stroke="#fff7cd"/>
          </g>)}
        </g>
        <circle cx="110" cy="110" r="47" fill="#ffe68e"/>
        <circle cx="110" cy="110" r="39" fill="#ffbc49" stroke="#fff4b1" strokeWidth="4"/>
        <path d="M84 106q-11-21 8-17 18-8 37 0 17-6 8 16 10 28-27 28t-26-27Z" fill="#c58652" strokeWidth="4"/>
        <ellipse cx="110" cy="119" rx="15" ry="10" fill="#e6ae77" strokeWidth="2"/>
        <path d="M96 106v2m28-2v2m-17 7h6m-3 1v5" strokeWidth="5"/>
        <path d="M104 122q4 3 6-1 3 4 6 1" fill="none" strokeWidth="2"/>
      </svg>
    </button>
  </>
}
