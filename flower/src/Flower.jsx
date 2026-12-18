const petalPath = (len, w) =>
  `M0 0 C ${-w} ${-len * 0.25}, ${-w} ${-len * 0.8}, 0 ${-len} C ${w} ${-len * 0.8}, ${w} ${-len * 0.25}, 0 0Z`

// Two rings of petals: a wide outer ring, then a smaller inner ring opening later.
const rings = [
  { count: 10, len: 110, width: 42, fill: 'url(#gOut)', start: 2.4, offset: 0 },
  { count: 7, len: 75, width: 30, fill: 'url(#gIn)', start: 3.5, offset: 18 },
]

const leaves = [
  { x: 203, y: 430, angle: -35, delay: 1.4, d: 'M0 0 C 20 -30 70 -40 100 -20 C 70 0 30 10 0 0Z' },
  { x: 205, y: 360, angle: 200, delay: 1.8, d: 'M0 0 C 20 -30 60 -35 85 -18 C 60 0 25 8 0 0Z' },
]

export default function Flower() {
  return (
    <svg className="flower" viewBox="0 0 400 600" role="img" aria-label="A pink flower blooming">
      <defs>
        <radialGradient id="gOut" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(110)">
          <stop offset="0" stopColor="#b8204f" />
          <stop offset=".55" stopColor="#ff6f9f" />
          <stop offset="1" stopColor="#ffc2d8" />
        </radialGradient>
        <radialGradient id="gIn" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(75)">
          <stop offset="0" stopColor="#9c1640" />
          <stop offset=".6" stopColor="#f2507f" />
          <stop offset="1" stopColor="#ffa6c4" />
        </radialGradient>
        <radialGradient id="gCore">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset=".6" stopColor="#ffc94d" />
          <stop offset="1" stopColor="#e08a1e" />
        </radialGradient>
        <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f7d47" />
          <stop offset="1" stopColor="#6cc485" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <g className="sway">
        <path className="stem" pathLength="1" d="M200 600 C 190 500, 222 420, 205 330 S 196 250, 200 215" />

        {leaves.map((l, i) => (
          <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.angle})`}>
            <path className="grow" style={{ animationDelay: `${l.delay}s` }} fill="url(#gLeaf)" d={l.d} />
          </g>
        ))}

        <g className="head">
          <circle className="halo" cx="200" cy="210" r="95" filter="url(#glow)" />
          <g transform="translate(200 210)">
            {rings.map((r, ri) =>
              Array.from({ length: r.count }, (_, i) => (
                <g key={`${ri}-${i}`} transform={`rotate(${r.offset + (i * 360) / r.count})`}>
                  <path
                    className="petal"
                    style={{ animationDelay: `${(r.start + i * 0.12).toFixed(2)}s` }}
                    fill={r.fill}
                    d={petalPath(r.len, r.width)}
                  />
                </g>
              ))
            )}
            <circle className="core" r="20" fill="url(#gCore)" />
          </g>
        </g>
      </g>
    </svg>
  )
}
