import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseFilters,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductService } from './product.service.js';
import { Product } from './entities/product.entity.js';
import { GlobalExceptionFilter } from '../filter/http-exception.filter.js';

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @HttpCode(201)
  create(@Body() createProductDto: CreateProductDto): ApiResponse<Product> {
    const product = this.productService.create(createProductDto);
    return {
      success: true,
      message: 'Product created successfully',
      data: product,
    };
  }

  @Get()
  findAll(): ApiResponse<Product[]> {
    const products = this.productService.findAll();
    return {
      success: true,
      message: 'Products retrieved successfully',
      data: products,
    };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): ApiResponse<Product> {
    const product = this.productService.findOne(id);
    return {
      success: true,
      data: product,
    };
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
  ): ApiResponse<Product> {
    const product = this.productService.update(id, updateProductDto);
    return {
      success: true,
      message: 'Product updated successfully',
      data: product,
    };
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): ApiResponse<Product> {
    const product = this.productService.remove(id);
    return {
      success: true,
      message: 'Product deleted successfully',
      data: product,
    };
  }
}
