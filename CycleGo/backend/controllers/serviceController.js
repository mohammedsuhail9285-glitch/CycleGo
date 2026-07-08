import ServiceBooking from '../models/ServiceBooking.js';

export const createServiceBooking = async (req, res) => {
  try {
    const { serviceType, bicycleModel, issueDescription, pickupType, pickupAddress, scheduledDate } = req.body;

    const booking = new ServiceBooking({
      user: req.user._id,
      serviceType,
      bicycleModel,
      issueDescription,
      pickupType,
      pickupAddress: pickupType === 'Home Pickup' ? pickupAddress : undefined,
      scheduledDate
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyServiceBookings = async (req, res) => {
  try {
    const bookings = await ServiceBooking.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
