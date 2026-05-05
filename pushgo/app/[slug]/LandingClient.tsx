'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

interface Props {
  restaurantName: string
  restaurantCity: string
  campaignSlug: string
}

export default function LandingClient({ restaurantName, restaurantCity, campaignSlug }: Props) {
  const router = useRouter()

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-5 py-10 text-center"
      style={{ background: 'linear-gradient(160deg,#0f7a3a 0%,#1db954 45%,#43e97b 100%)' }}
    >
      {/* Palm deco */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl mb-1 select-none"
      >
        🌴🌺🌴
      </motion.div>

      {/* Logo */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, type: 'spring' }}
        className="font-display text-white text-5xl drop-shadow-lg"
      >
        {restaurantName}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-white/70 text-xs uppercase tracking-[0.25em] mt-1 mb-4"
      >
        {restaurantCity}
      </motion.p>

      {/* Gift emoji */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        className="text-7xl my-4 select-none"
      >
        🎁
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-xs"
      >
        <p className="text-white text-2xl font-black leading-tight mb-2">
          Une surprise vous attend 🌺
        </p>
        <p className="text-white/80 text-sm leading-relaxed mb-8">
          Scannez, jouez et gagnez un cadeau chez {restaurantName} {restaurantCity}&nbsp;!
        </p>
      </motion.div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => router.push(`/${campaignSlug}/google-step`)}
        className="w-full max-w-xs py-5 rounded-full font-body font-black text-xl
                   bg-gradient-to-r from-mango to-orange-400 text-gray-900
                   shadow-2xl shadow-mango/40 btn-tap"
      >
        🎯 Jouer maintenant
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-white/50 text-xs mt-5"
      >
        100% gagnant · Zéro obligation
      </motion.p>

      <div className="text-3xl mt-6 select-none opacity-60">🍍🥭🌸</div>
    </main>
  )
}
