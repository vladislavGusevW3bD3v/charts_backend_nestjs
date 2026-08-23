import { ObjectType, Field, ID, Float } from '@nestjs/graphql'
import { Category } from '../../categories/models/category.model'

@ObjectType()
export class Transaction {
  @Field(() => ID)
  id: string

  @Field(() => Float)
  amount: number

  @Field()
  date: Date

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field(() => Category)
  category: Category

  @Field()
  categoryId: string
}

export type TransactionWithoutCategory = Omit<Transaction, 'category'>