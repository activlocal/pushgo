'use client'

import { motion } from 'framer-motion'
import CountdownTimer from './CountdownTimer'

interface Props {
  code: string
  rewardName: string
  availableAt: string
  participantName: string
}

export default function CouponCard({ code, rewardName, availableAt, participantName }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="bg-white rounded-3xl p-7 w-full max-w-sm shadow-2xl text-center"
    >
      <div className="text-5xl mb-3">🎊</div>
      <h2 className="font-display text-green-dark text-2xl mb-1">
        {participantName ? `Bravo ${participantName} !` : 'Cadeau réservé !'}
      </h2>

      <p className="text-gray-400 text-sm mb-4">Votre lot</p>

      <div className="bg-gradient-to-r from-green-light to-green rounded-2xl py-3 px-4 mb-5">
        <span className="font-black text-white text-xl drop-shadow">{rewardName}</span>
      </div>

      {/* Dashed coupon code */}
      <div className="border-2 border-dashed border-green rounded-2xl py-3 px-4 mb-6 bg-green/5">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Votre code</p>
        <p className="font-mono font-black text-green-dark text-2xl tracking-[0.2em]">{code}</p>
      </div>

      <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">⏱ Disponible dans</p>
      <div className="flex justify-center mb-6">
        <CountdownTimer availableAt={availableAt} />
      </div>

      <p className="text-gray-500 text-sm leading-relaxed">
        Votre cadeau sera disponible <strong>demain</strong>.<br />
        Revenez chez <strong>Pokhawai Montpellier</strong> pour le récupérer.
      </p>

      <p className="text-gray-300 text-xs mt-4">Montrez ce code au comptoir 🌺</p>
    </motion.div>
  )
}
