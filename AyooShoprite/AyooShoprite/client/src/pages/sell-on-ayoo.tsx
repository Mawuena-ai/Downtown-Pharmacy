import { Header } from '@/components/header';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart } from '@/components/shopping-cart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Store, TrendingUp, Users, Shield, DollarSign, Truck } from 'lucide-react';

export default function SellOnAyoo() {
  const { isOpen: isCartOpen, openCart, closeCart } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartOpen={openCart} />
      
      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="sell-title">
            Sell on Ayoo Shoprite
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto" data-testid="sell-description">
            Join thousands of sellers reaching millions of customers across Ghana. 
            Start your online business with Ayoo Shoprite's powerful e-commerce platform.
          </p>
          <div className="mt-8">
            <Button className="bg-ayoo-primary hover:bg-orange-600 text-white px-8 py-3 text-lg" data-testid="button-start-selling">
              Start Selling Today
            </Button>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card data-testid="benefit-reach">
            <CardHeader className="text-center">
              <Users className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Massive Reach</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Connect with millions of customers across Ghana and expand your market reach exponentially.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="benefit-growth">
            <CardHeader className="text-center">
              <TrendingUp className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Business Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Leverage our marketing tools and analytics to grow your business faster than ever before.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="benefit-security">
            <CardHeader className="text-center">
              <Shield className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Secure Platform</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Trust our secure payment system and buyer protection to handle transactions safely.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="benefit-fees">
            <CardHeader className="text-center">
              <DollarSign className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Low Fees</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Keep more of your profits with our competitive commission rates and transparent pricing.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="benefit-logistics">
            <CardHeader className="text-center">
              <Truck className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Logistics Support</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Access our nationwide delivery network to fulfill orders efficiently across Ghana.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="benefit-store">
            <CardHeader className="text-center">
              <Store className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Your Online Store</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Create a beautiful branded storefront that showcases your products professionally.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Seller Application Form */}
        <Card className="max-w-2xl mx-auto" data-testid="seller-application">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Apply to Become a Seller</CardTitle>
            <CardDescription>
              Fill out this form to start your journey as an Ayoo Shoprite seller
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="business-name">Business Name</Label>
                <Input id="business-name" placeholder="Your business name" data-testid="input-business-name" />
              </div>
              <div>
                <Label htmlFor="contact-person">Contact Person</Label>
                <Input id="contact-person" placeholder="Your full name" data-testid="input-contact-person" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="business@example.com" data-testid="input-email" />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+233 20 123 4567" data-testid="input-phone" />
              </div>
            </div>

            <div>
              <Label htmlFor="business-type">Business Type</Label>
              <select 
                id="business-type" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ayoo-primary"
                data-testid="select-business-type"
              >
                <option value="">Select business type</option>
                <option value="manufacturer">Manufacturer</option>
                <option value="wholesaler">Wholesaler</option>
                <option value="retailer">Retailer</option>
                <option value="dropshipper">Dropshipper</option>
                <option value="individual">Individual Seller</option>
              </select>
            </div>

            <div>
              <Label htmlFor="products">What products do you plan to sell?</Label>
              <Textarea 
                id="products" 
                placeholder="Describe the products you want to sell on our platform..."
                rows={4}
                data-testid="textarea-products"
              />
            </div>

            <div>
              <Label htmlFor="experience">Selling Experience</Label>
              <Textarea 
                id="experience" 
                placeholder="Tell us about your previous selling experience..."
                rows={3}
                data-testid="textarea-experience"
              />
            </div>

            <Button 
              className="w-full bg-ayoo-primary hover:bg-orange-600 text-white"
              data-testid="button-submit-application"
            >
              Submit Application
            </Button>

            <p className="text-sm text-gray-600 text-center">
              Our team will review your application and get back to you within 2-3 business days.
            </p>
          </CardContent>
        </Card>
      </div>

      <ShoppingCart isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}