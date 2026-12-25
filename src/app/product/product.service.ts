import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

export interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
}

@Injectable()
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Wireless Mechanical Keyboard',
      price: 89.99,
      description: 'Compact 75% keyboard with hot-swappable switches.',
    },
    {
      id: 2,
      name: 'USB-C Hub',
      price: 45.0,
      description: '7-in-1 aluminum adapter with HDMI and PD charging.',
    },
    {
      id: 3,
      name: 'Ergonomic Mouse',
      price: 59.5,
      description: 'Vertical wireless mouse for wrist comfort.',
    },
  ];

  private nextId = 4;

  create(createProductDto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      ...createProductDto,
    } as Product;

    this.products.push(newProduct);
    return newProduct;
  }

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const index = this.products.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product #${id} not found`);
    }

    this.products[index] = {
      ...this.products[index],
      ...updateProductDto,
      id,
    };

    return this.products[index];
  }

  remove(id: number): Product {
    const index = this.products.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product #${id} not found`);
    }

    const [deleted] = this.products.splice(index, 1);
    return deleted;
  }
}
