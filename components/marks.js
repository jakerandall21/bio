// Single-color symbols for the project index.
const marks = {
  Impasta: (
    <g fill="currentColor">
      <path d="M24 15C21 12 9 3 5.4 7.2L2 12l3 4-3 4 3 4-3 4 3 4-3 4 3.4 4.8C9 45 21 36 24 33c3 3 15 12 18.6 7.8L46 36l-3-4 3-4-3-4 3-4-3-4 3-4-3.4-4.8C39 3 27 12 24 15Z"/>
      <path stroke="var(--paper)" strokeWidth="1.8" strokeLinecap="round" fill="none" d="m10 13 9 7m-8 14 8-7m19-14-9 7m8 14-8-7M23 20q-2 4 0 8"/>
    </g>
  ),
  Tacit: <path fill="currentColor" d="M3 5h42v8H3zM10 19h28v8H10zM18 33h12v10H18z"/>,
  Scripture: (
    <g stroke="currentColor" strokeWidth="2.25" fill="none">
      {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180].map((angle, i) =>
        <path key={angle} d={i % 2 ? 'M10 22H5' : 'M10 22H2'} transform={`rotate(${angle} 24 22)`}/>)}
      <path d="M15 22a9 9 0 0 1 18 0" fill="currentColor"/>
      <path d="M2 26c9 0 16 2 22 6 6-4 13-6 22-6M2 32c9 0 16 2 22 6 6-4 13-6 22-6M2 38c9 0 16 2 22 6 6-4 13-6 22-6" strokeWidth="3.4"/>
    </g>
  ),
  Node: (
    <g stroke="currentColor" strokeWidth="3.2" fill="currentColor">
      <path d="M24 8 8 36h32L24 8" fill="none"/>
      <circle cx="24" cy="8" r="6"/><circle cx="8" cy="36" r="6"/><circle cx="40" cy="36" r="6"/>
    </g>
  ),
}

export function Mark({ name }) {
  return <svg className="mark" width="42" height="42" viewBox="0 0 48 48" aria-hidden="true">{marks[name]}</svg>
}

export function External() {
  return (
    <svg className="external" aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"
      fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19 19 5M6.5 5H19v12.5"/>
    </svg>
  )
}

export function Arrow({ back = false }) {
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"
      fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={back ? 'M21 12H3m8-8-8 8 8 8' : 'M3 12h18m-8-8 8 8-8 8'} />
    </svg>
  )
}
