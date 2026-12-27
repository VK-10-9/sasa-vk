const QUADRANT =
  "M304.5 268V405C304.5 425 292 436 272 436C264 436 254 434 246 431L123 382C111 377 111 363 122 356L274 256.5C280 252.5 284 251.5 288 251.5C298 251.5 304.5 258 304.5 268Z"

const CORNERS = [
  { x: "-420px", y: "-260px", transform: undefined },
  { x: "420px", y: "-260px", transform: "matrix(-1 0 0 1 673.8 0)" },
  { x: "-420px", y: "260px", transform: "matrix(1 0 0 -1 0 895.4)" },
  { x: "420px", y: "260px", transform: "matrix(-1 0 0 -1 673.8 895.4)" },
]

/** The four-part SASA mark. With `assemble`, its parts slide in from the corners and lock together. */
export function SasaEmblem({ className = "", assemble }: { className?: string; assemble?: boolean }) {
  return (
    <svg viewBox="90 200.8 493.8 493.8" aria-hidden="true" className={`overflow-visible fill-brand ${className}`}>
      {CORNERS.map(({ x, y, transform }, index) => (
        <g
          key={x + y}
          className={assemble ? "assemble" : undefined}
          style={assemble ? ({ "--from": `${x} ${y}`, animationDelay: `${0.1 + index * 0.08}s` } as React.CSSProperties) : undefined}
        >
          <path d={QUADRANT} transform={transform} />
        </g>
      ))}
    </svg>
  )
}
