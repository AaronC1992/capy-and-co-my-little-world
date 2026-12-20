export function SmallPlayArt({ kind, tone }: { kind: 'bear' | 'bunny' | 'star'; tone?: string }) {
  switch (kind) {
    case 'bunny': return <><ellipse cx="-8" cy="-14" rx="6" ry="15" transform="rotate(-12 -8 -14)" fill={tone ?? '#ecd7cd'} /><ellipse cx="8" cy="-14" rx="6" ry="15" transform="rotate(12 8 -14)" fill={tone ?? '#ecd7cd'} /><ellipse cy="5" rx="19" ry="16" fill={tone ?? '#ecd7cd'} /><path d="M-8 3h.1m16 0h.1" strokeWidth="3" /><path d="M-3 9h6l-3 3Z" fill="#d493a0" /><path d="M-11 11h-3m25 0h3" stroke="#e69d9f" strokeWidth="2" /></>
    case 'bear': return <><circle cx="-12" cy="-9" r="8" fill="#c89b72" /><circle cx="12" cy="-9" r="8" fill="#c89b72" /><ellipse cy="5" rx="18" ry="16" fill="#ca9f79" /><ellipse cy="11" rx="9" ry="6" fill="#edcea8" /><path d="M-7 2h.1m14 0h.1M-1 9h2" strokeWidth="3" /></>
    case 'star': return <path d="M0-25 7-9 25-7 12 5 16 24 0 15-16 24-12 5-25-7-7-9Z" fill={tone ?? '#f3d483'} />
  }
}
