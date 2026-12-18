import { useRef, useState } from 'react'
import Flower from './Flower.jsx'
import Sky from './Sky.jsx'

const BLOOM_DONE = 3200 // ms after tapping "Open me" when the dome is fully open

export default function App() {
  const [open, setOpen] = useState(false)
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
  }

  return (
    <div className="app" onPointerDown={e => open && sky.current?.burst(e.clientX, e.clientY)}>
      <Sky ref={sky} />
      <main>
        <div className="top">
          <button
            type="button"
            className={open ? 'gone' : ''}
            disabled={open}
            onPointerDown={e => e.stopPropagation()}
            onClick={openMe}
          >
            Open me
          </button>
        </div>
        <Flower ref={flower} open={open} />
      </main>
    </div>
  )
}
