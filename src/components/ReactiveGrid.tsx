import { useEffect, useRef } from 'react'

function ReactiveGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    // With "reduce motion" turned on, the grid stays flat and never follows the pointer.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let width = 0
    let height = 0
    let pointer = { x: -500, y: -500 }
    const current = { x: -500, y: -500 }
    // Draws only while the bend is still catching up with the pointer, then stops until the next move.
    const start = () => { if (!frame) frame = requestAnimationFrame(draw) }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      start()
    }
    const move = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
      start()
    }
    // The pointer left the window when it moves out to no element at all.
    const leave = (event: PointerEvent) => {
      if (event.relatedTarget) return
      pointer = { x: -500, y: -500 }
      start()
    }
    const bend = (x: number, y: number) => {
      const dx = x - current.x
      const dy = y - current.y
      const distance = Math.hypot(dx, dy)
      const influence = Math.max(0, 1 - distance / 310) ** 2 * 32
      return distance ? { x: x + (dx / distance) * influence, y: y + (dy / distance) * influence } : { x, y }
    }
    const draw = () => {
      current.x += (pointer.x - current.x) * 0.1
      current.y += (pointer.y - current.y) * 0.1
      const settled = Math.abs(pointer.x - current.x) < 0.1 && Math.abs(pointer.y - current.y) < 0.1
      if (settled) {
        current.x = pointer.x
        current.y = pointer.y
      }
      context.clearRect(0, 0, width, height)
      context.strokeStyle = 'rgba(235, 238, 237, 0.115)'
      context.lineWidth = 1
      const gap = 78
      for (let x = -gap; x < width + gap; x += gap) {
        context.beginPath()
        for (let y = -gap; y < height + gap; y += 20) {
          const point = bend(x, y)
          if (y === -gap) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        }
        context.stroke()
      }
      for (let y = -gap; y < height + gap; y += gap) {
        context.beginPath()
        for (let x = -gap; x < width + gap; x += 20) {
          const point = bend(x, y)
          if (x === -gap) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        }
        context.stroke()
      }
      frame = settled ? 0 : requestAnimationFrame(draw)
    }
    resize()
    window.addEventListener('resize', resize)
    if (!still) {
      window.addEventListener('pointermove', move)
      document.addEventListener('pointerout', leave)
    }
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', leave)
    }
  }, [])
  return <canvas className="reactive-grid" ref={canvasRef} aria-hidden="true" />
}

export default ReactiveGrid
