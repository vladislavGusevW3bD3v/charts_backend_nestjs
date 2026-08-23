import { PrismaClient, CategoryType } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

const EXPENSE_CATEGORIES = [
  { name: 'Groceries', color: '#4caf50' },
  { name: 'Rent', color: '#f44336' },
  { name: 'Utilities', color: '#ff9800' },
  { name: 'Transport', color: '#2196f3' },
  { name: 'Entertainment', color: '#9c27b0' },
  { name: 'Dining Out', color: '#e91e63' },
  { name: 'Health', color: '#009688' },
];

const INCOME_CATEGORIES = [
  { name: 'Salary', color: '#8bc34a' },
  { name: 'Freelance', color: '#3f51b5' },
  { name: 'Investments', color: '#00bcd4' },
];

async function main(): Promise<void> {
  console.log('Clearing existing data...');
  await prisma.transaction.deleteMany();
  await prisma.category.deleteMany();

  console.log('Seeding categories...');
  const expenseCategories = await Promise.all(
    EXPENSE_CATEGORIES.map((c) =>
      prisma.category.create({
        data: { name: c.name, color: c.color, type: CategoryType.EXPENSE },
      }),
    ),
  );
  const incomeCategories = await Promise.all(
    INCOME_CATEGORIES.map((c) =>
      prisma.category.create({
        data: { name: c.name, color: c.color, type: CategoryType.INCOME },
      }),
    ),
  );

  console.log('Seeding transactions...');
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const transactionsData = Array.from({ length: 250 }).map(() => {
    // ~80% транзакций — расходы, ~20% — доходы, что похоже на реальную картину
    const isExpense = faker.number.int({ min: 1, max: 100 }) <= 80;
    const category = isExpense
      ? faker.helpers.arrayElement(expenseCategories)
      : faker.helpers.arrayElement(incomeCategories);

    const amount = isExpense
      ? faker.number.float({ min: 5, max: 300, fractionDigits: 2 })
      : faker.number.float({ min: 500, max: 3000, fractionDigits: 2 });

    return {
      amount,
      date: faker.date.between({ from: sixMonthsAgo, to: new Date() }),
      description: faker.commerce.productName(),
      categoryId: category.id,
    };
  });

  await prisma.transaction.createMany({ data: transactionsData });

  console.log(
    `Seeded ${expenseCategories.length + incomeCategories.length} categories`,
  );
  console.log(`Seeded ${transactionsData.length} transactions`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
