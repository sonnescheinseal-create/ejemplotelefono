import { CheckoutController } from './checkout.controller';
import { CheckoutUseCase, CheckoutResult } from '../use-cases/checkout.usecase';

describe('CheckoutController', () => {
  it('should return success payload when payment succeeds', async () => {
    const result: CheckoutResult = { orderId: 'ORD-1', status: 'success', timestamp: '2026-01-01T00:00:00Z' };
    const checkoutUseCase = { execute: jest.fn().mockResolvedValue({ isSuccess: true, value: result }) };
    const controller = new CheckoutController(checkoutUseCase as unknown as CheckoutUseCase);
    await expect(controller.checkout({ items: [], total: 0, paymentMethod: 'card', email: 'a@b.com' })).resolves.toEqual(result);
  });

  it('should return failed payload when payment fails', async () => {
    const checkoutUseCase = { execute: jest.fn().mockResolvedValue({ isSuccess: false, error: 'Out of stock' }) };
    const controller = new CheckoutController(checkoutUseCase as unknown as CheckoutUseCase);
    await expect(controller.checkout({ items: [], total: 0, paymentMethod: 'card', email: 'a@b.com' })).resolves.toEqual({ status: 'failed', message: 'Out of stock' });
  });
});
