import { Header } from '@/components/header';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart } from '@/components/shopping-cart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, Mail, FileText } from 'lucide-react';

export default function HelpCenter() {
  const { isOpen: isCartOpen, openCart, closeCart } = useCart();

  const helpTopics = [
    {
      title: 'Place an Order',
      description: 'Learn how to browse products and complete your purchase',
      icon: '🛒',
    },
    {
      title: 'Payment Methods',
      description: 'Information about accepted payment methods and security',
      icon: '💳',
    },
    {
      title: 'Track Your Order',
      description: 'Find out how to track your order status and delivery',
      icon: '📦',
    },
    {
      title: 'Returns & Refunds',
      description: 'Our return policy and how to request refunds',
      icon: '↩️',
    },
    {
      title: 'Shipping Information',
      description: 'Delivery options, costs, and timeframes',
      icon: '🚚',
    },
    {
      title: 'Account Management',
      description: 'Manage your profile, passwords, and preferences',
      icon: '👤',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartOpen={openCart} />
      
      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="help-center-title">
            Help Center
          </h1>
          <p className="text-gray-600 text-lg" data-testid="help-center-description">
            We're here to help you with any questions or issues you may have
          </p>
        </div>

        {/* Quick Contact Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card data-testid="contact-chat">
            <CardHeader className="text-center">
              <MessageCircle className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Live Chat</CardTitle>
              <CardDescription>Chat with our support team</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-ayoo-primary hover:bg-orange-600" data-testid="button-live-chat">
                Start Chat
              </Button>
            </CardContent>
          </Card>

          <Card data-testid="contact-phone">
            <CardHeader className="text-center">
              <Phone className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Call Us</CardTitle>
              <CardDescription>Speak with our customer service</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" data-testid="button-call-support">
                +233 20 123 4567
              </Button>
            </CardContent>
          </Card>

          <Card data-testid="contact-email">
            <CardHeader className="text-center">
              <Mail className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
              <CardTitle>Email Support</CardTitle>
              <CardDescription>Send us your questions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" data-testid="button-email-support">
                help@ayooshoprite.com
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Help Topics */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center" data-testid="help-topics-title">
            Popular Help Topics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {helpTopics.map((topic, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow" data-testid={`help-topic-${index}`}>
                <CardHeader>
                  <div className="text-3xl mb-2">{topic.icon}</div>
                  <CardTitle className="text-lg">{topic.title}</CardTitle>
                  <CardDescription>{topic.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <Card data-testid="faq-section">
          <CardHeader className="text-center">
            <FileText className="w-12 h-12 text-ayoo-primary mx-auto mb-4" />
            <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
            <CardDescription>Find answers to common questions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">How long does delivery take?</h3>
                <p className="text-gray-600">Standard delivery takes 2-5 business days within Accra and 3-7 days for other regions in Ghana.</p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h3>
                <p className="text-gray-600">We accept Mobile Money, Bank Cards (Visa, MasterCard), and Cash on Delivery.</p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Can I return products?</h3>
                <p className="text-gray-600">Yes, we offer a 14-day return policy for most products in their original condition.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Is there a minimum order amount?</h3>
                <p className="text-gray-600">No, there's no minimum order amount. However, free delivery is available for orders over GHS 200.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ShoppingCart isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}