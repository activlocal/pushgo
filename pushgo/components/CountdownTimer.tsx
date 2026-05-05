'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, '0')
}

export default function CountdownTimer({ availableAt }: { availableAt: string }) {
  const [diff, setDiff] = useState(0)

  useEffect(() => {
    const target = new Date(availableAt).getTime()
    const tick = () => setDiff(Math.max(0, target - Date.now()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [availableAt])

  const h  = Math.floor(diff / 3_600_000)
  const m  = Math.floor((diff % 3_600_000) / 60_000)
  const s  = Math.floor((diff % 60_000) / 1_000)

  const Unit = ({ value, label }: { value: string; label: string }) => (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/20 rounded-2xl w-16 h-16 flex items-center justify-center"
      >
        <span className="font-display text-3xl text-white drop-shadow">{value}</span>
      </motion.div>
      <span className="text-white/60 text-xs mt-1 uppercase tracking-widest">{label}</span>
    </div>
  )

  return (
    <div className="flex gap-3 items-end">
      <Unit value={pad(h)} label="h" />
      <span className="font-display text-3xl text-white mb-4">:</span>
      <Unit value={pad(m)} label="min" />
      <span className="font-display text-3xl text-white mb-4">:</span>
      <Unit value={pad(s)} label="sec" />
    </div>
  )
}
