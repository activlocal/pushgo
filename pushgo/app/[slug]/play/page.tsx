import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import WheelGame from './WheelGame'

export default async function PlayPage({ params }: { params: { slug: string } }) {
  const campaign = await prisma.campaign.findUnique({
    where: { slug: params.slug },
    include: {
      rewards: { where: { isActive: true } },
    },
  })
  if (!campaign) notFound()

  const rewards = campaign.rewards.map((r) => ({
    id: r.id,
    name: r.name,
    probability: r.probability,
  }))

  return <WheelGame campaignSlug={params.slug} campaignId={campaign.id} rewards={rewards} />
}
