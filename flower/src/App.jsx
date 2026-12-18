import { useRef, useState } from 'react'
import Flower from './Flower.jsx'
import Sky from './Sky.jsx'
import Card from './Card.jsx'

const BLOOM_DONE = 3200 // ms after tapping "Bloom" when the dome is fully open

export default function App() {
  const [blooms, setBlooms] = useState(0) // how many times "Bloom" was tapped
  const [card, setCard] = useState(false)
  const sky = useRef(null)
  const flower = useRef(null)
  const timer = useRef(0)

  const bloom = () => {
    setBlooms(n => n + 1)
    sky.current?.bloom()
    // celebrate with a burst of hearts from the flower once it has opened
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      const r = flower.current?.querySelector('.halo')?.getBoundingClientRect()
      if (r) sky.current?.burst(r.left + r.width / 2, r.top + r.height / 2, 30)
    }, BLOOM_DONE)
  }

  const stop = e => e.stopPropagation()

  return (
    <div className="app" onPointerDown={e => blooms && sky.current?.burst(e.clientX, e.clientY)}>
      <Sky ref={sky} />
      <main>
        {/* a new key remounts the flower, so tapping Bloom again replays the bloom */}
        <Flower key={blooms} ref={flower} open={blooms > 0} />
        <nav className="actions">
          <button type="button" className={`bloom${blooms ? '' : ' call'}`} onPointerDown={stop} onClick={bloom}>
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
