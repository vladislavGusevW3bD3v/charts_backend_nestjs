import { Module } from '@nestjs/common';
import { TransactionsResolver } from './transactions.resolver';
import { CategoryTotalResolver } from './category-total.resolver';

@Module({
  providers: [TransactionsResolver, CategoryTotalResolver],
})
export class TransactionsModule {}
