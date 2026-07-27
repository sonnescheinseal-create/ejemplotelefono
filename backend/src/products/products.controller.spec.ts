import { ProductsController } from './products.controller';
import { FetchProductsUseCase } from '../use-cases/fetch-products.usecase';

const mockProducts = [{ id: '1', name: 'Test', description: 'Test', price: 10, imageUrl: '', stock: 5 }];

describe('ProductsController', () => {
  it('should return product list', async () => {
    const fetchProductsUseCase = { execute: jest.fn().mockResolvedValue(mockProducts) };
    const controller = new ProductsController(fetchProductsUseCase as unknown as FetchProductsUseCase);
    await expect(controller.findAll()).resolves.toEqual(mockProducts);
    expect(fetchProductsUseCase.execute).toHaveBeenCalled();
  });
});
