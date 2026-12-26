import { Module } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { ProductController } from './product.controller.js';
import { Product } from './entities/product.entity.js';

@Module({
  controllers: [ProductController],
  providers: [ProductService, Product],
})
export class ProductModule {}
