import { useState } from 'react';
import { Header } from '@/components/header';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart } from '@/components/shopping-cart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

export default function TrackOrder() {
  const { isOpen: isCartOpen, openCart, closeCart } = useCart();
  const [trackingId, setTrackingId] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [isTracking, setIsTracking] = useState(false);

  const handleTrackOrder = async () => {
    if (!trackingId.trim()) return;
    
    setIsTracking(true);
    
    // Simulate API call with mock data
    setTimeout(() => {
      const mockOrder = {
        orderId: trackingId,
        status: 'shipped',
        estimatedDelivery: '2024-01-25',
        items: [
          { name: 'Premium Wireless Headphones', quantity: 1, price: '299.99' },
          { name: 'Smartphone Case', quantity: 2, price: '45.00' }
        ],
        timeline: [
          { status: 'Order Placed', date: '2024-01-20', completed: true, icon: Package },
          { status: 'Processing', date: '2024-01-21', completed: true, icon: Clock },
          { status: 'Shipped', date: '2024-01-23', completed: true, icon: Truck },
          { status: 'Delivered', date: '2024-01-25', completed: false, icon: CheckCircle }
        ]
      };
      
      setTrackingResult(mockOrder);
      setIsTracking(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartOpen={openCart} />
      
      <div className="container mx-auto max-w-4xl px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="track-order-title">
            Track Your Order
          </h1>
          <p className="text-gray-600 text-lg" data-testid="track-order-description">
            Enter your order ID or tracking number to see the latest updates
          </p>
        </div>

        {/* Tracking Input */}
        <Card className="mb-8" data-testid="tracking-input-card">
          <CardHeader>
            <CardTitle>Enter Tracking Information</CardTitle>
            <CardDescription>
              You can find your order ID in your confirmation email or account dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="tracking-id">Order ID or Tracking Number</Label>
                <Input
                  id="tracking-id"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  placeholder="Enter your order ID (e.g., AYO123456789)"
                  data-testid="input-tracking-id"
                />
              </div>
              <Button
                onClick={handleTrackOrder}
                disabled={!trackingId.trim() || isTracking}
                className="w-full bg-ayoo-primary hover:bg-orange-600"
                data-testid="button-track-order"
              >
                {isTracking ? 'Tracking...' : 'Track Order'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tracking Results */}
        {trackingResult && (
          <div className="space-y-6">
            {/* Order Summary */}
            <Card data-testid="order-summary-card">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Order #{trackingResult.orderId}</CardTitle>
                    <CardDescription>Estimated delivery: {trackingResult.estimatedDelivery}</CardDescription>
                  </div>
                  <Badge className={getStatusColor(trackingResult.status)}>
                    {trackingResult.status.toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h4 className="font-medium">Items in this order:</h4>
                  {trackingResult.items.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between text-sm text-gray-600">
                      <span>{item.name} (x{item.quantity})</span>
                      <span>GHS {item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Timeline */}
            <Card data-testid="order-timeline-card">
              <CardHeader>
                <CardTitle>Order Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trackingResult.timeline.map((step: any, index: number) => {
                    const Icon = step.icon;
                    return (
                      <div key={index} className="flex items-center space-x-4">
                        <div className={`p-3 rounded-full ${step.completed ? 'bg-ayoo-primary text-white' : 'bg-gray-200 text-gray-400'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-medium ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                            {step.status}
                          </h4>
                          <p className={`text-sm ${step.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                            {step.completed ? `Completed on ${step.date}` : `Expected by ${step.date}`}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Help Section */}
        <Card className="mt-8" data-testid="tracking-help-card">
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-600">
                If you're having trouble tracking your order or need assistance:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" data-testid="button-contact-support">
                  Contact Customer Support
                </Button>
                <Button variant="outline" data-testid="button-help-center">
                  Visit Help Center
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ShoppingCart isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}