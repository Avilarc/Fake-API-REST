import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create Admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      email: 'admin@test.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  // Create Customer
  const customerPassword = await bcrypt.hash('123456', 10);
  const customer = await prisma.user.upsert({
    where: { email: 'customer@test.com' },
    update: {},
    create: {
      email: 'customer@test.com',
      password: customerPassword,
      name: 'Customer User',
      role: 'CUSTOMER',
    },
  });

  // Create Products
  const products = [
    { name: 'Laptop', price: 999.99, stock: 10, description: 'High performance laptop' },
    { name: 'Mouse', price: 25.50, stock: 50, description: 'Wireless mouse' },
    { name: 'Keyboard', price: 45.00, stock: 30, description: 'Mechanical keyboard' },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }

  console.log('Seed data inserted successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
