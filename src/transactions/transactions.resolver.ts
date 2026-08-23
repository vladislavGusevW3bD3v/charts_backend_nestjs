import {
  Resolver,
  Query,
  Mutation,
  Args,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { Transaction } from './models/transaction.model';
import { CreateTransactionInput } from './models/create-transaction.input';
import { Category } from '../categories/models/category.model';
import { PrismaService } from '../prisma/prisma.service';
import type { TransactionWithoutCategory } from './models/transaction.model';
import {
  CategoryTotal,
  CategoryTotalWithoutCategory,
} from './models/category-total.model';
import { TransactionsFilterInput } from './models/transactions-filter.input';
import { Prisma } from '@prisma/client';

@Resolver(() => Transaction)
export class TransactionsResolver {
  public constructor(private readonly prisma: PrismaService) {}

  @Query(() => [Transaction])
  public async transactions(): Promise<TransactionWithoutCategory[]> {
    const rows = await this.prisma.transaction.findMany();
    return rows.map((t) => ({ ...t, amount: Number(t.amount) }));
  }

  @Mutation(() => Transaction)
  public async createTransaction(
    @Args('input') input: CreateTransactionInput,
  ): Promise<TransactionWithoutCategory> {
    const created = await this.prisma.transaction.create({
      data: {
        amount: input.amount,
        date: input.date,
        description: input.description,
        category: { connect: { id: input.categoryId } },
      },
    });
    return { ...created, amount: Number(created.amount) };
  }

  @Query(() => [CategoryTotal])
  public async transactionsByCategory(
    @Args('input', { nullable: true }) input?: TransactionsFilterInput,
  ): Promise<CategoryTotalWithoutCategory[]> {
    const where = this.buildTransactionsWhere(input);
    const grouped = await this.prisma.transaction.groupBy({
      by: ['categoryId'],
      where,
      _sum: { amount: true },
    });
    return grouped.map((g) => ({
      categoryId: g.categoryId,
      total: Number(g._sum.amount ?? 0),
    }));
  }

  @Query(() => [Transaction])
  public async transactionsByFilter(
    @Args('input', { nullable: true }) input?: TransactionsFilterInput,
  ): Promise<TransactionWithoutCategory[]> {
    const where = this.buildTransactionsWhere(input);
    const rows = await this.prisma.transaction.findMany({
      where,
      orderBy: { date: 'desc' },
    });
    return rows.map((t) => ({ ...t, amount: Number(t.amount) }));
  }

  @ResolveField(() => Category)
  public async category(
    @Parent() transaction: TransactionWithoutCategory,
  ): Promise<Category> {
    return this.prisma.category.findUniqueOrThrow({
      where: { id: transaction.categoryId },
    });
  }

  private buildTransactionsWhere(
    input?: TransactionsFilterInput,
  ): Prisma.TransactionWhereInput {
    const where: Prisma.TransactionWhereInput = {};

    if (input?.categoryId) {
      where.categoryId = input.categoryId;
    }
    if (input?.from || input?.to) {
      where.date = {
        ...(input.from ? { gte: input.from } : {}),
        ...(input.to ? { lte: input.to } : {}),
      };
    }
    if (input?.categoryName || input?.categoryType) {
      where.category = {
        ...(input.categoryName
          ? { name: { contains: input.categoryName, mode: 'insensitive' } }
          : {}),
        ...(input.categoryType ? { type: input.categoryType } : {}),
      };
    }

    return where;
  }
}
