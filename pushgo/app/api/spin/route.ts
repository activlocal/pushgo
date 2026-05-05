import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { pickReward } from '@/lib/wheel'
import { trackEvent } from '@/lib/tracking'
import { getClientIp } from '@/lib/antiabuse'

export async function POST(req: NextRequest) {
  try {
    const { campaignId } = await req.json()
    if (!campaignId) return NextResponse.json({ error: 'campaignId requis' }, { status: 400 })

    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      include: { rewards: { where: { isActive: true } } },
    })
    if (!campaign || !campaign.isActive)
      return NextResponse.json({ error: 'Campagne introuvable' }, { status: 404 })

    if (!campaign.rewards.length)
      return NextResponse.json({ error: 'Aucun lot disponible' }, { status: 400 })

    const ip      = getClientIp(req)
    const reward  = pickReward(campaign.rewards)

    const play = await prisma.play.create({
      data: {
        campaignId: campaign.id,
        rewardId:   reward.id,
        ipAddress:  ip,
      },
    })

    await trackEvent({ type: 'WHEEL_COMPLETED', campaignId: campaign.id, ipAddress: ip, metadata: { rewardId: reward.id } })

    return NextResponse.json({ playId: play.id, rewardId: reward.id, rewardName: reward.name })
  } catch (err) {
    console.error('[api/spin]', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
