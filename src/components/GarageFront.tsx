// Shared by the village, roadside and windshield landmark.
export function GarageFront() {
  return <g stroke="#49332f" strokeWidth="3.3" strokeLinejoin="round" strokeLinecap="round">
    <rect x="19" y="86" width="202" height="108" rx="12" fill="#339889"/>
    <path d="M30 99H210V192H30Z" fill="#ffd592"/>
    <rect x="49" y="110" width="142" height="85" rx="9" fill="#364352"/>
    <path d="M58 162V119H182V162" fill="#b5e0dd"/>
    <path d="M61 130H179M61 143H179M61 155H179" stroke="#50878a" strokeWidth="3"/>
    <path d="M22 89V72Q120 5 218 72V89Z" fill="#fff2ce"/>
    <rect x="8" y="78" width="224" height="26" rx="12" fill="#e9544a"/>
    <path d="M20 86H220" stroke="#ffb677" strokeWidth="4"/>
    <circle cx="120" cy="56" r="44" fill="#424150"/>
    <circle cx="120" cy="56" r="35" stroke="#918992" strokeDasharray="4 8" strokeWidth="7"/>
    <circle cx="120" cy="56" r="29" fill="#ffd262"/>
    <path d="M101 67L124 45Q121 29 138 30L130 40L137 47L148 39Q148 56 133 55L110 78Q99 85 96 75Z" fill="#fff5d7"/>
    <path d="M82 164L94 144Q98 138 109 138H135Q144 138 148 147L158 164" fill="#ff7256"/>
    <path d="M95 161L103 146H137L145 161Z" fill="#c8f4f0"/>
    <rect x="74" y="160" width="92" height="29" rx="9" fill="#ef604a"/>
    <path d="M81 190H92M148 190H159" strokeWidth="10"/>
    <circle cx="89" cy="173" r="7" fill="#ffec98"/><circle cx="151" cy="173" r="7" fill="#ffec98"/>
    <path d="M110 173Q120 184 130 173" fill="none"/>
    {[34,206].map(x=><g key={x}>
      <rect x={x-10} y="119" width="20" height="26" rx="7" fill="#ffe078"/>
      <path d={`M${x-6} 161h12m-12 9h12m-12 9h12`} stroke="#bd683a"/>
    </g>)}
  </g>
}
