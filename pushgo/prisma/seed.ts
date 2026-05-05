import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const restaurant = await prisma.restaurant.upsert({
    where: { slug: 'pokhawai-montpellier' },
    update: {},
    create: {
      name: 'Pokhawai',
      slug: 'pokhawai-montpellier',
      city: 'Montpellier',
      googleReviewUrl: 'https://g.page/r/POKHAWAI_MONTPELLIER/review',
    },
  })

  const campaign = await prisma.campaign.upsert({
    where: { slug: 'pokhawai-montpellier-summer' },
    update: {},
    create: {
      restaurantId: restaurant.id,
      name: 'Summer Game 2025',
      slug: 'pokhawai-montpellier-summer',
      isActive: true,
      rewards: {
        create: [
          { name: 'Coca-Cola 33cl',      probability: 20 },
          { name: 'Café',               probability: 15 },
          { name: 'Tiramisu Mangue',    probability: 15 },
          { name: 'Tiramisu Caramel',   probability: 15 },
          { name: 'Tiramisu Café',      probability: 15 },
          { name: 'Fuze Tea 33cl',      probability: 10 },
          { name: 'Mangajo 33cl',       probability: 10 },
        ],
      },
    },
  })

  console.log('✅ Seed done:', { restaurant, campaign })
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
