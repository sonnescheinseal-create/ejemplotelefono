import { Body, Controller, Headers, Post, Req, Logger } from '@nestjs/common';
import { WompiService } from '../payments/wompi.service';
import { PrismaService } from '../adapters/prisma/prisma.service';

@Controller('webhooks')
export class WebhooksController {
  private readonly logger = new Logger(WebhooksController.name);
  constructor(private readonly wompi: WompiService, private readonly prisma: PrismaService) {}

  @Post('wompi')
  async wompiWebhook(@Req() req: any, @Body() body: any, @Headers('x-wompi-signature') signature?: string) {
    const raw = JSON.stringify(body);
    const sig = signature || req.headers['x-wompi-signature'] || req.headers['Wompi-Signature'];
    const ok = this.wompi.verifySignature(raw, sig || '');
    if (!ok) {
      this.logger.warn('Invalid webhook signature');
      return { ok: false };
    }

    // Process common Wompi event structure: { event: 'transaction.updated', data: { id, ... } }
    const event = body.event || body.type || null;
    const data = body.data || body.payload || body;
    this.logger.log(`Webhook event ${event}`);

    try {
      // attempt to extract transaction id
      const externalId = data?.id || data?.transaction?.id || data?.attributes?.id;
      const status = data?.status || data?.attributes?.status || (data?.transaction?.status ?? null);
      if (externalId) {
        // find our transaction by externalId
        const tx = await this.prisma.transaction.findFirst({ where: { externalId } });
        if (tx) {
          const newStatus = status === 'APPROVED' || status === 'SUCCEEDED' || status === 'success' ? 'SUCCESS' : status === 'PENDING' ? 'PROCESSING' : 'FAILED';
          await this.prisma.transaction.update({ where: { id: tx.id }, data: { status: newStatus } });

          if (newStatus === 'SUCCESS') {
            // decrement stock if possible
            const product = await this.prisma.product.findUnique({ where: { id: tx.productId } });
            if (product && product.stock >= tx.quantity) {
              await this.prisma.product.update({ where: { id: product.id }, data: { stock: product.stock - tx.quantity } });
            }
          }
        }
      }
    } catch (err) {
      this.logger.error(err as any);
    }

    return { ok: true };
  }
}
