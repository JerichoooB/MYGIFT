import { useRef, useState } from 'react'
import Flower from './Flower.jsx'
import Sky from './Sky.jsx'

export default function App() {
  const [bloom, setBloom] = useState(0)
  const sky = useRef(null)

  return (
    <div className="app" onPointerDown={e => sky.current?.burst(e.clientX, e.clientY)}>
      <Sky ref={sky} />
      {/* changing the key remounts everything, which replays all the animations */}
      <main key={bloom}>
        <header>
          <h1>For you</h1>
          <p>Something that blooms every time you look at it.</p>
        </header>
        <Flower />
        <button
          type="button"
          onPointerDown={e => e.stopPropagation()}
          onClick={() => setBloom(b => b + 1)}
        >
          Bloom again
        </button>
      </main>
    </div>
  )
}
