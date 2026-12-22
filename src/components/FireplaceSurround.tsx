import { useId } from 'react'

export function FireplaceSurround({ moss }: { moss: boolean }) {
  if (moss) return <MossTileSurround />
  return <>
    <rect x="1212" y="15" width="216" height="382" fill="#efe0cf" stroke="#d6c0aa" strokeWidth="2" />
    <path d="M1212 15v382" stroke="#fff" strokeWidth="5" opacity=".35" /><path d="M1428 15v382" stroke="#b79d84" strokeWidth="5" opacity=".18" />
    <rect x="1236" y="38" width="168" height="182" rx="4" fill="none" stroke="#d9c4ad" strokeWidth="2.5" />
    <rect x="1196" y="232" width="248" height="16" rx="4" fill="url(#liv-wood)" stroke="#b08e73" strokeWidth="1.5" /><path d="M1202 248h236l-8 8h-220Z" fill="#8f735f" opacity=".18" />
    <rect x="1226" y="248" width="188" height="150" fill="#d9c6b2" stroke="#c4ad96" strokeWidth="2" />
    <path d="M1226 280h188m-188 30h188m-188 30h188m-188 30h188M1270 248v32m50 0v30m-72 0v30m96 0v30m-48 0v30m-72 0v30" stroke="#c4ad96" strokeWidth="1.6" opacity=".7" />
  </>
}

function MossTileSurround() {
  const id = useId()
  const glaze = `url(#${id}-glaze)`
  const oak = `url(#${id}-oak)`
  const wing = <>
    {/* The curved shoulders leave the mirror and its hanging pin clear. */}
    <path d="M61 63Q88 75 89 111V177" fill="none" stroke="#cee0ab" strokeWidth="3" />
    <path d="M74 117Q70 87 53 77M74 143V117" stroke="#587658" strokeWidth="1.6" fill="none" />
    <path d="M69 103Q51 99 55 87Q68 89 69 103ZM73 116Q84 110 80 99Q70 102 73 116ZM74 133Q61 128 64 117Q75 122 74 133Z" fill="#d8e7aa" stroke="#61764d" strokeWidth="1.2" />
    <circle cx="54" cy="77" r="4.5" fill="#ffca6d" stroke="#9c713e" strokeWidth="1.2" />
    <path d="M52 76l2-1" stroke="#fff4c3" />
    <path d="M65 156Q74 171 90 167M64 160Q73 177 92 172" fill="none" stroke="#577956" strokeWidth="1.3" />

    {/* Rounded, individually glazed jamb tiles. */}
    {[258, 293, 328, 363].map((y, i) => <g key={y} transform={`translate(89 ${y})`}>
      <rect x="-15" width="30" height="34" rx="5" fill={glaze} stroke="#557054" strokeWidth="1.3" />
      <path d="M-11 13V7Q-11 4-7 4H5" fill="none" stroke="#f3ffd1" strokeWidth="2.2" opacity=".72" />
      <path d="M-7 30H7Q11 30 11 26V19" fill="none" stroke="#406249" opacity=".5" />
      {i % 2 === 0
        ? <path d="M0 25Q-12 17 0 8Q12 17 0 25Z" fill="#bdd791" stroke="#557653" strokeWidth="1.2" />
        : <g transform="translate(0 17)" stroke="none">
          {[0,72,144,216,288].map(a => <ellipse key={a} cy="-5" rx="2.9" ry="4.4" transform={`rotate(${a})`} fill="#fff0c6" />)}
          <circle r="3" fill="#e4a447" />
        </g>}
    </g>)}
    <path d="M68 397V308Q68 288 29 280L36 263Q80 271 80 305L74 320V397Z" fill="#587354" stroke="none" />
    <path d="M72 392V308C72 292 54 283 30 279L35 266Q84 276 84 307L73 319" fill={glaze} stroke="#597457" strokeWidth="1.3" />
    <path d="M69 297l9-7m-24-5 6-9" stroke="#49644d" strokeWidth="1.5" />
    <path d="M83 388H99M82 283h14" stroke="#e7f1bc" opacity=".55" />
  </>

  // Match the shelf at y=232 and the existing opening centered at (1320,308).
  return <g transform="translate(1320 0)" stroke="#73543e" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={id + '-glaze'} x2=".28" y2="1">
        <stop stopColor="#b9d394" /><stop offset=".34" stopColor="#8fb779" />
        <stop offset=".78" stopColor="#719c6d" /><stop offset="1" stopColor="#577e5b" />
      </linearGradient>
      <linearGradient id={id + '-oak'} x2="0" y2="1">
        <stop stopColor="#fff6d8" /><stop offset=".56" stopColor="#ffdfa6" /><stop offset="1" stopColor="#d5a069" />
      </linearGradient>
    </defs>
    <path d="M-109 232Q-93 191-96 113Q-98 54-51 44Q-23 41-20 28Q0 5 20 28Q23 41 51 44Q98 54 96 113Q93 191 109 232Z" fill={glaze} />
    <path d="M-91 134Q-96 60-50 50Q-22 47-15 31Q0 15 15 31Q22 47 50 50Q90 59 90 100" fill="none" stroke="#e2efb9" strokeWidth="3" />
    <path d="M-86 232Q-82 187-62 162V112Q-64 49 0 49T62 112V162Q82 187 86 232Z" fill="#fff0cb" stroke="#5c7552" />
    <path d="M-76 226Q-74 186-57 161V112Q-57 56 0 56T57 112V161Q74 186 76 226" fill="none" stroke="#e4c494" />
    <path d="M-10 37Q-2 36 0 27Q2 36 10 37Q2 38 0 45Q-2 38-10 37Z" fill="#ffdc85" strokeWidth="1.4" />
    <path d="M-107 244H107V397H-107Z" fill="#729365" />
    <path d="M-38 263H38L32 283H-32Z" fill={glaze} stroke="#4f6a50" />
    <path d="M-29 268H29M-26 276H26" fill="none" stroke="#d7e6ab" />
    {wing}
    <g transform="scale(-1 1)">{wing}</g>
    <path d="M-71 395V308a71 29 0 0 1 142 0V395" fill="none" stroke="#f6dc97" strokeWidth="3" />
    <path d="M-111 246H111V253Q111 259 103 259H17Q0 269-17 259H-103Q-111 259-111 253Z" fill={oak} />
    <path d="M-106 251H106" stroke="#b57f53" strokeWidth="3" opacity=".52" />
    <path d="M-118 232H118Q124 232 124 239Q124 245 118 245L114 249H-114L-118 245Q-124 245-124 239Q-124 232-118 232Z" fill={oak} />
    <path d="M-118 236H116" stroke="#fff8dc" strokeWidth="3" />
    <path d="M-111 241Q-96 239-80 241T-44 241M-35 241H15M52 241Q84 238 95 241T116 241" fill="none" stroke="#d6a46e" strokeWidth="1.5" />
    <path d="M-11 254Q0 249 11 254L7 275Q0 280-7 275Z" fill="#fff0c4" strokeWidth="1.6" />
    <path d="M-4 266Q-7 261 3 259Q7 267-4 269ZM-4 271L1 264" fill="#83ac65" stroke="#628451" strokeWidth="1.3" />
  </g>
}
