import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const price = product.pricing?.price || product.price || 0;
  const mrp = product.pricing?.mrp || Math.floor(price * 1.2);
  const discount = product.pricing?.discount || 0;
  const stockCount = product.inventory?.stockCount || 0;
  const ratingAvg = product.ratings?.average || 4.5;
  const ratingCount = product.ratings?.count || 12;

  return (
    <div className="card-premium flex flex-col h-full group p-5 bg-white transition-all duration-300">
      {/* Product Image */}
      <div className="relative aspect-square w-full mb-6 bg-neutral-50 rounded-xl overflow-hidden flex items-center justify-center p-4">
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-accent-red text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-md">
            {discount}% OFF
          </span>
        )}
        <Link to={`/products/${product._id}`} className="block w-full h-full">
          <img 
            src={product.image || (product.assets && product.assets.images[0]) || 'https://via.placeholder.com/400'} 
            alt={product.name} 
            className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        
        {/* Quick Add Overlay on Hover */}
        {stockCount > 0 && (
          <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto flex justify-center">
             <button
              onClick={() => addToCart(product, 1)}
              className="bg-neutral-900 text-white p-3 rounded-full shadow-xl hover:bg-primary-600 transition-colors"
            >
              <ShoppingCart size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1">
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill={i < Math.floor(ratingAvg) ? "currentColor" : "none"} stroke="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
              </svg>
            ))}
          </div>
          <span className="text-[10px] text-neutral-500 font-medium">({ratingCount})</span>
        </div>
        
        <Link to={`/products/${product._id}`}>
          <h3 className="text-base font-bold text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-2 leading-snug mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-auto pt-4 flex items-end justify-between border-t border-neutral-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-neutral-900">
                ₹{price.toLocaleString()}
              </span>
              {mrp > price && (
                <span className="text-xs text-neutral-400 line-through font-medium mt-1">
                  ₹{mrp.toLocaleString()}
                </span>
              )}
            </div>
            {/* Stock Indicator */}
            {stockCount > 0 && stockCount <= 5 ? (
              <div className="text-[10px] text-accent-red font-bold mt-1 uppercase tracking-wide">
                Only {stockCount} left
              </div>
            ) : stockCount === 0 ? (
              <div className="text-[10px] text-neutral-400 font-bold mt-1 uppercase tracking-wide">
                Out of Stock
              </div>
            ) : (
              <div className="text-[10px] text-accent-green font-bold mt-1 uppercase tracking-wide">
                In Stock
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
