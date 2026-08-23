import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PrismaService } from '../prisma/prisma.service';
import { Category } from './models/category.model';
import { CreateCategoryInput } from './models/create-category.input';
import { Prisma } from '@prisma/client';
import { ConflictException } from '@nestjs/common';

@Resolver(() => Category)
export class CategoriesResolver {
  public constructor(private readonly prisma: PrismaService) {}

  @Query(() => [Category])
  public async categories(): Promise<Category[]> {
    return this.prisma.category.findMany();
  }

  @Mutation(() => Category)
  public async createCategory(
    @Args('input') input: CreateCategoryInput,
  ): Promise<Category> {
    try {
      return await this.prisma.category.create({ data: input });
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2002'
      ) {
        throw new ConflictException(
          `Category with name "${input.name}" already exists`,
        );
      }
      throw e;
    }
  }
}
