import { Test, TestingModule } from '@nestjs/testing';
import { CheckoutUseCase } from '../use-cases/checkout.usecase';
import { PRODUCT_REPOSITORY } from '../ports/product.repository';

const products = [
  { id: '1', name: 'A', description: 'A', price: 10, imageUrl: '', stock: 5 },
];

const createProductRepository = () => ({ findAll: jest.fn().mockResolvedValue(products) });

describe('CheckoutUseCase', () => {
  let service: CheckoutUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CheckoutUseCase,
        { provide: PRODUCT_REPOSITORY, useFactory: createProductRepository },
      ],
    }).compile();

    service = module.get<CheckoutUseCase>(CheckoutUseCase);
  });

  it('should return success for valid payment', async () => {
    const result = await service.execute({
      items: [{ productId: '1', quantity: 2 }],
      total: 20,
      paymentMethod: 'card',
      email: 'test@example.com',
    });
    expect(result.isSuccess).toBe(true);
    if (result.isSuccess) expect(result.value.orderId).toMatch(/^ORD-/);
  });

  it('should reject mismatch total', async () => {
    const result = await service.execute({
      items: [{ productId: '1', quantity: 2 }],
      total: 30,
      paymentMethod: 'card',
      email: 'test@example.com',
    });
    expect(result.isSuccess).toBe(false);
    if (!result.isSuccess) expect(result.error).toBe('Total mismatch');
  });
});
