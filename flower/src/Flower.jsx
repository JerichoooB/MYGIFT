import { forwardRef, useId, useMemo } from 'react'

// A "Limelight"-style hydrangea: a dome made of many small four-petal florets.
// Several can be on screen at once, so every instance gets its own gradient ids,
// its own floret layout (seed), colour palette and bloom delay.

// Small seeded random generator, so each flower looks the same on every visit.
function rng(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const PALETTES = {
  lime: {
    inner: ['#e9ffb8', '#d6ff86', '#c6ff4d', '#b4f23c', '#a2e22e'],
    edge: ['#8fd02a', '#7cbc22', '#96d834'],
    dome: ['#6fae1e', '#1f4a10'],
    halo: '#b6ff4a',
  },
  // the white-green of an "Annabelle" hydrangea
  cream: {
    inner: ['#ffffff', '#f6ffe6', '#ecfbd4', '#f9fff0', '#e2f6c6'],
    edge: ['#cdeba6', '#bfe292', '#d6f0b2'],
    dome: ['#9cc85a', '#2f5a18'],
    halo: '#eaffd2',
  },
}

// Florets packed in a golden-angle spiral, drawn from the outside in so the
// middle of the dome sits in front, like a real rounded flowerhead.
function cluster({ count, rx, ry, size, seed, start, spread, palette }) {
  const rand = rng(seed)
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, i) => {
    const t = Math.sqrt((i + 0.5) / count) // 0 at center, 1 at rim
    const a = i * golden
    const colors = t > 0.78 ? palette.edge : palette.inner
    return {
      x: Math.cos(a) * rx * t + (rand() - 0.5) * 4,
      y: Math.sin(a) * ry * t + (rand() - 0.5) * 4,
      s: size * (1.12 - t * 0.35) * (0.9 + rand() * 0.2),
      rot: rand() * 90,
      color: colors[Math.floor(rand() * colors.length)],
      delay: start + t * spread + rand() * 0.25,
      t,
    }
  }).sort((p, q) => q.t - p.t)
}

const sepal = s =>
  `M0 0 C ${-s * 0.62} ${-s * 0.25}, ${-s * 0.72} ${-s * 0.95}, 0 ${-s * 1.02} C ${s * 0.72} ${-s * 0.95}, ${s * 0.62} ${-s * 0.25}, 0 0Z`

