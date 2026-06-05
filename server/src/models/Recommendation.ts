import mongoose, { Schema, Document } from 'mongoose';

export interface IRecommendation extends Document {
  user: Schema.Types.ObjectId;
  products: Schema.Types.ObjectId[];
  reason: string;
  type: 'history' | 'wishlist' | 'trending' | 'ai_generated';
  isActive: boolean;
}

const recommendationSchema = new Schema<IRecommendation>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    products: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    reason: { type: String, required: true },
    type: {
      type: String,
      enum: ['history', 'wishlist', 'trending', 'ai_generated'],
      default: 'trending',
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

recommendationSchema.index({ user: 1, type: 1 });

export default mongoose.model<IRecommendation>('Recommendation', recommendationSchema);
