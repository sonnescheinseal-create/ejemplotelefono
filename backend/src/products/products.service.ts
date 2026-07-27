import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../adapters/prisma/prisma.service';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    const count = await this.prisma.product.count();
    if (count === 0) {
      await this.prisma.product.createMany({
        data: [
          { name: 'Compact Speaker', description: 'Wireless and portable.', price: 49.99, imageUrl: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=400&q=80', stock: 12 },
          { name: 'Travel Charger', description: 'Fast USB-C charging kit.', price: 24.99, imageUrl: 'https://images.unsplash.com/photo-1512058564366-c9e7ff6d5498?auto=format&fit=crop&w=400&q=80', stock: 20 },
          { name: 'Noise Earbuds', description: 'Clear sound with active noise cancellation.', price: 79.99, imageUrl: 'https://images.unsplash.com/photo-1512499617640-c2f99912f7d8?auto=format&fit=crop&w=400&q=80', stock: 8 },
        ],
      });
    }
  }
}
