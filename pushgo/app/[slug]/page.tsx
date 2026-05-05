import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import LandingClient from './LandingClient'

export default async function LandingPage({ params }: { params: { slug: string } }) {
  const campaign = await prisma.campaign.findUnique({
    where: { slug: params.slug },
    include: { restaurant: true },
  })
  if (!campaign || !campaign.isActive) notFound()

  return (
    <LandingClient
      restaurantName={campaign.restaurant.name}
      restaurantCity={campaign.restaurant.city}
      campaignSlug={params.slug}
    />
  )
}
