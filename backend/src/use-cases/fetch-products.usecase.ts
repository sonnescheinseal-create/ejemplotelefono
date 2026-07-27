import { Inject, Injectable } from '@nestjs/common';
import { Product } from '../domain/product';
import { PRODUCT_REPOSITORY, ProductRepository } from '../ports/product.repository';

@Injectable()
export class FetchProductsUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}
