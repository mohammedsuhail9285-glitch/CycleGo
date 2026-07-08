import Razorpay from 'razorpay';
import crypto from 'crypto';

let razorpayInstance = null;

const getRazorpayInstance = () => {
  if (!razorpayInstance) {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      if (process.env.NODE_ENV === 'production') {
        throw new Error('CRITICAL: Razorpay keys are missing in production mode.');
      }
      console.warn('Razorpay keys are missing. Using simulated mode.');
      return null;
    }
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return razorpayInstance;
};

export const createRazorpayOrder = async (amountInINR, receiptId) => {
  const instance = getRazorpayInstance();
  if (!instance) {
    // Simulator mode fallback
    return {
      id: `fake_rzp_order_${Math.random().toString(36).substring(2, 9)}`,
      amount: amountInINR * 100,
      currency: 'INR',
      receipt: receiptId,
      status: 'created',
      simulated: true,
    };
  }

  const options = {
    amount: Math.round(amountInINR * 100), // Razorpay accepts in paise
    currency: 'INR',
    receipt: receiptId,
  };

  return await instance.orders.create(options);
};

export const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  const instance = getRazorpayInstance();
  if (!instance) {
    // Simulator mode fallback always returns true for test verification
    return orderId.startsWith('fake_rzp_order_');
  }

  const text = `${orderId}|${paymentId}`;
  const generated_signature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(text)
    .digest('hex');

  return generated_signature === signature;
};
