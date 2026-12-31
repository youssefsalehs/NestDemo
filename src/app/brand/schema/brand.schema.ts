import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ timestamps: true })
export class Brand {
  @Prop({
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 40,
  })
  name: string;
  @Prop({
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 400,
  })
  description: string;
  @Prop({ type: String })
  logo: string;
  @Prop({ type: Boolean, default: true })
  isActive: boolean;
}
export type BrandDocument = HydratedDocument<Brand>;

export const brandSchema = SchemaFactory.createForClass(Brand);
