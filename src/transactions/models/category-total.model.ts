import { ObjectType, Field, Float } from '@nestjs/graphql';
import { Category } from '../../categories/models/category.model';

@ObjectType()
export class CategoryTotal {
  @Field(() => Category)
  category: Category;

  @Field(() => Float)
  total: number;
}

export type CategoryTotalWithoutCategory = Omit<CategoryTotal, 'category'> & {
  categoryId: string;
};
