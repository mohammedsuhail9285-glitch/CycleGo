import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  orderItems: [{
    name: { type: String, required: true },
    qty: { type: Number, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    product: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Product' }
  }],
  shippingAddress: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    state: { type: String, required: true },
    phone: { type: String, required: true }
  },
  paymentMethod: { type: String, required: true },
  payment: {
    method: { type: String },
    status: { type: String },
    transactionId: { type: String }
  },
  billingDetails: {
    itemsPrice: { type: Number, required: true, default: 0.0 },
    taxPrice: { type: Number, required: true, default: 0.0 },
    shippingPrice: { type: Number, required: true, default: 0.0 },
    totalPrice: { type: Number, required: true, default: 0.0 },
    couponDiscount: { type: Number, default: 0.0 }
  },
  fulfillment: {
    type: { type: String, enum: ['Home Delivery', 'Store Pickup'], required: true },
    status: { type: String, enum: ['Placed', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'], default: 'Placed' },
    expectedDeliveryDate: { type: Date }
  },
  isPaid: { type: Boolean, required: true, default: false },
  paidAt: { type: Date },
  isCancelled: { type: Boolean, default: false }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
export default Order;
