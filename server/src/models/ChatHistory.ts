import mongoose, { Schema, Document } from 'mongoose';

export interface IChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface IChatHistory extends Document {
  user: Schema.Types.ObjectId;
  sessionId: string;
  messages: IChatMessage[];
  isActive: boolean;
}

const chatMessageSchema = new Schema<IChatMessage>({
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const chatHistorySchema = new Schema<IChatHistory>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    sessionId: { type: String, required: true },
    messages: [chatMessageSchema],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

chatHistorySchema.index({ user: 1, sessionId: 1 });

export default mongoose.model<IChatHistory>('ChatHistory', chatHistorySchema);
