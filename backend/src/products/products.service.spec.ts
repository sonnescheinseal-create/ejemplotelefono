import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { PrismaService } from '../adapters/prisma/prisma.service';

const mockPrisma = {
  product: {
    count: jest.fn().mockResolvedValue(0),
    createMany: jest.fn().mockResolvedValue(true),
    findMany: jest.fn().mockResolvedValue([]),
  },
};

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should seed database when empty', async () => {
    await service.onModuleInit();
    expect(mockPrisma.product.count).toHaveBeenCalled();
    expect(mockPrisma.product.createMany).toHaveBeenCalled();
  });
});
