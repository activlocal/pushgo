'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useGame } from '@/components/GameProvider'
import CouponCard from '@/components/CouponCard'

export default function CouponPage({ params }: { params: { slug: string } }) {
  const { state } = useGame()
  const router    = useRouter()

  useEffect(() => {
    if (!state.couponCode) router.replace(`/${params.slug}`)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!state.couponCode || !state.wonReward || !state.availableAt) return null

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-5 py-10"
      style={{ background: 'linear-gradient(160deg,#43e97b 0%,#38f9d7 100%)' }}
    >
      <CouponCard
        code={state.couponCode}
        rewardName={state.wonReward.name}
        availableAt={state.availableAt}
        participantName={state.participantName}
      />
    </main>
  )
}
