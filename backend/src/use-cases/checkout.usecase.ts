import { Inject, Injectable } from '@nestjs/common';
import { PRODUCT_REPOSITORY, ProductRepository } from '../ports/product.repository';
import { ok, err, Result } from '../common/result';

export interface CheckoutPayload {
  items: { productId: string; quantity: number }[];
  total: number;
  paymentMethod: string;
  email: string;
}

export interface CheckoutResult {
  orderId: string;
  status: 'success' | 'failed';
  timestamp: string;
}

@Injectable()
export class CheckoutUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(payload: CheckoutPayload): Promise<Result<CheckoutResult, string>> {
    const products = await this.productRepository.findAll();
    const orderTotal = payload.items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return sum;
      return sum + product.price * item.quantity;
    }, 0);

    if (orderTotal !== payload.total) {
      return err('Total mismatch');
    }

    if (payload.items.some((item) => {
      const product = products.find((p) => p.id === item.productId);
      return !product || product.stock < item.quantity;
    })) {
      return err('Out of stock');
    }

    return ok({
      orderId: `ORD-${Date.now()}`,
      status: 'success',
      timestamp: new Date().toISOString(),
    });
  }
}
