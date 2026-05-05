import { GameProvider } from '@/components/GameProvider'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'

export default async function CampaignLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { slug: string }
}) {
  const campaign = await prisma.campaign.findUnique({
    where: { slug: params.slug },
    include: { restaurant: true },
  })

  if (!campaign || !campaign.isActive) notFound()

  return (
    <GameProvider campaignSlug={params.slug}>
      {children}
    </GameProvider>
  )
}
