import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../adapters/prisma/prisma.service';
import { WompiService } from '../payments/wompi.service';

@Injectable()
export class TransactionsService {
  private readonly logger = new Logger(TransactionsService.name);
  private readonly baseFee = 1.5;
  private readonly deliveryFee = 5.0;

  constructor(private readonly prisma: PrismaService, private readonly wompi: WompiService) {}

  async createTransaction(productId: string, quantity: number, deliveryInfo: any) {
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new Error('Product not found');
    const subtotal = product.price * quantity;
    const amount = subtotal + this.baseFee + this.deliveryFee;

    const tx = await this.prisma.transaction.create({
      data: {
        productId,
        quantity,
        amount,
        status: 'PENDING',
        deliveryInfo: JSON.stringify(deliveryInfo || {}),
      },
    });

    return { ...tx, product };
  }

  async payTransaction(id: string) {
    const tx = await this.prisma.transaction.findUnique({ where: { id } });
    if (!tx) throw new Error('Transaction not found');
    if (tx.status !== 'PENDING') return tx;

    // Call Wompi (or simulate)
    const payload = {
      amount_in_cents: Math.round(tx.amount * 100),
      currency: 'COP',
      customer_email: JSON.parse(tx.deliveryInfo || '{}').email || 'no-reply@example.com',
      payment_method: {
        type: 'CARD',
      },
      reference: tx.id,
    };

    const res = await this.wompi.createTransaction(payload);
    const externalId = res.id || `wompi_${Date.now()}`;
    const attemptedWompi = res.attemptedWompi !== false;

    // mark processing
    await this.prisma.transaction.update({ where: { id }, data: { externalId, status: 'PROCESSING' } });

    // If Wompi responded synchronously as approved, finalize immediately
    const respStatus = (res.status || '').toString().toUpperCase();
    if (respStatus === 'APPROVED' || respStatus === 'SUCCESS') {
      // check stock
      const product = await this.prisma.product.findUnique({ where: { id: tx.productId } });
      if (!product || product.stock < tx.quantity) {
        await this.prisma.transaction.update({ where: { id }, data: { status: 'FAILED' } });
        return { ...tx, status: 'FAILED', attemptedWompi };
      }

      await this.prisma.$transaction([
        this.prisma.product.update({ where: { id: product.id }, data: { stock: product.stock - tx.quantity } }),
        this.prisma.transaction.update({ where: { id }, data: { status: 'SUCCESS' } }),
      ]);

      const updated = await this.prisma.transaction.findUnique({ where: { id } });
      this.logger.log(`Transaction ${id} completed, externalId=${externalId}`);
      return { ...updated, externalId, attemptedWompi };
    }

    // otherwise return processing state; webhook will update later
    return { ...tx, externalId, status: 'PROCESSING', attemptedWompi };
  }

  async getTransaction(id: string) {
    return this.prisma.transaction.findUnique({ where: { id } });
  }
}
