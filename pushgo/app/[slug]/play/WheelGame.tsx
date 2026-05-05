'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import RewardWheel, { WheelReward } from '@/components/RewardWheel'
import { useGame } from '@/components/GameProvider'

interface Props {
  campaignSlug: string
  campaignId: string
  rewards: WheelReward[]
}

export default function WheelGame({ campaignSlug, campaignId, rewards }: Props) {
  const router = useRouter()
  const { setWonReward } = useGame()

  const [pickedIndex, setPickedIndex] = useState<number | null>(null)
  const [pickedReward, setPicked]      = useState<{ id: string; name: string } | null>(null)
  const [playId, setPlayId]            = useState<string | null>(null)
  const [loading, setLoading]          = useState(false)
  const [error, setError]              = useState('')
  const [hasSpun, setHasSpun]          = useState(false)

  async function handleSpin() {
    if (hasSpun || loading) return
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/spin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaignId }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'Erreur serveur'); return }

      const idx = rewards.findIndex((r) => r.id === data.rewardId)
      setPicked({ id: data.rewardId, name: data.rewardName })
      setPlayId(data.playId)
      setPickedIndex(idx >= 0 ? idx : 0)
      setHasSpun(true)
    } catch {
      setError('Erreur réseau, réessayez.')
    } finally {
      setLoading(false)
    }
  }

  function handleSpinEnd() {
    if (!pickedReward || !playId) return
    setWonReward(pickedReward, playId)
    setTimeout(() => router.push(`/${campaignSlug}/result`), 600)
  }

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-5 py-10 text-center"
      style={{ background: 'linear-gradient(160deg,#0f3460 0%,#533483 100%)' }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-white text-3xl mb-1 drop-shadow"
      >
        🎡 Lancez la roue PushGo
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-white/75 text-sm mb-8"
      >
        100% gagnant aujourd'hui !
      </motion.p>

      <RewardWheel
        rewards={rewards}
        pickedIndex={pickedIndex}
        onSpinEnd={handleSpinEnd}
        disabled={loading}
      />

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleSpin}
        disabled={hasSpun || loading}
        className="mt-8 w-full max-w-xs py-5 rounded-full font-body font-black text-xl
                   bg-gradient-to-r from-coral to-orange-400 text-white
                   shadow-2xl shadow-coral/40 disabled:opacity-50 transition-opacity btn-tap"
      >
        {loading ? '⏳ Tirage en cours…' : '🎰 Lancer la roulette !'}
      </motion.button>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-300 text-sm mt-4 font-semibold"
        >
          ⚠️ {error}
        </motion.p>
      )}
    </main>
  )
}
