import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: Schema.Types.ObjectId;
  subcategory?: string;
  brand: string;
  sku: string;
  sizes: string[];
  colors: IColor[];
  specifications: Record<string, string>[];
  stock: number;
  rating: number;
  numReviews: number;
  isFeatured: boolean;
  isTrending: boolean;
  tags: string[];
  material?: string;
  occasion?: string[];
  gender: 'men' | 'women' | 'unisex';
  createdAt: Date;
  updatedAt: Date;
}

export interface IColor {
  name: string;
  hex: string;
}

const colorSchema = new Schema<IColor>({
  name: { type: String, required: true },
  hex: { type: String, required: true },
}, { _id: false });

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true, maxlength: 200 },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0 },
    images: [{ type: String, required: true }],
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    subcategory: { type: String },
    brand: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    sizes: [{ type: String }],
    colors: [colorSchema],
    specifications: [{
      key: { type: String },
      value: { type: String },
    }],
    stock: { type: Number, required: true, default: 0, min: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    tags: [{ type: String }],
    material: { type: String },
    occasion: [{ type: String }],
    gender: { type: String, enum: ['men', 'women', 'unisex'], default: 'unisex' },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', tags: 'text', brand: 'text' });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ isFeatured: 1 });
productSchema.index({ isTrending: 1 });

export default mongoose.model<IProduct>('Product', productSchema);
