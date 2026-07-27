export class CreateTransactionDto {
  productId!: string;
  quantity!: number;
  deliveryName?: string;
  deliveryAddress?: string;
  deliveryEmail?: string;
}
