'use client'

import { useGame } from '@/components/GameProvider'
import LeadForm from '@/components/LeadForm'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function FormPage({ params }: { params: { slug: string } }) {
  const { state } = useGame()
  const router    = useRouter()

  useEffect(() => {
    if (!state.wonReward) router.replace(`/${params.slug}`)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-5 py-10"
      style={{ background: 'linear-gradient(160deg,#4facfe 0%,#00f2fe 100%)' }}
    >
      <LeadForm campaignSlug={params.slug} />
    </main>
  )
}
