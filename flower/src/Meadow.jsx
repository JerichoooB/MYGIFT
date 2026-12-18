// A strip of grass, tiny wildflowers and clumps of small blue moon flowers
// running the full width of the screen, in front of the hydrangea stems, so the
// whole row reads as one garden bed and every gap at ground level is filled.

function rng(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const W = 1600
const H = 140
const rand = rng(42)

const blades = Array.from({ length: 240 }, (_, i) => {
  const x = (i / 240) * W + rand() * 8
  const h = 26 + rand() * 60
  const lean = (rand() - 0.5) * 34
  const shade = ['#2d6b25', '#357a2b', '#24591f', '#3f8a31'][Math.floor(rand() * 4)]
  return { x, h, lean, shade, delay: -(rand() * 4) }
})

const wild = Array.from({ length: 40 }, () => ({
  x: rand() * W,
  y: H - 16 - rand() * 40,
  r: 2.4 + rand() * 2.2,
  color: ['#ffffff', '#f4ffd8', '#d6ff86', '#ffd1e3', '#fff3a8'][Math.floor(rand() * 5)],
  delay: -(rand() * 4),
}))

// Blue moon flowers in clumps of 3-5, one clump every ~55 units across the width.
const BLUES = ['#7fb2ff', '#6a9cff', '#8fc0ff', '#5f8cf5', '#9ab8ff']
const clumps = Array.from({ length: 29 }, (_, c) => {
  const base = 20 + c * 54 + rand() * 20
  const n = 3 + Math.floor(rand() * 3)
  return Array.from({ length: n }, () => {
    const x = base + (rand() - 0.5) * 40
    const h = 22 + rand() * 62
    return {
      x,
      top: H - h,
      lean: (rand() - 0.5) * 14,
      r: 4.2 + rand() * 3,
      color: BLUES[Math.floor(rand() * BLUES.length)],
      spin: rand() * 72,
      leaf: rand() > 0.4,
      open: 0.9 + rand() * 2.4, // seconds after Bloom
      nod: -(rand() * 5),
    }
  })
}).flat()

const petal = r => `M0 0 C ${-r * 0.55} ${-r * 0.3}, ${-r * 0.6} ${-r * 1.05}, 0 ${-r * 1.1} C ${r * 0.6} ${-r * 1.05}, ${r * 0.55} ${-r * 0.3}, 0 0Z`

export default function Meadow({ open }) {
  return (
    <svg className={`meadow${open ? ' open' : ''}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="moonPetal" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(10)">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
          <stop offset=".5" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="grass">
        {blades.map((b, i) => (
          <path
            key={i}
            fill={b.shade}
            style={{ animationDelay: `${b.delay.toFixed(2)}s` }}
            d={`M${(b.x - 3).toFixed(1)} ${H} Q ${(b.x + b.lean * 0.4).toFixed(1)} ${(H - b.h * 0.6).toFixed(1)} ${(b.x + b.lean).toFixed(1)} ${(H - b.h).toFixed(1)} Q ${(b.x + b.lean * 0.3).toFixed(1)} ${(H - b.h * 0.5).toFixed(1)} ${(b.x + 3).toFixed(1)} ${H}Z`}
          />
        ))}
      </g>

      {wild.map((f, i) => (
        <g key={i} className="wild" transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)})`}>
          <path d={`M0 0 L ${(f.r * 0.3).toFixed(1)} ${(H - f.y).toFixed(1)}`} stroke="#3f8a31" strokeWidth="1.2" />
          <g style={{ animationDelay: `${f.delay.toFixed(2)}s` }}>
            {[0, 72, 144, 216, 288].map(a => (
              <ellipse key={a} transform={`rotate(${a})`} cy={-f.r * 0.8} rx={f.r * 0.5} ry={f.r * 0.8} fill={f.color} />
            ))}
            <circle r={f.r * 0.4} fill="#ffcf4d" />
          </g>
        </g>
      ))}

      <g className="blues">
        {clumps.map((f, i) => (
          <g key={i}>
            <path
              className="bstem"
              d={`M${f.x.toFixed(1)} ${H} Q ${(f.x + f.lean * 0.2).toFixed(1)} ${((H + f.top) / 2).toFixed(1)} ${(f.x + f.lean).toFixed(1)} ${f.top.toFixed(1)}`}
            />
            {f.leaf && (
              <path
                className="bleaf"
                transform={`translate(${(f.x + f.lean * 0.15).toFixed(1)} ${(H - (H - f.top) * 0.35).toFixed(1)}) rotate(${f.lean > 0 ? -35 : 215})`}
                d="M0 0 C 4 -5 12 -6 16 -2 C 12 2 4 3 0 0Z"
              />
            )}
            <g transform={`translate(${(f.x + f.lean).toFixed(1)} ${f.top.toFixed(1)})`}>
              <g className="bnod" style={{ animationDelay: `${f.nod.toFixed(2)}s` }}>
                <g className="bhead" style={{ animationDelay: `${f.open.toFixed(2)}s` }}>
                  {[0, 72, 144, 216, 288].map(a => (
                    <path key={a} transform={`rotate(${(a + f.spin).toFixed(0)})`} fill={f.color} d={petal(f.r)} />
                  ))}
                  <circle r={f.r * 1.1} fill="url(#moonPetal)" />
                  <circle r={f.r * 0.28} fill="#fffbe0" />
                </g>
              </g>
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}
