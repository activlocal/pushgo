'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useGame } from '@/components/GameProvider'

interface Props {
  restaurantName: string
  googleReviewUrl: string
  campaignSlug: string
}

export default function GoogleStepClient({ restaurantName, googleReviewUrl, campaignSlug }: Props) {
  const router = useRouter()
  const { setGoogleClicked } = useGame()

  function handleGoogleClick() {
    setGoogleClicked()
    // Track event (fire-and-forget)
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'GOOGLE_REVIEW_CLICKED', campaignSlug }),
    }).catch(() => {})

    window.open(googleReviewUrl, '_blank')
    // After returning from Google, allow to continue
    setTimeout(() => router.push(`/${campaignSlug}/play`), 800)
  }

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-5 py-10"
      style={{ background: 'linear-gradient(160deg,#1a1a2e 0%,#16213e 100%)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-8 w-full max-w-sm text-center"
      >
        <div className="text-5xl mb-4">🌺</div>

        <h2 className="font-display text-white text-2xl mb-3">Avant de jouer</h2>

        <p className="text-white/80 text-sm leading-relaxed mb-6">
          Vous avez aimé votre expérience chez <strong className="text-white">{restaurantName}</strong> ?<br />
          Votre avis aide énormément le restaurant à se faire connaître à Montpellier.
        </p>

        {/* Stars */}
        <div className="text-3xl tracking-widest mb-8 select-none">⭐⭐⭐⭐⭐</div>

        <div className="space-y-3">
          {/* Primary CTA */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleGoogleClick}
            className="w-full py-4 rounded-full font-body font-black text-base
                       bg-white text-gray-800 shadow-lg flex items-center justify-center gap-3 btn-tap"
          >
            <GoogleIcon />
            Laisser un avis Google
          </motion.button>

          {/* Secondary / skip */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => router.push(`/${campaignSlug}/play`)}
            className="w-full py-3 rounded-full font-body font-semibold text-sm
                       text-white/60 border border-white/25 hover:bg-white/10 transition-colors btn-tap"
          >
            Continuer vers la roulette →
          </motion.button>
        </div>

        <p className="text-white/35 text-[10px] leading-relaxed mt-6 px-2">
          L'avis Google est facultatif et n'influence pas votre participation ni votre cadeau.
        </p>
      </motion.div>
    </main>
  )
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}
