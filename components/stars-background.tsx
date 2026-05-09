"use client"

import { useEffect, useRef } from "react"

type Star = {
  x: number
  y: number
  size: number
  opacity: number
  speedX: number
  speedY: number
  twinkle: number
}

export function StarsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1

      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const stars: Star[] = []
    const numStars = 150

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.8 + 0.2,
        speedX: Math.random() * 0.16 + 0.04,
        speedY: Math.random() * 0.08 + 0.02,
        twinkle: Math.random() * Math.PI * 2,
      })
    }

    let animationId: number
    let lastTime = performance.now()

    const animate = (time: number) => {
      const delta = Math.min(32, time - lastTime)
      lastTime = time

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      stars.forEach((star) => {
        star.x += star.speedX * delta
        star.y += star.speedY * delta
        star.twinkle += 0.0025 * delta

        if (star.x > window.innerWidth + 12) {
          star.x = -12
          star.y = Math.random() * window.innerHeight
        }

        if (star.y > window.innerHeight + 12) {
          star.y = -12
          star.x = Math.random() * window.innerWidth
        }

        const opacity = Math.max(0.12, Math.min(1, star.opacity + Math.sin(star.twinkle) * 0.25))

        const gradient = ctx.createRadialGradient(
          star.x, star.y, 0,
          star.x, star.y, star.size * 2
        )
        gradient.addColorStop(0, `rgba(200, 180, 255, ${opacity})`)
        gradient.addColorStop(0.5, `rgba(150, 130, 255, ${opacity * 0.5})`)
        gradient.addColorStop(1, "transparent")

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * 0.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: "transparent" }}
    />
  )
}
