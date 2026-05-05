'use client'

import { useEffect } from 'react'

export default function ConfettiEffect({ trigger }: { trigger: boolean }) {
  useEffect(() => {
    if (!trigger) return

    // Dynamically import canvas-confetti to avoid SSR issues
    import('canvas-confetti').then((mod) => {
      const confetti = mod.default

      const fire = (particleRatio: number, opts: Record<string, unknown>) => {
        confetti({
          origin: { y: 0.6 },
          ...opts,
          particleCount: Math.floor(200 * particleRatio),
        })
      }

      fire(0.25, { spread: 26, startVelocity: 55, colors: ['#1db954', '#ffc107', '#ff6b6b'] })
      fire(0.2,  { spread: 60, colors: ['#00b4d8', '#f093fb', '#43e97b'] })
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ['#ffc107', '#ff6b6b', '#fff'] })
      fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
      fire(0.1,  { spread: 120, startVelocity: 45 })
    })
  }, [trigger])

  return null
}
