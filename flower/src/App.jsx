import { useEffect, useRef, useState } from 'react'
import Flower from './Flower.jsx'
import Sky from './Sky.jsx'

const NAME = 'Lhynette May'
const NAME_START = 5.6 // seconds, after the flower has opened

function Heart() {
  return (
    <svg className="beat" viewBox="0 0 24 22" aria-hidden="true">
      <path d="M12 21 C 4 15 0 11 0 6.5 A 6 6 0 0 1 12 4 A 6 6 0 0 1 24 6.5 C 24 11 20 15 12 21Z" />
    </svg>
  )
}

export default function App() {
  const [bloom, setBloom] = useState(0)
  const sky = useRef(null)
  const love = useRef(null)

  // When "I love you" appears, celebrate with a burst of hearts from it.
  useEffect(() => {
    const t = setTimeout(() => {
      const r = love.current?.getBoundingClientRect()
      if (r) sky.current?.burst(r.left + r.width / 2, r.top + r.height / 2, 28)
    }, (NAME_START + NAME.length * 0.07 + 0.9) * 1000)
    return () => clearTimeout(t)
  }, [bloom])

  return (
    <div className="app" onPointerDown={e => sky.current?.burst(e.clientX, e.clientY)}>
      <Sky ref={sky} />
      {/* changing the key remounts everything, which replays all the animations */}
      <main key={bloom}>
        <header>
          <p className="to">To my Future Wife,</p>
          <h1 aria-label={NAME}>
            {[...NAME].map((ch, i) => (
              <span key={i} aria-hidden="true" style={{ animationDelay: `${(NAME_START + i * 0.07).toFixed(2)}s` }}>
                {ch === ' ' ? '\u00a0' : ch}
              </span>
            ))}
          </h1>
        </header>

        <Flower />

        <footer>
          <p className="love" ref={love}>
            I love you <Heart />
          </p>
          <button
            type="button"
            onPointerDown={e => e.stopPropagation()}
            onClick={() => setBloom(b => b + 1)}
          >
            Bloom again
          </button>
        </footer>
      </main>
    </div>
  )
}
