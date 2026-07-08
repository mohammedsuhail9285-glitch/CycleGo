import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, required: true },
  comment: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  images: [String]
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  brand: { type: String, required: true, enum: ['Hero', 'Hercules', 'Avon', 'Firefox', 'Montra', 'BSA', 'Atlas', 'Mach City', 'Trek', 'Giant', 'Scott', 'Polygon', 'Cannondale'] },
  category: { type: String, required: true, enum: ['Mountain Bikes', 'Road Bikes', 'Hybrid Bikes', 'City Bikes', 'Electric Bikes', 'Kids Cycles', 'Girls Cycles', 'Ladies Cycles', 'BMX', 'Fat Bikes', 'Gear Cycles', 'Single Speed', 'Accessories'] },
  description: { type: String, required: true },
  pricing: {
    mrp: { type: Number, required: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    emiStartingFrom: { type: Number }
  },
  specifications: {
    frameSize: String,
    wheelSize: String,
    brakeType: String,
    frameMaterial: String,
    gearDetails: String,
    weight: String,
    suitableHeight: String,
    recommendedAge: String,
    colors: [String]
  },
  assets: {
    images: [String],
    view360: [String],
    videoUrl: String
  },
  inventory: {
    stockCount: { type: Number, required: true, default: 0 },
    lowStockAlertThreshold: { type: Number, default: 5 }
  },
  ratings: {
    average: { type: Number, required: true, default: 0 },
    count: { type: Number, required: true, default: 0 },
    reviews: [reviewSchema]
  },
  questions: [{
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    question: { type: String, required: true },
    answer: { type: String },
    answeredAt: { type: Date }
  }]
}, { timestamps: true });

productSchema.index({ name: 'text', description: 'text', brand: 'text', category: 'text' });

const Product = mongoose.model('Product', productSchema);
export default Product;
