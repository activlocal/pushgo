'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export interface GameState {
  campaignSlug: string
  googleClicked: boolean
  wonReward: { id: string; name: string } | null
  playId: string | null
  couponCode: string | null
  availableAt: string | null
  participantName: string
}

interface GameContextValue {
  state: GameState
  setGoogleClicked: () => void
  setWonReward: (reward: { id: string; name: string }, playId: string) => void
  setCoupon: (code: string, availableAt: string) => void
  setParticipantName: (name: string) => void
}

const GameContext = createContext<GameContextValue | null>(null)

export function GameProvider({
  children,
  campaignSlug,
}: {
  children: ReactNode
  campaignSlug: string
}) {
  const [state, setState] = useState<GameState>({
    campaignSlug,
    googleClicked: false,
    wonReward: null,
    playId: null,
    couponCode: null,
    availableAt: null,
    participantName: '',
  })

  return (
    <GameContext.Provider
      value={{
        state,
        setGoogleClicked: () => setState((s) => ({ ...s, googleClicked: true })),
        setWonReward: (reward, playId) =>
          setState((s) => ({ ...s, wonReward: reward, playId })),
        setCoupon: (couponCode, availableAt) =>
          setState((s) => ({ ...s, couponCode, availableAt })),
        setParticipantName: (participantName) =>
          setState((s) => ({ ...s, participantName })),
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be inside GameProvider')
  return ctx
}
