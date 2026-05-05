export interface Reward {
  id: string
  name: string
  probability: number
}

/**
 * Weighted random draw — always returns a winner.
 * Probabilities don't need to sum to 100; they are normalised internally.
 */
export function pickReward(rewards: Reward[]): Reward {
  const active = rewards.filter((r) => r.probability > 0)
  if (active.length === 0) throw new Error('No active rewards')

  const total = active.reduce((acc, r) => acc + r.probability, 0)
  let rand = Math.random() * total

  for (const reward of active) {
    rand -= reward.probability
    if (rand <= 0) return reward
  }

  return active[active.length - 1]
}

/**
 * Generate a unique coupon code: PGO-POK-XXXXX
 */
export function generateCouponCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const rand = Array.from({ length: 5 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('')
  return `PGO-POK-${rand}`
}

/**
 * availableAt = now + 24 hours
 */
export function getAvailableAt(): Date {
  return new Date(Date.now() + 24 * 60 * 60 * 1000)
}
