import { Resolver, ResolveField, Parent } from '@nestjs/graphql';
import { CategoryTotal } from './models/category-total.model';
import type { CategoryTotalWithoutCategory } from './models/category-total.model';
import { Category } from '../categories/models/category.model';
import { PrismaService } from '../prisma/prisma.service';

@Resolver(() => CategoryTotal)
export class CategoryTotalResolver {
  public constructor(private readonly prisma: PrismaService) {}

  @ResolveField(() => Category)
  public async category(
    @Parent() parent: CategoryTotalWithoutCategory,
  ): Promise<Category> {
    return this.prisma.category.findUniqueOrThrow({
      where: { id: parent.categoryId },
    });
  }
}
