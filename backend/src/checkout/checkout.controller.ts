import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CheckoutUseCase, CheckoutPayload } from '../use-cases/checkout.usecase';

@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkoutUseCase: CheckoutUseCase) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async checkout(@Body() payload: CheckoutPayload) {
    const result = await this.checkoutUseCase.execute(payload);
    if (!result.isSuccess) {
      return { status: 'failed', message: result.error };
    }
    return result.value;
  }
}
