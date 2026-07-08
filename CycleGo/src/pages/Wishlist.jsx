import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/product/ProductCard';
import api from '../services/api';

export default function Wishlist() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, [user?.wishlist]);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/auth/wishlist');
      setWishlistItems(data);
    } catch (error) {
      console.error('Failed to fetch wishlist', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20 font-bold">Loading Wishlist...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-8 font-heading">My Wishlist</h1>
      {wishlistItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-neutral-100 shadow-sm">
          <h3 className="text-xl font-medium text-neutral-900">Your wishlist is empty</h3>
          <p className="text-neutral-500 mt-2">Save items that you want to buy later here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
