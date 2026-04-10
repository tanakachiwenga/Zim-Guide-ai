import { PrismaClient } from '@prisma/client';
import { hashPassword } from '@/lib/utils';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample users
  const testTourist = await prisma.user.create({
    data: {
      email: 'tourist@example.com',
      name: 'Tourist User',
      passwordHash: await hashPassword('password123'),
      userType: 'TOURIST',
      wallet: {
        create: {
          balance: 500,
          currency: 'USD',
        },
      },
      aiPreferences: {
        create: {
          languagePreference: 'en',
          voiceAssistantEnabled: true,
          interests: ['history', 'nature', 'culture'],
        },
      },
    },
  });

  const testVendor = await prisma.user.create({
    data: {
      email: 'vendor@example.com',
      name: 'Local Vendor',
      passwordHash: await hashPassword('password123'),
      userType: 'VENDOR',
      wallet: {
        create: {
          balance: 0,
          currency: 'USD',
        },
      },
      vendorProfile: {
        create: {
          businessName: 'Great Zimbabwe Crafts',
          businessType: 'ARTISAN',
          description: 'Hand-crafted souvenirs and traditional artifacts',
          location: 'Great Zimbabwe National Monument',
          latitude: -20.2656,
          longitude: 31.3275,
          phone: '+263712345678',
          isVerified: true,
          averageRating: 4.7,
          totalReviews: 45,
        },
      },
    },
  });

  // Create sample locations
  const greatZimbabwe = await prisma.location.create({
    data: {
      name: 'Great Zimbabwe National Monument',
      description: 'Ancient stone ruins and UNESCO World Heritage Site',
      type: 'HERITAGE_SITE',
      latitude: -20.2656,
      longitude: 31.3275,
      address: 'Masvingo Province, Zimbabwe',
      historicalContext: 'Built in the 11th century by the Shona people',
      culturalSignificance: 'Symbol of Zimbabwean heritage and identity',
    },
  });

  const victoria Falls = await prisma.location.create({
    data: {
      name: 'Victoria Falls',
      description: 'Majestic waterfall on the border of Zimbabwe and Zambia',
      type: 'NATURAL_WONDER',
      latitude: -17.9242,
      longitude: 25.8566,
      address: 'Matabeleland North Province, Zimbabwe',
      historicalContext: 'Discovered by David Livingstone in 1855',
      culturalSignificance: 'One of the Seven Natural Wonders of the World',
    },
  });

  // Create sample recommendations
  await prisma.recommendation.create({
    data: {
      vendorProfileId: testVendor.vendorProfile?.id || '',
      recommendationType: 'AUTHENTIC_EXPERIENCE',
      score: 4.8,
      reason: 'Authentic local craftsmanship with cultural significance',
    },
  });

  // Create a sample trip
  const sampleTrip = await prisma.trip.create({
    data: {
      userId: testTourist.id,
      title: 'Zimbabwe Heritage Tour',
      description: 'Explore the rich cultural heritage of Zimbabwe',
      startDate: new Date('2026-05-01'),
      endDate: new Date('2026-05-10'),
      destination: 'Zimbabwe',
      latitude: -19.0154,
      longitude: 29.1549,
      locations: {
        connect: [{ id: greatZimbabwe.id }, { id: victoria Falls.id }],
      },
    },
  });

  // Create a sample group
  const sampleGroup = await prisma.group.create({
    data: {
      creatorId: testTourist.id,
      name: 'Zimbabwe Adventure Group',
      description: 'Friends exploring Zimbabwe together',
      members: {
        create: {
          memberId: testTourist.id,
          role: 'ADMIN',
        },
      },
      purse: {
        create: {
          balance: 0,
          description: 'Group expenses fund',
        },
      },
    },
  });

  console.log('✅ Seeding completed successfully!');
  console.log('Test credentials:');
  console.log('  Tourist: tourist@example.com / password123');
  console.log('  Vendor: vendor@example.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
