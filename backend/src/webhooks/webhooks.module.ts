import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { PaymentsModule } from '../payments/payments.module';
import { PrismaModule } from '../adapters/prisma/prisma.module';

@Module({
  imports: [PaymentsModule, PrismaModule],
  controllers: [WebhooksController],
})
export class WebhooksModule {}
