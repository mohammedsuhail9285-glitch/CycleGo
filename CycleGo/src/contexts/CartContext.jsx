import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ cartItems: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart({ cartItems: [] });
    }
  }, [user]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/cart');
      setCart(data);
    } catch (error) {
      console.error('Failed to fetch cart', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product) => {
    if (!user) {
      alert('Please login to add to cart');
      return;
    }
    try {
      await api.post('/cart', {
        productId: product._id,
        name: product.name,
        image: product.assets.images[0],
        price: product.pricing.price,
        qty: 1
      });
      fetchCart();
    } catch (error) {
      console.error('Failed to add to cart', error);
    }
  };

  const updateQuantity = async (productId, qty) => {
    if (qty < 1) return;
    try {
      await api.put('/cart', { productId, qty });
      fetchCart();
    } catch (error) {
      console.error('Failed to update cart', error);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await api.delete(`/cart/${id}`);
      fetchCart();
    } catch (error) {
      console.error('Failed to remove from cart', error);
    }
  };

  const clearCart = async () => {
    try {
      await api.delete('/cart');
      fetchCart();
    } catch (error) {
      console.error('Failed to clear cart', error);
    }
  };

  const cartTotal = cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cartCount = cart.cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, updateQuantity, removeFromCart, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
