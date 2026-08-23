import { InputType, Field } from '@nestjs/graphql';
import { CategoryType } from '@prisma/client';

@InputType()
export class TransactionsFilterInput {
  @Field({ nullable: true })
  from?: Date;

  @Field({ nullable: true })
  to?: Date;

  @Field({ nullable: true })
  categoryId?: string;

  @Field({ nullable: true })
  categoryName?: string;

  @Field(() => CategoryType, { nullable: true })
  categoryType?: CategoryType;
}
