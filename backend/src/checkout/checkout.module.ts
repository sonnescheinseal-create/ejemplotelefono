import { Module } from '@nestjs/common';
import { CheckoutController } from './checkout.controller';
import { CheckoutUseCase } from '../use-cases/checkout.usecase';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [ProductsModule],
  providers: [CheckoutUseCase],
  controllers: [CheckoutController],
})
export class CheckoutModule {}
