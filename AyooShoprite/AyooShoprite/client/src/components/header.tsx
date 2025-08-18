import { useState, useEffect } from 'react';
import { Search, User, ShoppingCart, Menu, MapPin, ChevronDown, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { useQuery } from '@tanstack/react-query';
import { Category } from '@shared/schema';

interface HeaderProps {
  onCartOpen: () => void;
}

export function Header({ onCartOpen }: HeaderProps) {
  const [showCookieBanner, setShowCookieBanner] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { getTotalItems } = useCart();
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const acceptCookies = () => {
    setShowCookieBanner(false);
    localStorage.setItem('cookies-accepted', 'true');
  };

  useEffect(() => {
    const cookiesAccepted = localStorage.getItem('cookies-accepted');
    if (cookiesAccepted) {
      setShowCookieBanner(false);
    }
  }, []);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showUserMenu && !(event.target as Element).closest('[data-testid="button-user-menu"]')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserMenu]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search/${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed top-0 left-0 right-0 bg-ayoo-secondary text-white p-3 z-50 shadow-lg" data-testid="cookie-banner">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between max-w-7xl px-4">
            <p className="text-sm mb-2 md:mb-0">This website uses cookies to enhance your shopping experience.</p>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-ayoo-primary hover:text-orange-400 text-sm underline" data-testid="link-privacy">
                Privacy & Cookie Notice
              </a>
              <Button 
                onClick={acceptCookies}
                className="bg-ayoo-primary hover:bg-orange-600 text-white px-4 py-2 rounded text-sm font-medium"
                data-testid="button-accept-cookies"
              >
                Accept Cookies
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header 
        className={`bg-white shadow-md sticky z-40 transition-all duration-300 ${showCookieBanner ? 'top-16' : 'top-0'}`}
        data-testid="main-header"
      >
        {/* Top Navigation */}
        <div className="border-b border-gray-200">
          <div className="container mx-auto max-w-7xl px-4 py-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center space-x-6">
                <a 
                  href="/sell-on-ayoo" 
                  className="text-ayoo-primary hover:text-orange-600 font-medium"
                  data-testid="link-sell-on-ayoo"
                >
                  Sell on Ayoo Shoprite
                </a>
                <div className="hidden md:flex items-center space-x-4">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    Ghana
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="relative group">
                  <button className="flex items-center hover:text-ayoo-primary" data-testid="button-help-center">
                    Help Center
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </button>
                  {/* Help Dropdown */}
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="py-1">
                      <a href="/help-center" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-help-center">Help Center</a>
                      <a href="/help-center" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-place-order">Place an Order</a>
                      <a href="/help-center" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-pay-order">Pay for Your Order</a>
                      <a href="/track-order" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-track-order">Track Your Order</a>
                      <a href="/help-center" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-cancel-order">Cancel an Order</a>
                      <a href="/help-center" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-create-return">Create a Return</a>
                      <a href="/help-center" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 border-t border-gray-200" data-testid="link-live-chat">Live Chat Support</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl md:text-3xl font-bold text-ayoo-primary" data-testid="logo-main">
                Ayoo Shoprite
              </h1>
              <Badge className="ml-2 text-xs bg-ghana-gold text-ayoo-secondary hidden sm:block" data-testid="badge-ghana">
                GH
              </Badge>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-4 md:mx-8">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Search for products, brands, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ayoo-primary focus:border-transparent"
                  data-testid="input-search"
                />
                <Button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-ayoo-primary hover:bg-orange-600 text-white p-2 rounded-md"
                  data-testid="button-search"
                >
                  <Search className="w-5 h-5" />
                </Button>
              </form>
            </div>

            {/* Account & Cart */}
            <div className="flex items-center space-x-4">
              {/* Account Dropdown */}
              <div className="relative">
                {isAuthenticated ? (
                  <div className="group">
                    <button 
                      className="flex items-center text-gray-700 hover:text-ayoo-primary" 
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      data-testid="button-user-menu"
                    >
                      <User className="w-6 h-6 mr-1" />
                      <span className="hidden md:block">{user?.firstName}</span>
                      <ChevronDown className="w-4 h-4 ml-1" />
                    </button>
                    {/* User Dropdown Menu */}
                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                        <div className="py-1">
                          <div className="px-4 py-2 text-sm text-gray-500 border-b">
                            Hello, {user?.firstName}!
                          </div>
                          <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-my-account">My Account</button>
                          <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-orders">Orders</button>
                          <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" data-testid="link-wishlist">Wishlist</button>
                          <div className="border-t">
                            <button 
                              onClick={logout}
                              className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100" 
                              data-testid="button-logout"
                            >
                              <LogOut className="w-4 h-4 mr-2" />
                              Sign Out
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button 
                    className="flex items-center text-gray-700 hover:text-ayoo-primary" 
                    onClick={openAuthModal}
                    data-testid="button-signin"
                  >
                    <User className="w-6 h-6 mr-1" />
                    <span className="hidden md:block">Sign In</span>
                  </button>
                )}
              </div>

              {/* Cart */}
              <div className="relative">
                <Button
                  onClick={onCartOpen}
                  variant="ghost"
                  className="flex items-center text-gray-700 hover:text-ayoo-primary p-2"
                  data-testid="button-cart"
                >
                  <div className="relative">
                    <ShoppingCart className="w-6 h-6" />
                    {getTotalItems() > 0 && (
                      <Badge 
                        className="absolute -top-2 -right-2 bg-ayoo-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center p-0"
                        data-testid="badge-cart-count"
                      >
                        {getTotalItems()}
                      </Badge>
                    )}
                  </div>
                  <span className="hidden md:block ml-1">Cart</span>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="bg-ayoo-secondary text-white">
          <div className="container mx-auto max-w-7xl px-4">
            <nav className="flex items-center space-x-8 py-3 overflow-x-auto">
              <div className="group relative">
                <button className="flex items-center hover:text-ayoo-primary whitespace-nowrap" data-testid="button-all-categories">
                  <Menu className="w-4 h-4 mr-2" />
                  All Categories
                </button>
                {/* Mega Menu */}
                <div className="absolute top-full left-0 mt-1 w-96 bg-white text-gray-700 rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        {categories.slice(0, Math.ceil(categories.length / 2)).map((category) => (
                          <a 
                            key={category.id} 
                            href={`/category/${category.slug}`} 
                            className="block hover:text-ayoo-primary font-medium"
                            data-testid={`link-category-${category.slug}`}
                          >
                            {category.name}
                          </a>
                        ))}
                      </div>
                      <div className="space-y-2">
                        {categories.slice(Math.ceil(categories.length / 2)).map((category) => (
                          <a 
                            key={category.id} 
                            href={`/category/${category.slug}`} 
                            className="block hover:text-ayoo-primary font-medium"
                            data-testid={`link-category-${category.slug}`}
                          >
                            {category.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {categories.slice(0, 6).map((category) => (
                <a 
                  key={category.id}
                  href={`/category/${category.slug}`} 
                  className="hover:text-ayoo-primary whitespace-nowrap"
                  data-testid={`link-nav-${category.slug}`}
                >
                  {category.name}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200" data-testid="mobile-menu">
            <div className="px-4 py-2 space-y-2">
              {categories.map((category) => (
                <a
                  key={category.id}
                  href={`#category-${category.slug}`}
                  className="block py-2 text-gray-700 hover:text-ayoo-primary"
                  data-testid={`link-mobile-${category.slug}`}
                >
                  {category.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
