import { InjectModel } from '@nestjs/mongoose';
import { Brand } from '../schema/brand.schema.js';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';

@Injectable()
export class BrandRepository {
  constructor(
    @InjectModel(Brand.name) private readonly brandModel: Model<Brand>,
  ) {}
}
