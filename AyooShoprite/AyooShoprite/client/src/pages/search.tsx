import { useQuery } from '@tanstack/react-query';
import { useRoute } from 'wouter';
import { Product } from '@shared/schema';
import { ProductCard } from '@/components/product-card';
import { Header } from '@/components/header';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart } from '@/components/shopping-cart';

export default function SearchPage() {
  const [match, params] = useRoute('/search/:query');
  const { isOpen: isCartOpen, openCart, closeCart } = useCart();
  
  const searchQuery = params?.query ? decodeURIComponent(params.query) : '';
  
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/search', { q: searchQuery }],
    enabled: !!searchQuery,
  });

  if (!match || !searchQuery) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onCartOpen={openCart} />
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Please enter a search term.</p>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onCartOpen={openCart} />
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ayoo-primary mx-auto"></div>
            <p className="mt-4 text-gray-600">Searching products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartOpen={openCart} />
      
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="search-title">
            Search Results for "{searchQuery}"
          </h1>
          <p className="text-gray-600" data-testid="search-results-count">
            {products.length} products found
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4" data-testid="search-results-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-testid="no-search-results">
            <p className="text-gray-500 text-lg">No products found for "{searchQuery}".</p>
            <p className="text-gray-400 mt-2">Try searching with different keywords.</p>
          </div>
        )}
      </div>

      <ShoppingCart isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}