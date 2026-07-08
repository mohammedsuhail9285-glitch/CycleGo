import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Cart from '../models/Cart.js';
import { createRazorpayOrder, verifyRazorpaySignature } from '../utils/razorpay.js';

export const initiatePayment = async (req, res) => {
  try {
    // Securely calculate total price from user's cart and DB prices
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || cart.cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let itemsPrice = 0;
    for (const item of cart.cartItems) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(400).json({ message: `Product not found` });
      itemsPrice += product.price * item.qty;
    }

    const taxPrice = itemsPrice * 0.12;
    const shippingPrice = 0;
    const totalPrice = itemsPrice + taxPrice + shippingPrice;

    const receiptId = `receipt_${Date.now()}`;
    const rzpOrder = await createRazorpayOrder(totalPrice, receiptId);
    res.status(201).json(rzpOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addOrderItems = async (req, res) => {
  try {
    const {
      orderItems: clientOrderItems, // still accepted to know what client intended
      shippingAddress,
      paymentMethod,
      fulfillmentType,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (!clientOrderItems || clientOrderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    // Razorpay payment verification if chosen
    if (paymentMethod === 'Razorpay (UPI/Cards)') {
      const isValid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
      if (!isValid) {
        return res.status(400).json({ message: 'Payment verification failed' });
      }
    }

    let itemsPrice = 0;
    const validatedOrderItems = [];

    // Check stock and decrement atomically with rollback array if something fails
    const decrementedProducts = [];
    try {
      for (const item of clientOrderItems) {
        const product = await Product.findOneAndUpdate(
          { _id: item.product, 'inventory.stockCount': { $gte: item.qty } },
          { $inc: { 'inventory.stockCount': -item.qty } },
          { new: true }
        );

        if (!product) {
          throw new Error(`Insufficient stock for product ID ${item.product}`);
        }

        decrementedProducts.push({ id: item.product, qty: item.qty });
        itemsPrice += product.price * item.qty;
        
        validatedOrderItems.push({
          name: product.name,
          qty: item.qty,
          image: product.assets.thumbnail,
          price: product.price,
          product: product._id
        });
      }
    } catch (err) {
      // Rollback
      for (const dec of decrementedProducts) {
        await Product.updateOne({ _id: dec.id }, { $inc: { 'inventory.stockCount': dec.qty } });
      }
      return res.status(400).json({ message: err.message });
    }

    const taxPrice = itemsPrice * 0.12;
    const shippingPrice = 0;
    const totalPrice = itemsPrice + taxPrice + shippingPrice;

    const order = new Order({
      orderItems: validatedOrderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      billingDetails: {
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice
      },
      payment: {
        method: paymentMethod === 'Razorpay (UPI/Cards)' ? 'Online' : 'COD',
        status: paymentMethod === 'Razorpay (UPI/Cards)' ? 'Paid' : 'Pending',
        transactionId: razorpay_payment_id || `cod_${Date.now()}`
      },
      fulfillment: {
        type: fulfillmentType || 'Home Delivery',
        status: 'Placed'
      },
      isPaid: paymentMethod === 'Razorpay (UPI/Cards)',
      paidAt: paymentMethod === 'Razorpay (UPI/Cards)' ? Date.now() : undefined
    });

    const createdOrder = await order.save();
    
    // Clear cart after successful order
    await Cart.findOneAndUpdate({ user: req.user._id }, { cartItems: [] });
    
    res.status(201).json(createdOrder);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (order) {
      if (req.user.role === 'admin' || order.user._id.toString() === req.user._id.toString()) {
        res.json(order);
      } else {
        res.status(401).json({ message: 'Not authorized to view this order' });
      }
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

