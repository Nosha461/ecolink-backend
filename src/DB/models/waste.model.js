import mongoose from 'mongoose';

const { Schema } = mongoose;

const WASTE_STATUS = ['draft', 'available', 'reserved', 'sold', 'archived'];

const WasteSchema = new Schema(
  {
    factory: { type: Schema.Types.ObjectId, ref: 'Factory', required: true },
    category: { type: Schema.Types.ObjectId, ref: 'WasteCategory', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, trim: true },
    images: {
      type: [{ type: String, trim: true }],
      validate: [(v) => Array.isArray(v) && v.length > 0, 'At least one image is required'],
    },
    status: { type: String, enum: WASTE_STATUS, default: 'available' },
  },
  { timestamps: true }
);

export const Waste = mongoose.model('Waste', WasteSchema);
export { WASTE_STATUS };
