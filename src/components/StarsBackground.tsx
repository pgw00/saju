import { useEffect, useRef } from 'react'

export default function StarsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    type Star = { x: number; y: number; r: number; a: number; speed: number }
    let stars: Star[] = []
    let rafId: number

    function resize() {
      canvas!.width = window.innerWidth
      canvas!.height = window.innerHeight
    }

    function initStars() {
      stars = Array.from({ length: 220 }, () => ({
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random(),
        speed: Math.random() * 0.003 + 0.001,
      }))
    }

    function draw() {
      ctx.clearRect(0, 0, canvas!.width, canvas!.height)
      stars.forEach((s) => {
        s.a += s.speed
        const alpha = ((Math.sin(s.a) + 1) / 2) * 0.7 + 0.1
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201,168,76,${alpha})`
        ctx.fill()
      })
      rafId = requestAnimationFrame(draw)
    }

    resize()
    initStars()
    draw()

    const onResize = () => { resize(); initStars() }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}
    />
  )
}
