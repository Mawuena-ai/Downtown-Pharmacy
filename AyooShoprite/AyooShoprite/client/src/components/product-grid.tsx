import { useQuery } from '@tanstack/react-query';
import { Product } from '@shared/schema';
import { ProductCard } from './product-card';

interface ProductGridProps {
  title: string;
  icon?: string;
  queryParams?: Record<string, string>;
  limit?: number;
  columns?: number;
}

export function ProductGrid({ 
  title, 
  icon, 
  queryParams = {}, 
  limit, 
  columns = 6 
}: ProductGridProps) {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products', queryParams],
  });

  const displayProducts = limit ? products.slice(0, limit) : products;
  const gridCols = columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-6';

  if (isLoading) {
    return (
      <section className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="h-8 bg-gray-300 rounded w-64 animate-pulse"></div>
          <div className="h-6 bg-gray-300 rounded w-20 animate-pulse"></div>
        </div>
        <div className={`grid grid-cols-2 md:grid-cols-4 ${gridCols} gap-4`}>
          {[...Array(limit || 6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
              <div className="h-40 bg-gray-300 rounded-lg mb-4"></div>
              <div className="h-4 bg-gray-300 rounded mb-2"></div>
              <div className="h-6 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto max-w-7xl px-4 py-8" data-testid={`product-grid-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900" data-testid={`grid-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {icon} {title}
        </h2>
        <a 
          href={`/search/${encodeURIComponent(title.toLowerCase())}`}
          className="text-ayoo-primary hover:text-orange-600 font-medium"
          data-testid={`link-see-all-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          See All →
        </a>
      </div>
      
      <div className={`grid grid-cols-2 md:grid-cols-4 ${gridCols} gap-4`}>
        {displayProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
