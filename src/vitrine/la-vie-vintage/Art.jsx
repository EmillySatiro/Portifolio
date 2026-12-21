// Ilustrações das peças (no lugar de fotos), em traço simples e cores de brechó.

const INK = '#1c1a1a'

const arts = {
  dress: (
    <>
      <path d="M86 40h28l6 22-8 10 28 88H60l28-88-8-10z" fill="#c9553f" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M92 40c2 8 14 8 16 0" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M80 72h40" stroke={INK} strokeWidth="2.5" />
      {[
        [84, 100],
        [112, 96],
        [98, 122],
        [76, 140],
        [122, 138],
        [100, 150],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="5" fill="#f6d6a8" />
          <circle r="2" fill="#f2b8c6" />
        </g>
      ))}
    </>
  ),
  jacket: (
    <>
      <path d="M70 46l22-8h16l22 8 20 28-12 86H62L50 74z" fill="#2a2522" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M92 38l8 40 8-40" fill="#4a403a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M100 78v82" stroke="#8a7a70" strokeWidth="2" />
      <path d="M70 46l14 54M130 46l-14 54" stroke="#4a403a" strokeWidth="2.5" />
      <rect x="72" y="112" width="18" height="10" rx="2" fill="none" stroke="#8a7a70" strokeWidth="2" />
      <rect x="110" y="112" width="18" height="10" rx="2" fill="none" stroke="#8a7a70" strokeWidth="2" />
      {[92, 108, 124, 140].map((y) => (
        <circle key={y} cx="104" cy={y} r="2.2" fill="#c8b8a8" />
      ))}
    </>
  ),
  bag: (
    <>
      <path d="M74 84c0-30 52-30 52 0" fill="none" stroke="#8b5e34" strokeWidth="6" strokeLinecap="round" />
      <path d="M56 84h88l-8 72H64z" fill="#e2c28a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {[96, 108, 120, 132, 144].map((y) => (
        <path key={y} d={`M${60 + (y - 84) * 0.11} ${y}h${80 - (y - 84) * 0.22}`} stroke="#b8925a" strokeWidth="2" />
      ))}
      <path d="M86 84v14h28V84" fill="#f2b8c6" stroke={INK} strokeWidth="2.5" />
    </>
  ),
  boot: (
    <>
      <path
        d="M84 40h40l-2 70c0 8 6 12 16 16l16 6c6 2 6 14 0 14H74l-4 10H62l2-24z"
        fill="#9c5a33"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M84 40h40v12H84z" fill="#6f3e22" stroke={INK} strokeWidth="2.5" />
      <path d="M92 70c8 10 16 10 24 0M92 92c8 10 16 10 24 0" fill="none" stroke="#e7c9a0" strokeWidth="2.5" />
      <path d="M66 146h92" stroke={INK} strokeWidth="2.5" />
    </>
  ),
}

export default function Art({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 200 190" aria-hidden="true">
      {arts[name]}
    </svg>
  )
}
