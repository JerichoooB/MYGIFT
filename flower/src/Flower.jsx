const petalPath = (len, w) =>
  `M0 0 C ${-w} ${-len * 0.22}, ${-w * 1.05} ${-len * 0.78}, 0 ${-len} C ${w * 1.05} ${-len * 0.78}, ${w} ${-len * 0.22}, 0 0Z`

// Three rings of petals, opening from the outside in.
const rings = [
  { count: 12, len: 122, width: 40, fill: 'url(#gOut)', start: 2.4, offset: 0, step: 0.09 },
  { count: 9, len: 94, width: 34, fill: 'url(#gMid)', start: 3.3, offset: 15, step: 0.1 },
  { count: 7, len: 64, width: 26, fill: 'url(#gIn)', start: 4.0, offset: 8, step: 0.1 },
]

const leaves = [
  { x: 252, y: 470, angle: -28, len: 120, delay: 1.3 },
  { x: 256, y: 395, angle: 205, len: 100, delay: 1.7 },
  { x: 249, y: 555, angle: 215, len: 90, delay: 1.1 },
]

const leafPath = len => `M0 0 C ${len * 0.2} ${-len * 0.32}, ${len * 0.7} ${-len * 0.4}, ${len} ${-len * 0.18} C ${len * 0.7} 0, ${len * 0.3} ${len * 0.1}, 0 0Z`

// Tufts of grass along the bottom, each swaying on its own rhythm.
const grass = Array.from({ length: 34 }, (_, i) => {
  const x = 40 + i * 12.5 + ((i * 37) % 9)
  const h = 30 + ((i * 53) % 45)
  const lean = ((i * 29) % 30) - 15
  return { x, h, lean, delay: -((i * 0.37) % 3) }
})

const stamens = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2
  const r = 26 + (i % 3) * 5
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, delay: 5 + (i % 6) * 0.05 }
})

const dew = [
  { x: 168, y: 233, r: 4, delay: 6.2 },
  { x: 318, y: 186, r: 3, delay: 6.5 },
  { x: 330, y: 432, r: 3.5, delay: 6.8 },
  { x: 195, y: 385, r: 3, delay: 7.1 },
]

function Petals({ ring, ri }) {
  return Array.from({ length: ring.count }, (_, i) => (
    <g key={`${ri}-${i}`} transform={`rotate(${ring.offset + (i * 360) / ring.count})`}>
      <g className="petal" style={{ animationDelay: `${(ring.start + i * ring.step).toFixed(2)}s` }}>
        <path fill={ring.fill} d={petalPath(ring.len, ring.width)} />
        <path className="vein" d={`M0 -8 Q 2 ${-ring.len * 0.5} 0 ${-ring.len * 0.86}`} />
      </g>
    </g>
  ))
}

export default function Flower() {
  return (
    <svg className="flower" viewBox="0 0 500 650" role="img" aria-label="A lime green flower blooming">
      <defs>
        <radialGradient id="gOut" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(122)">
          <stop offset="0" stopColor="#2c640a" />
          <stop offset=".5" stopColor="#8ee21e" />
          <stop offset="1" stopColor="#e4ffa6" />
        </radialGradient>
        <radialGradient id="gMid" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(94)">
          <stop offset="0" stopColor="#3a7a0c" />
          <stop offset=".6" stopColor="#a6f23a" />
          <stop offset="1" stopColor="#efffc2" />
        </radialGradient>
        <radialGradient id="gIn" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(64)">
          <stop offset="0" stopColor="#4b8e10" />
          <stop offset=".6" stopColor="#c6ff5e" />
          <stop offset="1" stopColor="#fbffe0" />
        </radialGradient>
        <radialGradient id="gCore">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset=".55" stopColor="#ffd84d" />
          <stop offset="1" stopColor="#d9901a" />
        </radialGradient>
        <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1f6634" />
          <stop offset="1" stopColor="#5fbf62" />
        </linearGradient>
        <radialGradient id="gGround" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#b6ff4a" stopOpacity=".28" />
          <stop offset="1" stopColor="#b6ff4a" stopOpacity="0" />
        </radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <ellipse className="ground" cx="250" cy="645" rx="230" ry="40" fill="url(#gGround)" />

      <g className="sway">
        {/* side stems: a closed bud on the left, a small open flower on the right */}
        <path className="stem thin" style={{ animationDelay: '1.6s' }} pathLength="1" d="M249 600 C 230 540, 170 520, 150 430" />
        <path className="stem thin" style={{ animationDelay: '1.9s' }} pathLength="1" d="M253 520 C 280 470, 350 460, 360 395" />

        <g transform="translate(150 430)">
          <g className="grow" style={{ animationDelay: '3s' }}>
            <path fill="#2f7d2a" d="M0 4 C -12 -4 -12 -18 -4 -26 L 0 -8 L 4 -26 C 12 -18 12 -4 0 4Z" />
            <path fill="url(#gMid)" transform="scale(.55)" d={petalPath(64, 26)} />
            <path fill="url(#gOut)" transform="rotate(-18) scale(.42)" d={petalPath(64, 26)} />
            <path fill="url(#gOut)" transform="rotate(18) scale(.42)" d={petalPath(64, 26)} />
          </g>
        </g>

        <g transform="translate(360 392)">
          <g className="grow mini" style={{ animationDelay: '3.4s' }}>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} fill="url(#gMid)" transform={`rotate(${i * 45}) scale(.42)`} d={petalPath(80, 30)} />
            ))}
            <circle r="8" fill="url(#gCore)" />
          </g>
        </g>

        <path className="stem" pathLength="1" d="M250 650 C 238 545, 275 455, 255 355 S 246 262, 250 225" />

        {leaves.map((l, i) => (
          <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.angle})`}>
            <g className="grow" style={{ animationDelay: `${l.delay}s` }}>
              <path fill="url(#gLeaf)" d={leafPath(l.len)} />
              <path className="rib" d={`M4 0 Q ${l.len * 0.5} ${-l.len * 0.16} ${l.len * 0.94} ${-l.len * 0.17}`} />
            </g>
          </g>
        ))}

        <g className="head">
          <circle className="halo" cx="250" cy="220" r="110" filter="url(#glow)" />
          <g transform="translate(250 220)">
            {rings.map((ring, ri) => <Petals key={ri} ring={ring} ri={ri} />)}
            <circle className="core" r="22" fill="url(#gCore)" />
            <g className="stamens">
              {stamens.map((s, i) => (
                <g key={i} className="stamen" style={{ animationDelay: `${s.delay}s` }}>
                  <line x1="0" y1="0" x2={s.x} y2={s.y} />
                  <circle cx={s.x} cy={s.y} r="2.6" />
                </g>
              ))}
            </g>
          </g>
        </g>

        {dew.map((d, i) => (
          <g key={i} className="dew" style={{ animationDelay: `${d.delay}s` }}>
            <circle cx={d.x} cy={d.y} r={d.r} />
            <circle cx={d.x - d.r * 0.35} cy={d.y - d.r * 0.35} r={d.r * 0.35} fill="#fff" />
          </g>
        ))}
      </g>

      <g className="grass">
        {grass.map((g, i) => (
          <path
            key={i}
            style={{ animationDelay: `${g.delay}s` }}
            d={`M${g.x - 3} 650 Q ${g.x + g.lean * 0.4} ${650 - g.h * 0.6} ${g.x + g.lean} ${650 - g.h} Q ${g.x + g.lean * 0.3} ${650 - g.h * 0.5} ${g.x + 3} 650Z`}
          />
        ))}
      </g>
    </svg>
  )
}
