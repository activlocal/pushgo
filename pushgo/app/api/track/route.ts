import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { trackEvent } from '@/lib/tracking'
import { getClientIp } from '@/lib/antiabuse'
import { EventType } from '@prisma/client'

const ALLOWED_TYPES = new Set<string>(Object.values(EventType))

export async function POST(req: NextRequest) {
  try {
    const { type, campaignSlug, metadata } = await req.json()
    if (!ALLOWED_TYPES.has(type))
      return NextResponse.json({ error: 'Type invalide' }, { status: 400 })

    let campaignId: string | undefined
    if (campaignSlug) {
      const campaign = await prisma.campaign.findUnique({ where: { slug: campaignSlug } })
      campaignId = campaign?.id
    }

    await trackEvent({ type, campaignId, metadata, ipAddress: getClientIp(req) })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
