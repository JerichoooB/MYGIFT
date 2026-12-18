import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

const COLORS = ['#ff7aa8', '#ffc2d8', '#ffd36e', '#e2456f']

function drawHeart(cx, h) {
  cx.save()
  cx.globalAlpha = Math.max(h.life, 0)
  cx.fillStyle = h.color
  cx.translate(h.x, h.y)
  cx.scale(h.size, h.size)
  cx.beginPath()
  cx.moveTo(0, 3)
  cx.bezierCurveTo(-6, -2, -3, -8, 0, -4)
  cx.bezierCurveTo(3, -8, 6, -2, 0, 3)
  cx.fill()
  cx.restore()
}

// Full-screen canvas: drifting fireflies, plus heart bursts on tap.
const Sky = forwardRef(function Sky(_, ref) {
  const canvas = useRef(null)
  const hearts = useRef([])

  useImperativeHandle(ref, () => ({
    burst(x, y) {
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2
        const v = Math.random() * 3 + 1.5
        hearts.current.push({
          x, y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 2,
          size: Math.random() * 1.4 + 1,
          life: 1,
          color: COLORS[i % COLORS.length],
        })
      }
    },
  }))

  useEffect(() => {
    const cv = canvas.current
    const cx = cv.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, frame = 0

    const resize = () => {
      const r = devicePixelRatio || 1
      W = innerWidth
      H = innerHeight
      cv.width = W * r
      cv.height = H * r
      cx.setTransform(r, 0, 0, r, 0, 0)
    }
    resize()
    addEventListener('resize', resize)

    const dots = Array.from({ length: 60 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 2 + 0.6,
      speed: Math.random() * 0.0004 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }))

    const draw = t => {
      cx.clearRect(0, 0, W, H)
      cx.shadowColor = '#ffd36e'
      cx.shadowBlur = 10
      for (const d of dots) {
        if (!still) {
          d.y -= d.speed * 16
          if (d.y < -0.02) { d.y = 1.02; d.x = Math.random() }
        }
        const alpha = 0.35 + 0.45 * Math.sin(t / 900 + d.phase)
        cx.fillStyle = `rgba(255,220,140,${alpha})`
        cx.beginPath()
        cx.arc(d.x * W + Math.sin(t / 2000 + d.phase) * 12, d.y * H, d.r, 0, Math.PI * 2)
        cx.fill()
      }
      cx.shadowBlur = 0

      hearts.current = hearts.current.filter(h => h.life > 0)
      for (const h of hearts.current) {
        h.x += h.vx
        h.y += h.vy
        h.vy += 0.08
        h.vx *= 0.98
        h.life -= 0.015
        drawHeart(cx, h)
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvas} className="sky" />
})

export default Sky
