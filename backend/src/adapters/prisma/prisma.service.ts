import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
    await this.seedProducts();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  private async seedProducts() {
    // Re-seed products (overwrite) with Spanish translations and reliable image URLs
    await this.product.deleteMany();

    await this.product.createMany({
      data: [
        {
          name: 'Altavoz compacto',
          description: 'Inalámbrico y portátil.',
          price: 49.99,
          imageUrl: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=400&q=80',
          stock: 12,
        },
        {
          name: 'Cargador de viaje',
          description: 'Kit de carga USB-C rápido.',
          price: 24.99,
          imageUrl: 'https://images.unsplash.com/photo-1512058564366-c9e7ff6d5498?auto=format&fit=crop&w=400&q=80',
          stock: 20,
        },
        {
          name: 'Auriculares con cancelación de ruido',
          description: 'Sonido claro con cancelación activa de ruido.',
          price: 79.99,
          imageUrl: 'https://images.unsplash.com/photo-1512499617640-c2f99912f7d8?auto=format&fit=crop&w=400&q=80',
          stock: 8,
        },
        {
          name: 'Smartwatch deportivo',
          description: 'Monitorea tu actividad y salud.',
          price: 129.99,
          imageUrl: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80',
          stock: 15,
        },
        {
          name: 'Cámara instantánea',
          description: 'Imprime tus recuerdos al instante.',
          price: 99.99,
          imageUrl: 'https://images.unsplash.com/photo-1519183071298-a2962ed6a5d2?auto=format&fit=crop&w=400&q=80',
          stock: 10,
        },
        {
          name: 'Teclado mecánico',
          description: 'Retroiluminado y con switches táctiles.',
          price: 89.99,
          imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
          stock: 18,
        },
        {
          name: 'Mochila urbana',
          description: 'Resistente al agua y con múltiples bolsillos.',
          price: 59.99,
          imageUrl: 'https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=400&q=80',
          stock: 14,
        },
        {
          name: 'Lámpara LED inteligente',
          description: 'Controla el color y la intensidad desde el móvil.',
          price: 34.99,
          imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80',
          stock: 22,
        },
        {
          name: 'Auriculares deportivos',
          description: 'Inalámbricos y resistentes al sudor.',
          price: 39.99,
          imageUrl: 'https://images.unsplash.com/photo-1512499617640-c2f99912f7d8?auto=format&fit=crop&w=400&q=80',
          stock: 25,
        },
        {
          name: 'Bolígrafo táctil',
          description: 'Diseñado para tablets y pantallas táctiles.',
          price: 19.99,
          imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
          stock: 30,
        },
      ],
    });
  }
}
