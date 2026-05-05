import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateCouponCode, getAvailableAt } from '@/lib/wheel'
import { trackEvent } from '@/lib/tracking'
import { hasPlayedRecently, getClientIp } from '@/lib/antiabuse'

export async function POST(req: NextRequest) {
  try {
    const { firstName, phone, email, optin, playId } = await req.json()

    // Basic validation
    if (!firstName?.trim() || !phone?.trim() || !email?.trim() || !playId)
      return NextResponse.json({ error: 'Champs obligatoires manquants' }, { status: 400 })

    // Fetch play
    const play = await prisma.play.findUnique({
      where: { id: playId },
      include: { reward: true, campaign: true },
    })
    if (!play) return NextResponse.json({ error: 'Session invalide' }, { status: 400 })
    if (play.participantId)
      return NextResponse.json({ error: 'Ce tirage a déjà été utilisé' }, { status: 409 })

    // Anti-abuse: 1 participation per phone/email per 24h
    const alreadyPlayed = await hasPlayedRecently(phone.trim(), email.trim())
    if (alreadyPlayed)
      return NextResponse.json(
        { error: 'Vous avez déjà participé dans les dernières 24h.' },
        { status: 429 }
      )

    const ip          = getClientIp(req)
    const availableAt = getAvailableAt()

    // Upsert participant (handles duplicates gracefully)
    const participant = await prisma.participant.create({
      data: {
        firstName: firstName.trim(),
        phone:     phone.trim(),
        email:     email.toLowerCase().trim(),
        optin:     !!optin,
      },
    })

    // Link participant to play
    await prisma.play.update({
      where: { id: playId },
      data:  { participantId: participant.id },
    })

    // Generate unique code (retry on collision)
    let code = generateCouponCode()
    let attempt = 0
    while (attempt < 5) {
      const exists = await prisma.coupon.findUnique({ where: { code } })
      if (!exists) break
      code = generateCouponCode()
      attempt++
    }

    const coupon = await prisma.coupon.create({
      data: {
        code,
        campaignId:    play.campaignId,
        rewardId:      play.rewardId,
        participantId: participant.id,
        availableAt,
        status:        'PENDING',
      },
    })

    await trackEvent({
      type: 'COUPON_CREATED',
      campaignId: play.campaignId,
      ipAddress: ip,
      metadata: { couponId: coupon.id, rewardId: play.rewardId },
    })

    return NextResponse.json({
      code:        coupon.code,
      availableAt: coupon.availableAt.toISOString(),
      rewardName:  play.reward.name,
    })
  } catch (err) {
    console.error('[api/coupon]', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
