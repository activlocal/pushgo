import { prisma } from './prisma'
import { EventType } from '@prisma/client'

export type TrackEventPayload = {
  type: EventType
  campaignId?: string
  metadata?: Record<string, unknown>
  ipAddress?: string
}

export async function trackEvent(payload: TrackEventPayload) {
  try {
    await prisma.event.create({ data: payload })
  } catch (err) {
    // Non-blocking — never crash the main flow for analytics
    console.error('[trackEvent]', err)
  }
}
