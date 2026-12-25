import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BrandModule } from './app/brand/brand.module.js';
import { ProductModule } from './app/product/product.module.js';

@Module({
  imports: [BrandModule, ProductModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
