import { Search, ShoppingCart, User, Heart, Menu, MapPin, ChevronDown } from 'lucide-react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { user } = useAuth();
  const { cartCount } = useCart();
  const wishlistCount = user?.wishlist?.length || 0;
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParamsUrl] = useSearchParams();
  const currentCategory = searchParamsUrl.get('category');
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getNavClass = (path, categoryMatch = null) => {
    let isActive = false;
    if (categoryMatch) {
      isActive = location.pathname === '/products' && currentCategory === categoryMatch;
    } else if (path === '/products' && !categoryMatch) {
      isActive = location.pathname === '/products' && !currentCategory;
    } else {
      isActive = location.pathname === path;
    }
    return `text-sm font-medium transition-colors ${isActive ? 'text-primary-600' : 'text-neutral-600 hover:text-neutral-900'}`;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-0' : 'bg-white py-2'}`}>
      {/* Top Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-8">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <span className="text-2xl font-black tracking-tighter text-neutral-900">
              CYCLE<span className="text-primary-600">GO</span>
            </span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-neutral-400 group-focus-within:text-primary-500 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Search for bicycles, accessories..." 
              className="w-full pl-12 pr-4 py-2.5 bg-neutral-100 border-transparent focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 rounded-xl outline-none transition-all duration-300 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Right Navigation */}
          <div className="flex items-center gap-6 flex-shrink-0">
            <Link to={user ? "/profile" : "/login"} className="hidden sm:flex items-center gap-2 text-neutral-600 hover:text-primary-600 transition-colors">
              <User size={22} strokeWidth={1.5} />
              <div className="flex flex-col text-xs">
                <span className="font-semibold text-neutral-900">{user ? user.name.split(' ')[0] : 'Sign In'}</span>
                <span>Account</span>
              </div>
            </Link>
            
            <Link to="/wishlist" className="relative text-neutral-600 hover:text-accent-red transition-colors">
              <Heart size={24} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative text-neutral-600 hover:text-primary-600 transition-colors">
              <ShoppingCart size={24} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Secondary Navigation (Categories) */}
      <nav className={`border-t border-neutral-100 transition-all duration-300 ${scrolled ? 'hidden' : 'block'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 h-12 overflow-x-auto whitespace-nowrap hide-scrollbar">
            <Link to="/products" className={`flex items-center gap-1 ${getNavClass('/products')}`}>
               All Bicycles
            </Link>
            <Link to="/products?category=Mountain+Bikes" className={getNavClass('/products', 'Mountain Bikes')}>Mountain Bikes</Link>
            <Link to="/products?category=Road+Bikes" className={getNavClass('/products', 'Road Bikes')}>Road Bikes</Link>
            <Link to="/products?category=Electric+Bikes" className={getNavClass('/products', 'Electric Bikes')}>E-Bikes</Link>
            <Link to="/products?category=Accessories" className={getNavClass('/products', 'Accessories')}>Accessories</Link>
            <div className="h-4 w-px bg-neutral-200 mx-2"></div>
            <Link to="/service" className="text-sm font-semibold text-primary-600 flex items-center gap-1 hover:text-primary-700">
              Book Service
            </Link>
            <Link to="/deals" className="text-sm font-semibold text-accent-red flex items-center gap-1 hover:text-red-700">
              Today's Deals
            </Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-sm font-semibold text-neutral-900 ml-auto bg-neutral-100 px-3 py-1 rounded-md hover:bg-neutral-200 transition-colors">
                Admin Panel
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
