import { useRef, useState } from 'react'
import Flower from './Flower.jsx'
import Sky from './Sky.jsx'
import Card from './Card.jsx'

const BLOOM_DONE = 3200 // ms after tapping "Bloom" when the dome is fully open
const CARD_AT = BLOOM_DONE + 900 // the card slides in just after the hearts

export default function App() {
  const [open, setOpen] = useState(false)
  const [card, setCard] = useState(null) // null: not yet, true: showing, false: closed
  const sky = useRef(null)
  const flower = useRef(null)

  const openMe = () => {
    setOpen(true)
    sky.current?.bloom()
    // celebrate with a burst of hearts from the flower once it has opened
    setTimeout(() => {
      const r = flower.current?.querySelector('.halo')?.getBoundingClientRect()
      if (r) sky.current?.burst(r.left + r.width / 2, r.top + r.height / 2, 30)
    }, BLOOM_DONE)
    setTimeout(() => setCard(true), CARD_AT)
  }

  return (
    <div className="app" onPointerDown={e => open && sky.current?.burst(e.clientX, e.clientY)}>
      <Sky ref={sky} />
      <main>
        <div className="top">
          {card === false ? (
            <button type="button" className="again" onPointerDown={e => e.stopPropagation()} onClick={() => setCard(true)}>
              Lhynette
            </button>
          ) : (
            <button
              type="button"
              className={open ? 'gone' : ''}
              disabled={open}
              onPointerDown={e => e.stopPropagation()}
              onClick={openMe}
            >
              Bloom
            </button>
          )}
        </div>
        <Flower ref={flower} open={open} />
      </main>
      {card && <Card onClose={() => setCard(false)} />}
    </div>
  )
}
