import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import api from '../services/api';
import { ChevronRight } from 'lucide-react';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters State
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') ? searchParams.get('brand').split(',') : []);
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '100000');
  const [rating, setRating] = useState(searchParams.get('rating') || '');

  const brands = ['Hero', 'Hercules', 'Avon', 'Firefox', 'Montra', 'BSA', 'Trek', 'Giant'];
  const categories = ['Mountain Bikes', 'Road Bikes', 'Hybrid Bikes', 'City Bikes', 'Electric Bikes', 'Kids Cycles', 'Accessories'];

  useEffect(() => {
    // Update state if URL changes from outside (like Navbar)
    setCategory(searchParams.get('category') || '');
    setBrand(searchParams.get('brand') ? searchParams.get('brand').split(',') : []);
    setMaxPrice(searchParams.get('maxPrice') || '100000');
    setRating(searchParams.get('rating') || '');

    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      const cat = searchParams.get('category');
      const brnd = searchParams.get('brand');
      const mxp = searchParams.get('maxPrice');
      const rtg = searchParams.get('rating');

      if (cat) params.category = cat;
      if (brnd) params.brand = brnd;
      if (mxp) params.maxPrice = mxp;
      if (rtg) params.rating = rtg;
      const srch = searchParams.get('search');
      if (srch) params.keyword = srch;

      const { data } = await api.get('/products', { params });
      setProducts(data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBrandChange = (b) => {
    const updatedBrands = brand.includes(b) ? brand.filter(x => x !== b) : [...brand, b];
    if (updatedBrands.length > 0) {
      searchParams.set('brand', updatedBrands.join(','));
    } else {
      searchParams.delete('brand');
    }
    setSearchParams(searchParams);
  };

  const handleCategoryChange = (c) => {
    if (c) {
      searchParams.set('category', c);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  const handlePriceChange = (e) => {
    const val = e.target.value;
    searchParams.set('maxPrice', val);
    setSearchParams(searchParams);
  };

  const handleRatingChange = (r) => {
    searchParams.set('rating', r);
    setSearchParams(searchParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-neutral-500 mb-6">
        <Link to="/" className="hover:text-primary-600">Home</Link>
        <ChevronRight className="w-4 h-4 mx-2" />
        <span className="text-neutral-900 font-semibold">{category || 'All Bicycles'}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-6 bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm h-fit">
          <div>
            <h3 className="font-bold text-neutral-900 mb-3">Categories</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleCategoryChange('')} 
                  className={`text-sm text-left w-full px-2 py-1 rounded ${!category ? 'font-bold bg-primary-50 text-primary-700' : 'text-neutral-600 hover:bg-neutral-50'}`}
                >
                  All Categories
                </button>
              </li>
              {categories.map(c => (
                <li key={c}>
                  <button 
                    onClick={() => handleCategoryChange(c)} 
                    className={`text-sm text-left w-full px-2 py-1 rounded ${category === c ? 'font-bold bg-primary-50 text-primary-700' : 'text-neutral-600 hover:bg-neutral-50'}`}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-neutral-100 pt-6">
            <h3 className="font-bold text-neutral-900 mb-3">Price Range</h3>
            <div className="space-y-4">
              <input 
                type="range" 
                min="0" 
                max="100000" 
                step="1000"
                value={maxPrice} 
                onChange={handlePriceChange}
                className="w-full accent-primary-600"
              />
              <div className="text-sm font-medium text-neutral-700">
                Up to ₹{Number(maxPrice).toLocaleString()}
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-100 pt-6">
            <h3 className="font-bold text-neutral-900 mb-3">Customer Rating</h3>
            <ul className="space-y-2">
              {[4, 3, 2, 1].map(r => (
                <li key={r}>
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-neutral-600 hover:text-primary-600">
                    <input 
                      type="radio" 
                      name="rating" 
                      className="accent-primary-600"
                      checked={rating === String(r)}
                      onChange={() => handleRatingChange(String(r))}
                    />
                    {r}★ & Up
                  </label>
                </li>
              ))}
              <li>
                <label className="flex items-center gap-2 cursor-pointer text-sm text-neutral-600 hover:text-primary-600">
                  <input 
                    type="radio" 
                    name="rating" 
                    className="accent-primary-600"
                    checked={!rating}
                    onChange={() => handleRatingChange('')}
                  />
                  Any Rating
                </label>
              </li>
            </ul>
          </div>

          <div className="border-t border-neutral-100 pt-6">
            <h3 className="font-bold text-neutral-900 mb-3">Brands</h3>
            <div className="space-y-2">
              {brands.map(b => (
                <label key={b} className={`flex items-center gap-2 cursor-pointer p-1 rounded ${brand.includes(b) ? 'bg-primary-50' : 'hover:bg-neutral-50'}`}>
                  <input 
                    type="checkbox" 
                    className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500 accent-primary-600"
                    checked={brand.includes(b)}
                    onChange={() => handleBrandChange(b)}
                  />
                  <span className={`text-sm ${brand.includes(b) ? 'font-medium text-primary-700' : 'text-neutral-600'}`}>{b}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-neutral-900">
              {category || 'All Bicycles'}
            </h1>
            <span className="text-sm text-neutral-500">{products.length} Products</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="card-premium h-80 animate-pulse bg-neutral-200"></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-neutral-100">
              <h3 className="text-xl font-medium text-neutral-900">No products found</h3>
              <p className="text-neutral-500 mt-2">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
