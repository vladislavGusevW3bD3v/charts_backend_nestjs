import { InputType, Field, Float } from '@nestjs/graphql'

@InputType()
export class CreateTransactionInput {
  @Field(() => Float)
  amount: number

  @Field()
  date: Date

  @Field(() => String, { nullable: true })
  description?: string | null

  @Field()
  categoryId: string
}