import { Header } from '@/components/header';
import { HeroCarousel } from '@/components/hero-carousel';
import { FlashSales } from '@/components/flash-sales';
import { ProductGrid } from '@/components/product-grid';
import { Newsletter } from '@/components/newsletter';
import { FAQSection } from '@/components/faq-section';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { useCart } from '@/hooks/use-cart';
import { OFFICIAL_STORES } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { CheckCircle, Users, Package } from 'lucide-react';

export default function Home() {
  const { isOpen, closeCart, openCart } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartOpen={openCart} />
      
      <main>
        <HeroCarousel />
        <FlashSales />
        
        <ProductGrid 
          title="🔥 Top Selling Items" 
          queryParams={{ isFeatured: 'true' }}
          limit={6}
        />

        <ProductGrid 
          title="💻 Computing Deals" 
          queryParams={{ categoryId: 'computing' }}
          limit={4}
          columns={4}
        />

        {/* Official Stores Section */}
        <section className="container mx-auto max-w-7xl px-4 py-8" data-testid="official-stores-section">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900" data-testid="official-stores-title">
              🏪 Official Stores
            </h2>
            <a 
              href="#" 
              className="text-ayoo-primary hover:text-orange-600 font-medium"
              data-testid="link-see-all-stores"
            >
              See All →
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {OFFICIAL_STORES.map((store, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 text-center"
                data-testid={`official-store-${index}`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${store.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <span className="text-white font-bold text-lg">{store.initial}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{store.name}</h3>
                <p className="text-xs text-gray-600 mb-3">{store.category}</p>
                <Button 
                  className="bg-ayoo-primary hover:bg-orange-600 text-white text-xs px-4 py-2 rounded-md w-full"
                  data-testid={`button-visit-store-${index}`}
                >
                  Visit Store
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* About Ayoo Shoprite */}
        <section className="bg-gradient-to-br from-ayoo-primary to-orange-600 py-16" data-testid="about-section">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="about-title">
                The Best Online Shopping Site in Ghana
              </h2>
              <p className="text-xl mb-8 max-w-3xl mx-auto" data-testid="about-description">
                Discover an extensive range of products from phones and laptops to TVs, appliances, fashion, and groceries. 
                Experience value-driven offers with guaranteed safe shopping and reliable delivery across Ghana.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Safe Shopping</h3>
                  <p className="text-sm opacity-90">Secure payments and buyer protection guarantee</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Trusted by Thousands</h3>
                  <p className="text-sm opacity-90">Over 500,000+ happy customers across Ghana</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                  <p className="text-sm opacity-90">Quick and reliable delivery to your doorstep</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FAQSection />
        <Newsletter />
      </main>

      <Footer />
      
      <CartDrawer isOpen={isOpen} onClose={closeCart} />
    </div>
  );
}
