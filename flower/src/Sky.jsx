import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

const HEART_COLORS = ['#c6ff4d', '#ff8fb8', '#ffe27a', '#8ee21e', '#ff5c8d']

function drawHeart(cx, h) {
  cx.save()
  cx.globalAlpha = Math.max(h.life, 0)
  cx.fillStyle = h.color
  cx.translate(h.x, h.y)
  cx.rotate(h.spin)
  cx.scale(h.size, h.size)
  cx.beginPath()
  cx.moveTo(0, 3)
  cx.bezierCurveTo(-6, -2, -3, -8, 0, -4)
  cx.bezierCurveTo(3, -8, 6, -2, 0, 3)
  cx.fill()
  cx.restore()
}

function drawPetal(cx, p, W, H) {
  cx.save()
  cx.globalAlpha = 0.75
  cx.translate(p.x * W, p.y * H)
  cx.rotate(p.rot)
  cx.scale(1, Math.abs(Math.sin(p.flip)) * 0.8 + 0.2) // tumbling
  const g = cx.createLinearGradient(0, -p.size, 0, p.size)
  g.addColorStop(0, '#e4ffa6')
  g.addColorStop(1, '#7fd41a')
  cx.fillStyle = g
  // a tiny four-petal hydrangea floret
  for (let k = 0; k < 4; k++) {
    cx.beginPath()
    cx.ellipse(0, -p.size * 0.5, p.size * 0.38, p.size * 0.55, 0, 0, Math.PI * 2)
    cx.fill()
    cx.rotate(Math.PI / 2)
  }
  cx.restore()
}

