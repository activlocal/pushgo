'use client'

import { useRef, useEffect, useCallback, useState } from 'react'
import { motion } from 'framer-motion'

export interface WheelReward {
  id: string
  name: string
  probability: number
}

interface Props {
  rewards: WheelReward[]
  pickedIndex: number | null   // set by parent after server pick
  onSpinEnd: () => void
  disabled: boolean
}

const COLORS = [
  '#e63946', '#f4a261', '#2a9d8f', '#e9c46a',
  '#6f4e37', '#52b788', '#f77f00',
]
const TEXT_COLOR = '#fff'

export default function RewardWheel({ rewards, pickedIndex, onSpinEnd, disabled }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rotRef    = useRef(0)
  const rafRef    = useRef<number>(0)
  const [spinning, setSpinning] = useState(false)

  const n   = rewards.length
  const arc = (2 * Math.PI) / n

  const draw = useCallback((angle: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const cx = canvas.width / 2
    const cy = canvas.height / 2
    const r  = cx - 4

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    rewards.forEach((reward, i) => {
      const start = angle + i * arc - Math.PI / 2
      const end   = start + arc

      // Slice
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.fillStyle   = COLORS[i % COLORS.length]
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.4)'
      ctx.lineWidth   = 2
      ctx.stroke()

      // Label
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(start + arc / 2)
      ctx.fillStyle  = TEXT_COLOR
      ctx.font       = 'bold 11px Nunito, sans-serif'
      ctx.textAlign  = 'right'
      const label = reward.name.length > 14 ? reward.name.slice(0, 14) + '…' : reward.name
      ctx.fillText(label, r - 10, 4)
      ctx.restore()
    })

    // Centre hub
    ctx.beginPath()
    ctx.arc(cx, cy, 22, 0, 2 * Math.PI)
    ctx.fillStyle   = '#fff'
    ctx.fill()
    ctx.strokeStyle = 'rgba(0,0,0,0.15)'
    ctx.lineWidth   = 3
    ctx.stroke()
    ctx.fillStyle  = '#1db954'
    ctx.font       = 'bold 10px Nunito, sans-serif'
    ctx.textAlign  = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('GO!', cx, cy)
  }, [rewards, arc])

  useEffect(() => { draw(0) }, [draw])

  useEffect(() => {
    if (pickedIndex === null || spinning) return

    setSpinning(true)

    const targetAngle = -(pickedIndex * arc + arc / 2) + Math.PI / 2
    const spins       = 6 + Math.random() * 3
    const totalDelta  = spins * 2 * Math.PI + targetAngle - (rotRef.current % (2 * Math.PI))
    const duration    = 4800
    const startTime   = performance.now()
    const startRot    = rotRef.current

    const animate = (now: number) => {
      const t    = Math.min((now - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 4) // easeOutQuart
      rotRef.current = startRot + totalDelta * ease
      draw(rotRef.current)

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setSpinning(false)
        onSpinEnd()
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [pickedIndex]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Pointer arrow */}
      <motion.div
        animate={spinning ? { y: [0, -4, 0] } : {}}
        transition={{ repeat: Infinity, duration: 0.3 }}
        className="absolute -top-5 left-1/2 -translate-x-1/2 text-3xl z-10 drop-shadow-lg"
      >
        ▼
      </motion.div>

      {/* Glow ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: 296, height: 296,
          background: 'radial-gradient(circle, rgba(255,193,7,0.25) 0%, transparent 70%)',
          animation: spinning ? 'pulse 1s ease-in-out infinite' : 'none',
        }}
      />

      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="rounded-full"
        style={{
          boxShadow: '0 0 0 8px rgba(255,255,255,0.15), 0 20px 60px rgba(0,0,0,0.5)',
          opacity: disabled && !spinning ? 0.7 : 1,
        }}
      />
    </div>
  )
}
