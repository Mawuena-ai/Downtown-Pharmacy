import { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { CURRENCY } from '@/lib/constants';

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShoppingCart({ isOpen, onClose }: ShoppingCartProps) {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      alert('Checkout functionality will be implemented soon!');
      setIsCheckingOut(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      {/* Cart Sidebar */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4" data-testid="cart-header">
            <h2 className="text-lg font-semibold text-gray-900">Shopping Cart</h2>
            <div className="flex items-center space-x-2">
              <Badge className="bg-ayoo-primary text-white" data-testid="cart-count-badge">
                {getTotalItems()}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                data-testid="button-close-cart"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4" data-testid="cart-items">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center" data-testid="empty-cart">
                <ShoppingBag className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                <p className="text-gray-500 mb-4">Add some products to get started!</p>
                <Button onClick={onClose} className="bg-ayoo-primary hover:bg-orange-600" data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.productId} className="flex items-center space-x-4 border-b border-gray-100 pb-4" data-testid={`cart-item-${item.productId}`}>
                    {/* Product Image */}
                    <img
                      src={item.image || '/placeholder-product.jpg'}
                      alt={item.name}
                      className="h-16 w-16 flex-shrink-0 rounded-lg object-cover"
                      data-testid={`cart-item-image-${item.productId}`}
                    />
                    
                    {/* Product Details */}
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900" data-testid={`cart-item-name-${item.productId}`}>
                        {item.name}
                      </h3>
                      <p className="text-sm text-ayoo-primary font-semibold" data-testid={`cart-item-price-${item.productId}`}>
                        {CURRENCY}{item.price}
                      </p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2 mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          data-testid={`button-decrease-quantity-${item.productId}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-8 text-center" data-testid={`cart-item-quantity-${item.productId}`}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          data-testid={`button-increase-quantity-${item.productId}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Remove Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.productId)}
                      className="text-red-500 hover:text-red-700"
                      data-testid={`button-remove-item-${item.productId}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 px-6 py-4" data-testid="cart-footer">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">Total:</span>
                <span className="text-xl font-bold text-ayoo-primary" data-testid="cart-total">
                  {CURRENCY}{getTotalPrice().toFixed(2)}
                </span>
              </div>
              
              <Button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-ayoo-primary hover:bg-orange-600 text-white"
                data-testid="button-checkout"
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}