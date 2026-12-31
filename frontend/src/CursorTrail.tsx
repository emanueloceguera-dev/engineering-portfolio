import { useEffect, useRef } from 'react'

type Sample = { x: number; y: number; time: number }

export default function CursorTrail() {
  const layer = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = layer.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')

    const samples: Sample[] = []
    let frame = 0
    let color = ''

    const clear = () => {
      cancelAnimationFrame(frame)
      frame = 0
      samples.length = 0
      ctx.clearRect(0, 0, innerWidth, innerHeight)
    }
    const resize = () => {
      clear()
      const scale = Math.min(devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * scale)
      canvas.height = Math.round(innerHeight * scale)
      ctx.scale(scale, scale)
      ctx.lineCap = 'round'
    }

    const draw = (now: number) => {
      const lifetime = 720
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      while (samples.length && now - samples[0].time > lifetime) samples.shift()
      if (samples.length < 2) {
        frame = 0
        return
      }
      ctx.strokeStyle = color
      // Offset the lighter stroke along the curve's normal as the wake spreads.
      for (const wake of [false, true]) {
        let x = samples[0].x,
          y = samples[0].y
        let startX = x,
          startY = y
        for (let i = 1; i < samples.length; i++) {
          const point = samples[i]
          const age = Math.max(0, (now - point.time) / lifetime)
          const next = samples[i + 1] ?? point
          const dx = next.x - samples[i - 1].x
          const dy = next.y - samples[i - 1].y
          const offset =
            ((wake ? 11 : -2) *
              Math.sin(age * Math.PI * 0.85)) /
            Math.max(1, Math.hypot(dx, dy))
          const endX = point.x - dy * offset
          const endY = point.y + dx * offset
          const midX = i === samples.length - 1 ? endX : (x + endX) / 2
          const midY = i === samples.length - 1 ? endY : (y + endY) / 2
          ctx.lineWidth = (wake ? 1.4 : 3.2) * (1 - age) + 0.15
          ctx.globalAlpha = (wake ? 0.45 : 0.89) * (1 - age) ** 1.4
          ctx.beginPath()
          ctx.moveTo(startX, startY)
          ctx.quadraticCurveTo(x, y, midX, midY)
          ctx.stroke()
          startX = midX
          startY = midY
          x = endX
          y = endY
        }
      }
      frame = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => {
      if (reduced.matches || e.pointerType === 'touch') return
      const time = performance.now()
      const last = samples.at(-1)
      if (last && time - last.time > 300) clear()
      samples.push({ x: e.clientX, y: e.clientY, time })
      if (samples.length > 160) samples.shift()
      if (!frame) {
        color = getComputedStyle(canvas).color
        frame = requestAnimationFrame(draw)
      }
    }
    resize()
    window.addEventListener('pointermove', move)
    window.addEventListener('blur', clear)
    window.addEventListener('resize', resize)
    document.documentElement.addEventListener('pointerleave', clear)
    reduced.addEventListener('change', clear)
    return () => {
      clear()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', clear)
      window.removeEventListener('resize', resize)
      document.documentElement.removeEventListener('pointerleave', clear)
      reduced.removeEventListener('change', clear)
    }
  }, [])
  return <canvas className="cursorTrail" ref={layer} aria-hidden="true" />
}