function Floret({ f, offset }) {
  return (
    <g transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.rot.toFixed(0)})`}>
      <g className="petal" style={{ animationDelay: `${(f.delay + offset).toFixed(2)}s` }}>
        {[0, 90, 180, 270].map(r => (
          <path key={r} className="sepal" transform={`rotate(${r})`} fill={f.color} d={sepal(f.s)} />
        ))}
        <circle r={f.s * 0.16} className="eye" />
      </g>
    </g>
  )
}

// Hydrangea leaves: broad ovals with a toothed edge and side veins.
function leafPath(len, wid) {
  const n = 16
  const top = [], bottom = []
  for (let i = 1; i < n; i++) {
    const t = i / n
    const w = wid * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.85)), 0.9)
    const tooth = i % 2 ? 1 : 0.86
    top.push(`${(len * t).toFixed(1)} ${(-w * tooth).toFixed(1)}`)
    bottom.unshift(`${(len * t).toFixed(1)} ${(w * tooth).toFixed(1)}`)
  }
  return `M0 0 L ${top.join(' L ')} L ${len} 0 L ${bottom.join(' L ')} Z`
}

const leaves = [
  { x: 252, y: 470, angle: -24, len: 120, wid: 36 },
  { x: 256, y: 392, angle: 202, len: 104, wid: 32 },
  { x: 249, y: 560, angle: 212, len: 96, wid: 30 },
]

const grass = Array.from({ length: 34 }, (_, i) => {
  const x = 40 + i * 12.5 + ((i * 37) % 9)
  const h = 30 + ((i * 53) % 45)
  const lean = ((i * 29) % 30) - 15
  return { x, h, lean, delay: -((i * 0.37) % 3) }
})

const budRand = rng(3)
const buds = Array.from({ length: 13 }, (_, i) => {
  const a = i * 2.4
  const t = Math.sqrt((i + 0.5) / 13)
  return { x: Math.cos(a) * 15 * t, y: Math.sin(a) * 13 * t, r: 4.2 - t * 1.2 + budRand() }
}).reverse()

const dew = [
  { x: 172, y: 236, r: 4, delay: 3.2 },
  { x: 322, y: 182, r: 3, delay: 3.5 },
  { x: 330, y: 436, r: 3.5, delay: 2.4 },
  { x: 196, y: 388, r: 3, delay: 2.7 },
]

// Closed bud: overlapping green sepals, shown until "Bloom" is tapped.
const sepals = [-50, -25, 0, 25, 50]

const Flower = forwardRef(function Flower(
  { open, seed = 7, palette = 'lime', delay = 0, className = '' },
  ref
) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = name => `${uid}${name}`
  const url = name => `url(#${id(name)})`
  const pal = PALETTES[palette]

  const head = useMemo(() => cluster({ count: 78, rx: 112, ry: 98, size: 21, seed, start: 0.5, spread: 2.2, palette: pal }), [seed, pal])
  const mini = useMemo(() => cluster({ count: 16, rx: 32, ry: 28, size: 11, seed: seed * 3 + 1, start: 1.4, spread: 0.9, palette: pal }), [seed, pal])

  return (
    <svg
      ref={ref}
      className={`flower ${className}${open ? ' open' : ''}`}
      style={{ '--d': `${delay}s`, '--halo': pal.halo }}
      viewBox="50 80 400 570"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label={open ? 'A hydrangea in full bloom' : 'A closed hydrangea bud'}
    >
      <defs>
        <radialGradient id={id('dome')} cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor={pal.dome[0]} />
          <stop offset="1" stopColor={pal.dome[1]} />
        </radialGradient>
        <linearGradient id={id('leaf')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1f6634" />
          <stop offset="1" stopColor="#5fbf62" />
        </linearGradient>
        <radialGradient id={id('core')}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset=".55" stopColor="#ffd84d" />
          <stop offset="1" stopColor="#d9901a" />
        </radialGradient>
        <radialGradient id={id('ground')} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#b6ff4a" stopOpacity=".28" />
          <stop offset="1" stopColor="#b6ff4a" stopOpacity="0" />
        </radialGradient>
        <filter id={id('glow')} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <ellipse className="ground" cx="250" cy="645" rx="230" ry="40" fill={url('ground')} />

      <g className="sway">
        {/* side stems: tight buds on the left, a small young cluster on the right */}
        <path className="stem thin" d="M249 600 C 230 540, 170 520, 150 435" />
        <path className="stem thin" d="M253 520 C 280 470, 350 460, 360 400" />

        <g transform="translate(150 428)">
          {buds.map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={i % 3 ? '#9fdc3a' : '#c6f06a'} stroke="#4f8a1c" strokeWidth=".8" />
          ))}
        </g>

        <g transform="translate(360 388)">
          <ellipse className="dome" style={{ animationDelay: `${delay + 1.2}s` }} rx="30" ry="26" fill={url('dome')} />
          {mini.map((f, i) => <Floret key={i} f={f} offset={delay} />)}
        </g>

        <path className="stem" d="M250 650 C 238 545, 275 455, 255 355 S 246 262, 250 225" />

        {leaves.map((l, i) => (
          <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.angle})`}>
            <path className="leaf" fill={url('leaf')} d={leafPath(l.len, l.wid)} />
            <path className="rib" d={`M2 0 L ${l.len * 0.95} 0`} />
            {[0.25, 0.45, 0.65].map(p => (
              <path key={p} className="rib" d={`M${l.len * p} 0 Q ${l.len * (p + 0.08)} ${-l.wid * 0.4} ${l.len * (p + 0.2)} ${-l.wid * 0.62} M${l.len * p} 0 Q ${l.len * (p + 0.08)} ${l.wid * 0.4} ${l.len * (p + 0.2)} ${l.wid * 0.62}`} />
            ))}
          </g>
        ))}

        <g className="head">
          <circle className="halo" cx="250" cy="215" r="125" filter={url('glow')} />
          <g transform="translate(250 215)">
            {/* dark dome fills the gaps between florets so the head looks full and round */}
            <ellipse className="dome" rx="108" ry="95" fill={url('dome')} />
            {head.map((f, i) => <Floret key={i} f={f} offset={delay} />)}
            <g className="bud">
              <ellipse rx="26" ry="30" cy="-4" fill="#9fdc3a" />
              {sepals.map(a => (
                <path key={a} transform={`rotate(${a})`} fill={a ? '#4f9a24' : '#5fae2a'} stroke="#2f6b14" strokeWidth=".8"
                  d="M0 26 C -20 10 -18 -22 0 -40 C 18 -22 20 10 0 26Z" />
              ))}
            </g>
          </g>
        </g>

        {dew.map((d, i) => (
          <g key={i} className="dew" style={{ animationDelay: `${d.delay + delay}s` }}>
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
})

export default Flower
