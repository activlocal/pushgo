'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useGame } from '@/components/GameProvider'
import ConfettiEffect from '@/components/ConfettiEffect'

export default function ResultPage({ params }: { params: { slug: string } }) {
  const { state } = useGame()
  const router    = useRouter()
  const [fire, setFire] = useState(false)

  useEffect(() => {
    if (!state.wonReward) { router.replace(`/${params.slug}`); return }
    setFire(true)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!state.wonReward) return null

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-5 py-10 text-center"
      style={{ background: 'linear-gradient(160deg,#f093fb 0%,#f5576c 100%)' }}
    >
      <ConfettiEffect trigger={fire} />

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="glass rounded-3xl p-8 w-full max-w-sm text-center"
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-7xl mb-3 select-none"
        >
          🎉
        </motion.div>

        <h2 className="font-display text-white text-3xl mb-2 drop-shadow">Bravo !</h2>
        <p className="text-white/80 text-sm mb-4">Vous avez gagné :</p>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-mango to-orange-400 rounded-2xl py-4 px-5 mb-6"
        >
          <span className="font-black text-gray-900 text-2xl">{state.wonReward.name}</span>
        </motion.div>

        <p className="text-white/70 text-xs mb-5">
          Complétez le formulaire pour réserver votre cadeau
        </p>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push(`/${params.slug}/result/form`)}
          className="w-full py-4 rounded-full font-body font-black text-lg
                     bg-gradient-to-r from-green to-green-light text-white
                     shadow-lg shadow-green/40 btn-tap"
        >
          Réserver mon cadeau 🎁
        </motion.button>
      </motion.div>
    </main>
  )
}
