'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useGame } from './GameProvider'
import { useRouter } from 'next/navigation'

export default function LeadForm({ campaignSlug }: { campaignSlug: string }) {
  const { state, setCoupon, setParticipantName } = useGame()
  const router = useRouter()

  const [firstName, setFirstName] = useState('')
  const [phone,     setPhone]     = useState('')
  const [email,     setEmail]     = useState('')
  const [optin,     setOptin]     = useState(false)
  const [error,     setError]     = useState('')
  const [loading,   setLoading]   = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')

    if (!firstName.trim())                         return setError('Veuillez entrer votre prénom.')
    if (!phone.trim() || phone.replace(/\D/g,'').length < 10) return setError('Numéro de téléphone invalide.')
    if (!email.trim() || !email.includes('@'))     return setError('Adresse email invalide.')
    if (!state.playId)                             return setError('Session expirée, rechargez la page.')

    setLoading(true)
    try {
      const res = await fetch('/api/coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, phone, email, optin, playId: state.playId }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'Erreur serveur'); return }

      setParticipantName(firstName)
      setCoupon(data.code, data.availableAt)
      router.push(`/${campaignSlug}/coupon`)
    } catch {
      setError('Erreur réseau, réessayez.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-2xl border-2 border-gray-100 font-body text-base ' +
    'focus:outline-none focus:border-green transition-colors placeholder:text-gray-300'

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-7 w-full max-w-sm shadow-2xl"
    >
      <div className="text-4xl mb-2">🎁</div>
      <h2 className="font-display text-green-dark text-2xl mb-1">Réservez votre cadeau</h2>
      <p className="text-gray-400 text-sm mb-6">Quelques infos et c'est à vous !</p>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
            Prénom *
          </label>
          <input
            className={inputClass}
            type="text"
            placeholder="Votre prénom"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
            Téléphone *
          </label>
          <input
            className={inputClass}
            type="tel"
            placeholder="06 xx xx xx xx"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
            Email *
          </label>
          <input
            className={inputClass}
            type="email"
            placeholder="votre@email.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={optin}
            onChange={(e) => setOptin(e.target.checked)}
            className="mt-1 w-4 h-4 accent-green rounded"
          />
          <span className="text-xs text-gray-400 leading-relaxed">
            J'accepte de recevoir les offres de Pokhawai et PushGo
          </span>
        </label>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-coral text-sm text-center mt-3 font-semibold"
        >
          ⚠️ {error}
        </motion.p>
      )}

      <motion.button
        type="submit"
        disabled={loading}
        whileTap={{ scale: 0.97 }}
        className="mt-6 w-full py-4 rounded-full font-body font-black text-lg
                   bg-gradient-to-r from-coral to-orange-400 text-white
                   shadow-lg shadow-coral/40 disabled:opacity-60 transition-opacity"
      >
        {loading ? '⏳ Validation…' : '✅ Valider mon cadeau'}
      </motion.button>
    </motion.form>
  )
}
