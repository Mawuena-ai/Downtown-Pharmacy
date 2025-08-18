import { useQuery } from '@tanstack/react-query';
import { useRoute } from 'wouter';
import { Product, Category } from '@shared/schema';
import { ProductCard } from '@/components/product-card';
import { Header } from '@/components/header';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart } from '@/components/shopping-cart';

export default function CategoryPage() {
  const [match, params] = useRoute('/category/:slug');
  const { isOpen: isCartOpen, openCart, closeCart } = useCart();
  
  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products', { category: params?.slug }],
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const currentCategory = categories.find(cat => cat.slug === params?.slug);

  if (!match) return null;

  if (productsLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onCartOpen={openCart} />
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ayoo-primary mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="category-title">
            {currentCategory?.name || 'Category'}
          </h1>
          <p className="text-gray-600" data-testid="category-description">
            {products.length} products found
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4" data-testid="category-products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-testid="no-products-message">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>

      <ShoppingCart isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}