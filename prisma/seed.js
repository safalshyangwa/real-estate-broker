import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

// 1. Create a PostgreSQL connection pool
const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});

// 2. Initialize the Prisma adapter
const adapter = new PrismaPg(pool);

// 3. PASS THE ADAPTER HERE (This is the fix)
const prisma = new PrismaClient({ adapter });

// ---------- SAMPLE DATA ----------
const titles = ['Luxury Apartment', 'Modern House', 'Cozy Studio', 'Beach Villa', 'Mountain Cabin'];
const locations = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur'];
const images = [
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
    'https://images.unsplash.com/photo-1570129477492-45c003edd2be',
    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858',
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb',
];

// ---------- UTIL ----------
function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// ---------- GENERATE DATA ----------
function generateProperties(count = 20) {
    return Array.from({ length: count }).map(() => ({
        title: `${getRandom(titles)}`,
        location: getRandom(locations),
        price: Math.floor(Math.random() * 400000) + 50000,
        verified: Math.random() > 0.5,
        images: [`${getRandom(images)}?w=800&q=80`],
        isSeeded: true,
    }));
}

// ---------- MAIN SEED ----------
async function main() {
    console.log('🌱 Seeding started...');

    try {
        // 1. delete old seeded data only
        await prisma.property.deleteMany({
            where: { isSeeded: true },
        });

        // 2. generate new data
        const data = generateProperties(20);

        // 3. insert into DB
        await prisma.property.createMany({
            data,
        });

        console.log('✅ Seeding completed successfully!');
    } catch (err) {
        console.error('❌ Seed error:', err);
        process.exit(1);
    }
}

main().finally(async () => {
    await prisma.$disconnect();
    await pool.end(); // Clean up the database pool connection
});
