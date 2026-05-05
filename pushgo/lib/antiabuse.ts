import { prisma } from './prisma'

const WINDOW_MS = 24 * 60 * 60 * 1000 // 24h

/**
 * Returns true if the phone or email has already played in the last 24h.
 */
export async function hasPlayedRecently(phone: string, email: string): Promise<boolean> {
  const since = new Date(Date.now() - WINDOW_MS)

  const existing = await prisma.participant.findFirst({
    where: {
      OR: [{ phone }, { email }],
      plays: { some: { createdAt: { gte: since } } },
    },
  })

  return !!existing
}

/**
 * Extract a clean IP from request headers (handles proxies).
 */
export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return 'unknown'
}