// Full-screen canvas behind the flowers: moon, twinkling stars, drifting fireflies,
// and after the bloom, falling hydrangea florets and butterflies. Hearts burst on tap.
const Sky = forwardRef(function Sky(_, ref) {
  const canvas = useRef(null)
  const hearts = useRef([])
  const bloomedAt = useRef(null)

  useImperativeHandle(ref, () => ({
    bloom() {
      bloomedAt.current = performance.now()
    },
    burst(x, y, n = 16) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const v = Math.random() * 3.5 + 1.5
        hearts.current.push({
          x, y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 2,
          size: Math.random() * 1.5 + 1,
          spin: (Math.random() - 0.5) * 0.6,
          life: 1,
          color: HEART_COLORS[i % HEART_COLORS.length],
        })
      }
    },
  }))

  useEffect(() => {
    const cv = canvas.current
    const cx = cv.getContext('2d')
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

    const rand = (a, b) => a + Math.random() * (b - a)
    const stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random() * 0.7, r: rand(0.3, 1.2), phase: rand(0, 6.28) }))
    const flies = Array.from({ length: 45 }, () => ({ x: Math.random(), y: Math.random(), r: rand(0.8, 2.4), speed: rand(0.0001, 0.0005), phase: rand(0, 6.28) }))
    const newPetal = top => ({ x: Math.random(), y: top ? rand(-0.2, -0.05) : Math.random(), size: rand(5, 9), rot: rand(0, 6.28), flip: rand(0, 6.28), vy: rand(0.0006, 0.0013), sway: rand(0, 6.28) })
    const petals = Array.from({ length: 10 }, () => newPetal(true))

    // Butterflies appear once the flowers have bloomed, each on its own looping path.
    const butterflies = [
      { cx: 0.34, cy: 0.38, ax: 0.12, ay: 0.08, sx: 0.00021, sy: 0.00034, color: '#eaffc2', size: 9, phase: 0 },
      { cx: 0.66, cy: 0.32, ax: 0.1, ay: 0.09, sx: 0.00018, sy: 0.00029, color: '#ffd1e3', size: 8, phase: 2 },
      { cx: 0.5, cy: 0.55, ax: 0.22, ay: 0.06, sx: 0.00013, sy: 0.00041, color: '#fff3a8', size: 7, phase: 4 },
    ]

    const drawMoon = () => {
      const r = Math.max(14, Math.min(40, Math.min(W, H) * 0.045))
      const x = W * 0.86, y = Math.max(r * 2, H * 0.11)
      const g = cx.createRadialGradient(x, y, r * 0.6, x, y, r * 4)
      g.addColorStop(0, 'rgba(240,255,210,.22)')
      g.addColorStop(1, 'rgba(240,255,210,0)')
      cx.fillStyle = g
      cx.beginPath(); cx.arc(x, y, r * 4, 0, Math.PI * 2); cx.fill()
      cx.fillStyle = '#f6fbe4'
      cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill()
      cx.fillStyle = 'rgba(190,205,170,.35)'
      for (const [dx, dy, rr] of [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.4, 0.12]]) {
        cx.beginPath(); cx.arc(x + dx * r, y + dy * r, rr * r, 0, Math.PI * 2); cx.fill()
      }
    }

    const drawButterfly = (b, t, alpha) => {
      const x = (b.cx + Math.sin(t * b.sx + b.phase) * b.ax) * W
      const y = (b.cy + Math.sin(t * b.sy + b.phase * 1.7) * b.ay) * H
      const dir = Math.cos(t * b.sx + b.phase) >= 0 ? 1 : -1
      const flap = 0.25 + 0.75 * Math.abs(Math.sin(t / 90 + b.phase))
      const s = b.size * Math.max(1, Math.min(W, H) / 700)
      cx.save()
      cx.globalAlpha = alpha
      cx.translate(x, y)
      cx.scale(dir, 1)
      cx.rotate(-0.25)
      cx.shadowColor = b.color
      cx.shadowBlur = 12
      cx.fillStyle = b.color
      for (const side of [-1, 1]) {
        cx.save()
        cx.scale(side * flap, 1)
        cx.beginPath(); cx.ellipse(s * 0.55, -s * 0.35, s * 0.6, s * 0.45, -0.5, 0, Math.PI * 2); cx.fill()
        cx.beginPath(); cx.ellipse(s * 0.4, s * 0.35, s * 0.4, s * 0.32, 0.5, 0, Math.PI * 2); cx.fill()
        cx.restore()
      }
      cx.shadowBlur = 0
      cx.fillStyle = '#3a2a1a'
      cx.beginPath(); cx.ellipse(0, 0, s * 0.09, s * 0.5, 0, 0, Math.PI * 2); cx.fill()
      cx.restore()
    }

    const draw = t => {
      cx.clearRect(0, 0, W, H)
      drawMoon()

      for (const s of stars) {
        cx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t / 1400 + s.phase))
        cx.fillStyle = '#fff'
        cx.beginPath()
        cx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2)
        cx.fill()
      }
      cx.globalAlpha = 1

      cx.shadowColor = '#d8ff6a'
      cx.shadowBlur = 12
      for (const f of flies) {
        f.y -= f.speed * 16
        if (f.y < -0.02) { f.y = 1.02; f.x = Math.random() }
        const alpha = 0.3 + 0.5 * Math.sin(t / 900 + f.phase)
        cx.fillStyle = `rgba(220,255,140,${Math.max(alpha, 0)})`
        cx.beginPath()
        cx.arc(f.x * W + Math.sin(t / 2000 + f.phase) * 14, f.y * H, f.r, 0, Math.PI * 2)
        cx.fill()
      }
      cx.shadowBlur = 0

      // florets start drifting down once the flower has bloomed
      if (bloomedAt.current !== null && t - bloomedAt.current > 2500) {
        for (const p of petals) {
          p.y += p.vy * 16
          p.x += Math.sin(t / 1300 + p.sway) * 0.0006
          p.rot += 0.01
          p.flip += 0.03
          if (p.y > 1.05) Object.assign(p, newPetal(true))
          drawPetal(cx, p, W, H)
        }
      }

      if (bloomedAt.current !== null && t - bloomedAt.current > 3000) {
        const alpha = Math.min(1, (t - bloomedAt.current - 3000) / 1500)
        for (const b of butterflies) drawButterfly(b, t, alpha)
      }

      hearts.current = hearts.current.filter(h => h.life > 0)
      for (const h of hearts.current) {
        h.x += h.vx
        h.y += h.vy
        h.vy += 0.08
        h.vx *= 0.98
        h.life -= 0.013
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
