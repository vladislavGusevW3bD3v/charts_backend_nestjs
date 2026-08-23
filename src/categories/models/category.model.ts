import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { CategoryType } from '@prisma/client';

registerEnumType(CategoryType, { name: 'CategoryType' });

@ObjectType()
export class Category {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field(() => CategoryType)
  type: CategoryType;

  @Field(() => String, { nullable: true })
  color?: string | null;
}
