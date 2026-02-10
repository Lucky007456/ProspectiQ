import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data (in order to respect foreign key constraints)
  console.log('🧹 Cleaning existing data...');
  await prisma.notification.deleteMany({});
  await prisma.churnPrediction.deleteMany({});
  await prisma.conversionPrediction.deleteMany({});
  await prisma.customerScore.deleteMany({});
  await prisma.transactionItem.deleteMany({});
  await prisma.transaction.deleteMany({});
  await prisma.feedback.deleteMany({});
  await prisma.dispute.deleteMany({});
  await prisma.walkIn.deleteMany({});
  await prisma.customer.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.staff.deleteMany({});
  await prisma.location.deleteMany({});
  console.log('✅ Existing data cleared');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.staff.create({
    data: {
      name: 'Admin User',
      email: 'admin@prospectiq.com',
      passwordHash: hashedPassword,
      role: 'ADMIN',
      isActive: true,
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // Create sample products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Premium Package',
        category: 'Service',
        price: 999.99,
        cost: 500,
        stockQuantity: 100,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Standard Package',
        category: 'Service',
        price: 499.99,
        cost: 250,
        stockQuantity: 200,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Starter Package',
        category: 'Service',
        price: 199.99,
        cost: 100,
        stockQuantity: 500,
      },
    }),
  ]);

  console.log(`✅ Created ${products.length} products`);

  // Create sample customers
  const customers = [];
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];

  for (let i = 0; i < 20; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    const customer = await prisma.customer.create({
      data: {
        firstName,
        lastName,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
        phone: `+1555${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
        customerType: 'Individual',
        source: ['Referral', 'Advertisement', 'Website', 'Walk-in'][Math.floor(Math.random() * 4)],
        isActive: true,
      },
    });
    
    customers.push(customer);
  }

  console.log(`✅ Created ${customers.length} customers`);

  // Create walk-ins and transactions
  console.log('📝 Creating walk-ins and transactions...');
  let transactionCount = 0;
  let walkInCount = 0;

  // Simplify - create fewer walk-ins to avoid timeout
  for (let idx = 0; idx < Math.min(10, customers.length); idx++) {
    const customer = customers[idx];
    console.log(`Processing customer ${idx + 1}/10...`);
    
    // Create 1-2 walk-ins per customer
    const numWalkIns = 1 + Math.floor(Math.random() * 2);
    
    for (let i = 0; i < numWalkIns; i++) {
      const daysAgo = Math.floor(Math.random() * 90);
      const visitDate = new Date();
      visitDate.setDate(visitDate.getDate() - daysAgo);

      const walkIn = await prisma.walkIn.create({
        data: {
          customerId: customer.id,
          visitDate,
          source: ['Referral', 'Advertisement', 'Walk-in'][Math.floor(Math.random() * 3)],
          purpose: ['Product Inquiry', 'Purchase', 'Support'][Math.floor(Math.random() * 3)],
          durationMinutes: 10 + Math.floor(Math.random() * 20),
          outcome: ['CONVERTED', 'FOLLOW_UP'][Math.floor(Math.random() * 2)] as any,
        },
      });
      
      walkInCount++;

      // 50%chance to create a transaction
      if (Math.random() > 0.5) {
        const product = products[Math.floor(Math.random() * products.length)];
        
        await prisma.transaction.create({
          data: {
            customerId: customer.id,
            transactionDate: visitDate,
            totalAmount: product.price,
            paymentMethod: ['CARD', 'CASH'][Math.floor(Math.random() * 2)] as any,
            walkInId: walkIn.id,
            items: {
              create: [{
                productId: product.id,
                productName: product.name,
                quantity: 1,
                unitPrice: product.price,
                totalPrice: product.price,
              }],
            },
          },
        });
        
        transactionCount++;
      }
    }
  }

  console.log(`✅ Created ${walkInCount} walk-ins`);
  console.log(`✅ Created ${transactionCount} transactions`);

  // Create feedback
  const feedbackTexts = [
    { rating: 5, text: 'Excellent service! Very satisfied with the product and staff.', sentiment: 'POSITIVE' },
    { rating: 4, text: 'Good experience overall. Quick and professional.', sentiment: 'POSITIVE' },
    { rating: 3, text: 'Average service. Could be better.', sentiment: 'NEUTRAL' },
    { rating: 2, text: 'Not very happy with the experience. Slow service.', sentiment: 'NEGATIVE' },
    { rating: 1, text: 'Terrible service! Very disappointed and frustrated.', sentiment: 'NEGATIVE' },
  ];

  let feedbackCount = 0;
  for (const customer of customers.slice(0, 12)) {
    const feedbackData = feedbackTexts[Math.floor(Math.random() * feedbackTexts.length)];
    
    await prisma.feedback.create({
      data: {
        customerId: customer.id,
        rating: feedbackData.rating,
        reviewText: feedbackData.text,
        feedbackType: ['PRODUCT', 'SERVICE', 'STAFF'][Math.floor(Math.random() * 3)] as any,
        channel: ['IN_STORE', 'EMAIL', 'WEBSITE'][Math.floor(Math.random() * 3)] as any,
        sentimentLabel: feedbackData.sentiment as any,
      },
    });
    
    feedbackCount++;
  }

  console.log(`✅ Created ${feedbackCount} feedback entries`);

  // Create a few disputes
  for (const customer of customers.slice(0, 3)) {
    await prisma.dispute.create({
      data: {
        customerId: customer.id,
        description: 'Sample dispute for demo purposes',
        priority: ['LOW', 'MEDIUM', 'HIGH'][Math.floor(Math.random() * 3)] as any,
        status: 'OPEN' as any,
        disputeType: 'PRODUCT_QUALITY' as any,
      },
    });
  }

  console.log('✅ Created disputes');

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e: any) => {
    console.error('❌ Seeding failed:', e);
    (globalThis as any).process?.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
