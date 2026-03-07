import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Seed roles
    const roles = [
        { role_name: 'Admin' },
        { role_name: 'Affiliator' },
    ];

    for (const role of roles) {
        await prisma.roles.create({
            data: role,
        });
    }

    // Seed users
    const users = [
        {
            username: 'admin',
            email: 'admin@example.com',
            phone_number: '1234567890',
            password: 'adminpassword',
            role_id: 1, // Assuming Admin role_id is 1
        },
        {
            username: 'affiliator',
            email: 'affiliator@example.com',
            phone_number: '0987654321',
            password: 'affiliatorpassword',
            role_id: 2, // Assuming User role_id is 2
        },
    ];

    for (const user of users) {
        await prisma.users.create({
            data: user,
        });
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });