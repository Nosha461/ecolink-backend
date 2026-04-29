import mongoose from 'mongoose';

const { Schema } = mongoose;

const WasteCategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    description: { type: String, trim: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const WasteCategory = mongoose.model('WasteCategory', WasteCategorySchema);
