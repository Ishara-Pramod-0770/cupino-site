import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['coffee', 'tea', 'dairy', 'bakery', 'syrups', 'cups', 'food', 'cleaning', 'other'],
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
    },
    unit: {
      type: String,
      enum: ['kg', 'g', 'L', 'ml', 'pcs', 'boxes', 'bags'],
      required: true,
    },
    minStock: {
      type: Number,
      required: true,
      default: 10,
    },
    costPrice: {
      type: Number,
      required: true,
    },
    supplier: {
      name: String,
      contact: String,
      email: String,
    },
    lastRestocked: {
      type: Date,
    },
    expiryDate: {
      type: Date,
    },
    location: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for checking if stock is low
inventorySchema.virtual('isLowStock').get(function () {
  return this.quantity <= this.minStock;
});

// Ensure virtuals are included in JSON
inventorySchema.set('toJSON', { virtuals: true });
inventorySchema.set('toObject', { virtuals: true });

const Inventory = mongoose.model('Inventory', inventorySchema);

export default Inventory;
