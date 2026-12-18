// A strip of grass and tiny wildflowers running the full width of the screen,
// in front of the hydrangea stems, so the whole row reads as one garden bed.

function rng(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const W = 1600
const H = 110
const rand = rng(42)

const blades = Array.from({ length: 220 }, (_, i) => {
  const x = (i / 220) * W + rand() * 8
  const h = 26 + rand() * 60
  const lean = (rand() - 0.5) * 34
  const shade = ['#2d6b25', '#357a2b', '#24591f', '#3f8a31'][Math.floor(rand() * 4)]
  return { x, h, lean, shade, delay: -(rand() * 4) }
})

const blooms = Array.from({ length: 46 }, () => ({
  x: rand() * W,
  y: H - 18 - rand() * 46,
  r: 2.6 + rand() * 2.6,
  color: ['#ffffff', '#f4ffd8', '#d6ff86', '#ffd1e3', '#fff3a8'][Math.floor(rand() * 5)],
  delay: -(rand() * 4),
}))

export default function Meadow() {
  return (
    <svg className="meadow" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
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
      {blooms.map((f, i) => (
        <g key={i} className="wild" transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)})`}>
          <path d={`M0 0 L ${(f.r * 0.3).toFixed(1)} ${H - f.y}`} stroke="#3f8a31" strokeWidth="1.2" />
          <g style={{ animationDelay: `${f.delay.toFixed(2)}s` }}>
            {[0, 72, 144, 216, 288].map(a => (
              <ellipse key={a} transform={`rotate(${a})`} cy={-f.r * 0.8} rx={f.r * 0.5} ry={f.r * 0.8} fill={f.color} />
            ))}
            <circle r={f.r * 0.4} fill="#ffcf4d" />
          </g>
        </g>
      ))}
    </svg>
  )
}
