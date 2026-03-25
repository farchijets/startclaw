/**
 * Database seed script
 * Creates a demo user and sample instances for local development
 *
 * Run with: npx prisma db seed
 * Or:       npx tsx prisma/seed.ts
 */

import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...\n');

  // Create demo user
  const password = await hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@startclaw.com' },
    update: {},
    create: {
      email: 'demo@startclaw.com',
      name: 'Aviv (Demo)',
      password,
      role: 'USER',
    },
  });
  console.log(`✅ Created user: ${user.email} (password: password123)`);

  // Create admin user
  const adminPassword = await hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@startclaw.com' },
    update: {},
    create: {
      email: 'admin@startclaw.com',
      name: 'Admin',
      password: adminPassword,
      role: 'ADMIN',
    },
  });
  console.log(`✅ Created admin: ${admin.email} (password: admin123)`);

  // Create sample instances for demo user
  const instances = [
    {
      name: 'My Assistant',
      subdomain: 'my-assistant',
      status: 'RUNNING' as const,
      region: 'us-east-1',
      plan: 'STARTER' as const,
      openclawVersion: 'latest',
      modelProvider: 'anthropic',
      modelName: 'claude-sonnet-4-5-20250514',
      ipAddress: '10.0.1.42',
      cpuCores: 2,
      memoryMb: 4096,
      storageMb: 20480,
      userId: user.id,
      provisionedAt: new Date(),
      lastActiveAt: new Date(),
    },
    {
      name: 'Sales Bot',
      subdomain: 'sales-bot',
      status: 'RUNNING' as const,
      region: 'us-west-2',
      plan: 'PRO' as const,
      openclawVersion: 'latest',
      modelProvider: 'openai',
      modelName: 'gpt-4o',
      ipAddress: '10.0.2.18',
      cpuCores: 4,
      memoryMb: 8192,
      storageMb: 51200,
      userId: user.id,
      provisionedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      lastActiveAt: new Date(),
    },
    {
      name: 'Support Agent',
      subdomain: 'support-agent',
      status: 'STOPPED' as const,
      region: 'eu-west-1',
      plan: 'STARTER' as const,
      openclawVersion: 'latest',
      modelProvider: 'anthropic',
      modelName: 'claude-sonnet-4-5-20250514',
      cpuCores: 2,
      memoryMb: 4096,
      storageMb: 20480,
      userId: user.id,
      provisionedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      lastActiveAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const instance of instances) {
    const created = await prisma.instance.create({ data: instance });
    console.log(`✅ Created instance: ${created.name} (${created.status})`);
  }

  // Create sample audit logs
  const auditActions = [
    { action: 'CREATE_INSTANCE', resource: 'instance', details: { name: 'My Assistant' } },
    { action: 'CREATE_INSTANCE', resource: 'instance', details: { name: 'Sales Bot' } },
    { action: 'CREATE_INSTANCE', resource: 'instance', details: { name: 'Support Agent' } },
    { action: 'STOP_INSTANCE', resource: 'instance', details: { name: 'Support Agent' } },
  ];

  for (const log of auditActions) {
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: log.action,
        resource: log.resource,
        details: log.details,
      },
    });
  }
  console.log(`✅ Created ${auditActions.length} audit log entries`);

  console.log('\n🎉 Seed complete!');
  console.log('\n📋 Login credentials:');
  console.log('   Email: demo@startclaw.com');
  console.log('   Password: password123');
  console.log('\n   Admin: admin@startclaw.com / admin123');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
