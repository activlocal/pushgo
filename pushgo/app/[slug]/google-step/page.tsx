import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import GoogleStepClient from './GoogleStepClient'

export default async function GoogleStepPage({ params }: { params: { slug: string } }) {
  const campaign = await prisma.campaign.findUnique({
    where: { slug: params.slug },
    include: { restaurant: true },
  })
  if (!campaign) notFound()

  return (
    <GoogleStepClient
      restaurantName={campaign.restaurant.name}
      googleReviewUrl={campaign.restaurant.googleReviewUrl}
      campaignSlug={params.slug}
    />
  )
}
