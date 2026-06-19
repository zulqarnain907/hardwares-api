import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create Roles
  const superAdminRole = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: {
      name: 'SUPER_ADMIN',
      description: 'Super Administrator with full access',
      permissions: ['*'],
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'Administrator with almost full access',
      permissions: [
        'dashboard:view',
        'user:create', 'user:read', 'user:update',
        'product:create', 'product:read', 'product:update',
        'category:create', 'category:read', 'category:update',
        'inventory:read', 'inventory:update',
        'order:read', 'order:update',
        'payment:read', 'payment:update',
        'dispatch:create', 'dispatch:read', 'dispatch:update',
        'enquiry:read', 'enquiry:update',
        'report:view',
      ],
    },
  });

  const managerRole = await prisma.role.upsert({
    where: { name: 'MANAGER' },
    update: {},
    create: {
      name: 'MANAGER',
      description: 'Manager with limited admin access',
      permissions: [
        'dashboard:view',
        'user:read', 'product:read',
        'inventory:read', 'inventory:update',
        'order:read', 'order:update',
        'payment:read', 'dispatch:read',
        'enquiry:read', 'enquiry:update',
        'report:view',
      ],
    },
  });

  const staffRole = await prisma.role.upsert({
    where: { name: 'STAFF' },
    update: {},
    create: {
      name: 'STAFF',
      description: 'Staff member with read-only access',
      permissions: [
        'dashboard:view',
        'product:read', 'order:read',
        'dispatch:read', 'enquiry:read',
      ],
    },
  });

  const customerRole = await prisma.role.upsert({
    where: { name: 'CUSTOMER' },
    update: {},
    create: {
      name: 'CUSTOMER',
      description: 'Customer with product browsing access',
      permissions: ['product:read'],
    },
  });

  // Create Super Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@alibhaihardware.com' },
    update: {},
    create: {
      email: 'admin@alibhaihardware.com',
      phone: '+919876543210',
      password: hashedPassword,
      name: 'Super Admin',
      isActive: true,
      isVerified: true,
      roleId: superAdminRole.id,
    },
  });

  console.log('Seed completed successfully!');
  console.log('Super Admin:', superAdmin.email);
  console.log('Default password: admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });