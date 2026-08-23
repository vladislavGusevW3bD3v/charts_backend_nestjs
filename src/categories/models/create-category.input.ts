import { InputType, Field } from '@nestjs/graphql';
import { CategoryType } from '@prisma/client';

@InputType()
export class CreateCategoryInput {
  @Field()
  name: string;

  @Field(() => CategoryType)
  type: CategoryType;

  @Field(() => String, { nullable: true })
  color?: string | null;
}
