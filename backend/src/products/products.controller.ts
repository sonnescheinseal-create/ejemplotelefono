import { Controller, Get } from '@nestjs/common';
import { FetchProductsUseCase } from '../use-cases/fetch-products.usecase';

@Controller('products')
export class ProductsController {
  constructor(private readonly fetchProductsUseCase: FetchProductsUseCase) {}

  @Get()
  async findAll() {
    return this.fetchProductsUseCase.execute();
  }
}
