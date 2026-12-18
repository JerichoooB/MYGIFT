import { useRef, useState } from 'react'
import Flower from './Flower.jsx'
import Meadow from './Meadow.jsx'
import Sky from './Sky.jsx'
import Card from './Card.jsx'

const BLOOM_DONE = 3200 // ms after tapping "Bloom" when the main dome is fully open

// Hydrangeas on either side of the main one, from the center outward. They only
// show on wider screens (see .garden in styles.css) and bloom in a ripple.
const companions = [
  { seed: 11, palette: 'cream', delay: 0.35, ring: 1 },
  { seed: 23, palette: 'lime', delay: 0.7, ring: 2 },
  { seed: 31, palette: 'cream', delay: 1.05, ring: 3 },
  { seed: 47, palette: 'lime', delay: 1.4, ring: 4 },
]

export default function App() {
  const [blooms, setBlooms] = useState(0) // how many times "Bloom" was tapped
  const [card, setCard] = useState(false)
  const sky = useRef(null)
  const flower = useRef(null)
  const timer = useRef(0)

  const bloom = () => {
    setBlooms(n => n + 1)
    sky.current?.bloom()
    // celebrate with a burst of hearts from the main flower once it has opened
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      const r = flower.current?.querySelector('.halo')?.getBoundingClientRect()
      if (r) sky.current?.burst(r.left + r.width / 2, r.top + r.height / 2, 30)
    }, BLOOM_DONE)
  }

  const stop = e => e.stopPropagation()
  const open = blooms > 0
  const side = (c, flip) => (
    <Flower
      key={`${c.seed}${flip}`}
      open={open}
      seed={flip ? c.seed + 100 : c.seed}
      palette={flip ? (c.palette === 'lime' ? 'cream' : 'lime') : c.palette}
      delay={c.delay}
      className={`side ring${c.ring}${flip ? '' : ' flip'}`}
    />
  )

  return (
    <div className="app" onPointerDown={e => open && sky.current?.burst(e.clientX, e.clientY)}>
      <Sky ref={sky} />
      <main>
        {/* a new key remounts the garden, so tapping Bloom again replays the bloom */}
        <div className="garden" key={blooms}>
          {[...companions].reverse().map(c => side(c, false))}
          <Flower ref={flower} open={open} className="main" />
          {companions.map(c => side(c, true))}
          <Meadow open={open} />
        </div>
        <nav className="actions">
          <button type="button" className={`bloom${open ? '' : ' call'}`} onPointerDown={stop} onClick={bloom}>
            Bloom
          </button>
          <button type="button" className="openme" onPointerDown={stop} onClick={() => setCard(true)}>
            Open me
          </button>
        </nav>
      </main>
      {card && <Card onClose={() => setCard(false)} />}
    </div>
  )
}
