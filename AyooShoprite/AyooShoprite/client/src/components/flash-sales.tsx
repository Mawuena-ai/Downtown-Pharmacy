import { useQuery } from '@tanstack/react-query';
import { Product } from '@shared/schema';
import { ProductCard } from './product-card';
import { useCountdown } from '@/hooks/use-countdown';

export function FlashSales() {
  const countdown = useCountdown();

  const { data: flashSaleProducts = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products', { isFlashSale: 'true' }],
  });

  if (isLoading) {
    return (
      <section className="container mx-auto max-w-7xl px-4 py-8">
        <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-lg overflow-hidden">
          <div className="p-6">
            <div className="animate-pulse">
              <div className="h-8 bg-white bg-opacity-20 rounded w-48 mb-6"></div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-lg p-4 h-64"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto max-w-7xl px-4 py-8" data-testid="flash-sales-section">
      <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mr-4" data-testid="flash-sales-title">
                ⚡ Flash Sales
              </h2>
              <div className="flex items-center space-x-4 text-white">
                <div className="text-center">
                  <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2">
                    <div className="text-2xl font-bold" data-testid="countdown-hours">
                      {countdown.hours.toString().padStart(2, '0')}
                    </div>
                    <div className="text-xs">Hours</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2">
                    <div className="text-2xl font-bold" data-testid="countdown-minutes">
                      {countdown.minutes.toString().padStart(2, '0')}
                    </div>
                    <div className="text-xs">Minutes</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2">
                    <div className="text-2xl font-bold" data-testid="countdown-seconds">
                      {countdown.seconds.toString().padStart(2, '0')}
                    </div>
                    <div className="text-xs">Seconds</div>
                  </div>
                </div>
              </div>
            </div>
            <a 
              href="/search/flash%20sale" 
              className="text-white hover:text-pink-200 font-medium"
              data-testid="link-see-all-flash"
            >
              See All →
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {flashSaleProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg p-4 hover:shadow-lg transition-shadow">
                <ProductCard product={product} compact showProgress />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
