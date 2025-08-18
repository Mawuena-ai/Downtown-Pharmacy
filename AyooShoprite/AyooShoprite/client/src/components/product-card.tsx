import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Product } from '@shared/schema';
import { useCart } from '@/hooks/use-cart';
import { useWishlist } from '@/hooks/use-wishlist';
import { useToast } from '@/hooks/use-toast';
import { CURRENCY } from '@/lib/constants';
import { ShoppingCart, Star, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  showProgress?: boolean;
}

export function ProductCard({ product, compact = false, showProgress = false }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '',
    });
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.id);
    if (added !== false) {
      toast({
        title: added ? "Added to wishlist!" : "Removed from wishlist!",
        description: `${product.name} has been ${added ? 'added to' : 'removed from'} your wishlist.`,
      });
    }
  };

  const getDiscountBadge = () => {
    if (product.discount && product.discount > 0) {
      return (
        <Badge className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
          -{product.discount}%
        </Badge>
      );
    }

    if (product.isNewArrival) {
      return (
        <Badge className="absolute top-2 right-2 bg-ayoo-accent text-white text-xs px-2 py-1 rounded-full font-bold">
          New
        </Badge>
      );
    }

    if (product.isFeatured) {
      return (
        <Badge className="absolute top-2 right-2 bg-ayoo-accent text-white text-xs px-2 py-1 rounded-full font-bold">
          Hot
        </Badge>
      );
    }

    return null;
  };

  const renderRating = () => {
    const rating = parseFloat(product.rating || '0');
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    return (
      <div className="flex items-center text-yellow-400 text-xs mb-2">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${
                i < fullStars 
                  ? 'fill-current' 
                  : i === fullStars && hasHalfStar 
                    ? 'fill-current opacity-50' 
                    : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-gray-500 ml-1">({product.reviewCount})</span>
      </div>
    );
  };

  const stockProgress = product.stockCount ? Math.max(0, Math.min(100, ((product.stockCount) / (product.stockCount + 10)) * 100)) : 0;

  return (
    <div className="relative" data-testid={`product-card-${product.id}`}>
      <div className="relative mb-3">
        <img 
          src={product.images[0] || ''} 
          alt={product.name}
          className={`w-full object-cover rounded-lg ${compact ? 'h-32' : 'h-40'}`}
          data-testid={`product-image-${product.id}`}
        />
        {getDiscountBadge()}
        
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-2 right-2 p-2 rounded-full shadow-md transition-colors ${
            isInWishlist(product.id) 
              ? 'bg-red-500 text-white hover:bg-red-600' 
              : 'bg-white text-gray-400 hover:text-red-500 hover:bg-red-50'
          }`}
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
        </button>
      </div>

      <h3 
        className={`font-medium text-gray-900 mb-2 ${compact ? 'text-sm' : 'text-base'}`}
        data-testid={`product-name-${product.id}`}
      >
        {product.name}
      </h3>

      <div className="flex items-center space-x-2 mb-2">
        <span 
          className={`font-bold text-ayoo-primary ${compact ? 'text-lg' : 'text-xl'}`}
          data-testid={`product-price-${product.id}`}
        >
          {CURRENCY}{product.price}
        </span>
        {product.originalPrice && (
          <span 
            className={`text-gray-500 line-through ${compact ? 'text-sm' : 'text-base'}`}
            data-testid={`product-original-price-${product.id}`}
          >
            {CURRENCY}{product.originalPrice}
          </span>
        )}
      </div>

      {!compact && renderRating()}

      {product.warranty && (
        <p className="text-xs text-ayoo-accent mb-2" data-testid={`product-warranty-${product.id}`}>
          ✓ {product.warranty} Warranty
        </p>
      )}

      {showProgress && product.stockCount && (
        <>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <Progress 
              value={stockProgress} 
              className="bg-ayoo-primary h-2 rounded-full"
              data-testid={`product-progress-${product.id}`}
            />
          </div>
          <p className="text-xs text-gray-600" data-testid={`product-stock-${product.id}`}>
            {product.stockCount} left
          </p>
        </>
      )}

      {!compact && (
        <Button
          onClick={handleAddToCart}
          className="w-full mt-3 bg-ayoo-primary hover:bg-orange-600 text-white"
          size="sm"
          data-testid={`button-add-to-cart-${product.id}`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      )}
    </div>
  );
}
