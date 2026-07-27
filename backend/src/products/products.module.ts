import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { FetchProductsUseCase } from '../use-cases/fetch-products.usecase';
import { PrismaProductRepository } from '../adapters/prisma/product.repository';
import { PRODUCT_REPOSITORY } from '../ports/product.repository';
import { PrismaModule } from '../adapters/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [
    FetchProductsUseCase,
    PrismaProductRepository,
    {
      provide: PRODUCT_REPOSITORY,
      useExisting: PrismaProductRepository,
    },
  ],
  controllers: [ProductsController],
  exports: [FetchProductsUseCase, PrismaProductRepository, PRODUCT_REPOSITORY],
})
export class ProductsModule {}
