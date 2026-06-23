"use client"

import { useEffect, useRef } from "react"

interface SparklesProps {
  className?: string
  density?: number
  color?: string
  speed?: number
}

export function Sparkles({ className, density = 800, color = "#FFFFFF", speed = 1 }: SparklesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    
    // Set canvas to full container size
    const resizeCanvas = () => {
      if (!canvas.parentElement) return
      canvas.width = canvas.parentElement.offsetWidth
      canvas.height = canvas.parentElement.offsetHeight
    }
    
    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()

    const particles = Array.from({ length: density }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5 * speed,
      vy: (Math.random() * 0.5 + 0.2) * speed * 2,
      size: Math.random() * 2 + 1,
      opacity: Math.random(),
    }))

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.opacity -= 0.002
        if (p.opacity <= 0) p.opacity = 1
        
        // respawn at top if it goes off bottom
        if (p.y > canvas.height) {
          p.y = 0
          p.x = Math.random() * canvas.width
        }
        
        ctx.fillStyle = color
        ctx.globalAlpha = p.opacity
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2)
        ctx.fill()
      })
      
      animationFrameId = requestAnimationFrame(render)
    }
    
    render()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [density, color, speed])

  return (
    <canvas 
      ref={canvasRef} 
      className={className} 
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} 
    />
  )
}
