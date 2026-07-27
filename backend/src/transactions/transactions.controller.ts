import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post()
  async create(@Body() body: CreateTransactionDto) {
    const delivery = {
      name: body.deliveryName,
      address: body.deliveryAddress,
      email: body.deliveryEmail,
    };
    return this.transactionsService.createTransaction(body.productId, body.quantity, delivery);
  }

  @Post(':id/pay')
  async pay(@Param('id') id: string) {
    return this.transactionsService.payTransaction(id);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.transactionsService.getTransaction(id);
  }
}
