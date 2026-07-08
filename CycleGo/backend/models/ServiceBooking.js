import mongoose from 'mongoose';

const serviceBookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  serviceType: { type: String, required: true, enum: ['General Service', 'Premium Overhaul', 'Puncture/Tyre Repair', 'Brake/Gear Tuning', 'Repair', 'Annual Maintenance', 'Warranty Claim'] },
  bicycleModel: { type: String, required: true },
  issueDescription: { type: String },
  pickupType: { type: String, required: true, enum: ['Drop at Store', 'Store Drop-off', 'Home Pickup'] },
  pickupAddress: {
    address: String,
    city: String,
    postalCode: String,
    phone: String
  },
  status: { type: String, enum: ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'], default: 'Pending' },
  scheduledDate: { type: Date, required: true }
}, { timestamps: true });

const ServiceBooking = mongoose.model('ServiceBooking', serviceBookingSchema);
export default ServiceBooking;
