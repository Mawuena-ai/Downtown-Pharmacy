import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Product } from '@shared/schema';

const WISHLIST_STORAGE_KEY = 'ayoo-shoprite-wishlist';

export function useWishlist() {
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);
  const { isAuthenticated, user } = useAuth();

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (error) {
        console.error('Failed to parse wishlist from localStorage:', error);
      }
    }
  }, []);

  // Save wishlist to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToWishlist = (productId: string) => {
    if (!isAuthenticated) {
      alert('Please sign in to add items to your wishlist');
      return false;
    }

    if (!wishlistItems.includes(productId)) {
      setWishlistItems(prev => [...prev, productId]);
      return true;
    }
    return false;
  };

  const removeFromWishlist = (productId: string) => {
    setWishlistItems(prev => prev.filter(id => id !== productId));
  };

  const isInWishlist = (productId: string) => {
    return wishlistItems.includes(productId);
  };

  const toggleWishlist = (productId: string) => {
    if (isInWishlist(productId)) {
      removeFromWishlist(productId);
      return false;
    } else {
      return addToWishlist(productId);
    }
  };

  const getWishlistCount = () => {
    return wishlistItems.length;
  };

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    toggleWishlist,
    getWishlistCount,
  };
}