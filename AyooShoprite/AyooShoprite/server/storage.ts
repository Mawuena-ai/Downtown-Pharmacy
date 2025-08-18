import { 
  type Category, type Product, type NewsletterSubscription, 
  type User, type Order, type OrderItem, type WishlistItem,
  type InsertCategory, type InsertProduct, type InsertNewsletter,
  type InsertUser, type LoginData, type InsertOrder, type InsertOrderItem, type InsertWishlistItem
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Products
  getProducts(filters?: { categoryId?: string; isFlashSale?: boolean; isFeatured?: boolean; search?: string }): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getFeaturedProducts(): Promise<Product[]>;
  getFlashSaleProducts(): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Newsletter
  subscribeNewsletter(subscription: InsertNewsletter): Promise<NewsletterSubscription>;

  // Authentication
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserById(id: string): Promise<User | undefined>;
  loginUser(credentials: LoginData): Promise<User | undefined>;
  updateUserLastLogin(userId: string): Promise<void>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrdersByUserId(userId: string): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  updateOrderStatus(orderId: string, status: string): Promise<void>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;
  getOrderItems(orderId: string): Promise<OrderItem[]>;

  // Wishlist
  addToWishlist(item: InsertWishlistItem): Promise<WishlistItem>;
  removeFromWishlist(userId: string, productId: string): Promise<void>;
  getWishlistByUserId(userId: string): Promise<WishlistItem[]>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private newsletters: Map<string, NewsletterSubscription>;
  private users: Map<string, User>;
  private orders: Map<string, Order>;
  private orderItems: Map<string, OrderItem>;
  private wishlistItems: Map<string, WishlistItem>;

  constructor() {
    this.categories = new Map();
    this.products = new Map();
    this.newsletters = new Map();
    this.users = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    this.wishlistItems = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoryData: InsertCategory[] = [
      { name: "Supermarket", slug: "supermarket", description: "Groceries and daily essentials", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop" },
      { name: "Phones & Tablets", slug: "phones-tablets", description: "Latest smartphones and tablets", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop" },
      { name: "Health & Beauty", slug: "health-beauty", description: "Personal care and beauty products", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop" },
      { name: "Home & Office", slug: "home-office", description: "Furniture and office supplies", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop" },
      { name: "Appliances", slug: "appliances", description: "Home and kitchen appliances", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop" },
      { name: "Electronics", slug: "electronics", description: "Electronic devices and gadgets", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop" },
      { name: "Computing", slug: "computing", description: "Computers and accessories", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=300&fit=crop" },
      { name: "Fashion", slug: "fashion", description: "Clothing and accessories", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop" },
      { name: "Sporting Goods", slug: "sporting-goods", description: "Sports and fitness equipment", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop" },
      { name: "Baby Products", slug: "baby-products", description: "Baby care and toys", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop" },
      { name: "Gaming", slug: "gaming", description: "Gaming consoles and accessories", image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop" },
    ];

    categoryData.forEach(cat => {
      const category: Category = { ...cat, id: randomUUID(), parentId: null };
      this.categories.set(category.id, category);
    });

    // Seed products
    const productData: InsertProduct[] = [
      // Flash Sale Products
      {
        name: "Premium Wireless Headphones",
        description: "High-quality noise-cancelling wireless headphones with premium sound",
        price: "299.00",
        originalPrice: "459.00",
        discount: 35,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "electronics")!.id,
        images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"],
        stockCount: 12,
        isFlashSale: true,
        rating: "4.5",
        reviewCount: 47,
        warranty: "1 Year",
        brand: "AudioTech"
      },
      {
        name: "Smart Phone Pro",
        description: "Latest smartphone with advanced camera and processing power",
        price: "899.00",
        originalPrice: "1799.00",
        discount: 50,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "phones-tablets")!.id,
        images: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop"],
        stockCount: 5,
        isFlashSale: true,
        rating: "4.8",
        reviewCount: 123,
        warranty: "2 Years",
        brand: "TechMobile"
      },
      {
        name: "Gaming Laptop Ultra",
        description: "High-performance gaming laptop with RGB keyboard and premium graphics",
        price: "2199.00",
        originalPrice: "3199.00",
        discount: 30,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "computing")!.id,
        images: ["https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=400&h=400&fit=crop"],
        stockCount: 8,
        isFlashSale: true,
        rating: "4.7",
        reviewCount: 89,
        warranty: "2 Years",
        brand: "GameMax"
      },
      {
        name: "Smart Watch Elite",
        description: "Advanced smartwatch with health monitoring and fitness tracking",
        price: "179.00",
        originalPrice: "299.00",
        discount: 40,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "electronics")!.id,
        images: ["https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop"],
        stockCount: 15,
        isFlashSale: true,
        rating: "4.3",
        reviewCount: 156,
        warranty: "1 Year",
        brand: "WatchTech"
      },
      {
        name: "Professional Digital Camera",
        description: "High-resolution digital camera for professional photography",
        price: "749.00",
        originalPrice: "999.00",
        discount: 25,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "electronics")!.id,
        images: ["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop"],
        stockCount: 3,
        isFlashSale: true,
        rating: "4.9",
        reviewCount: 67,
        warranty: "2 Years",
        brand: "PhotoPro"
      },
      {
        name: "Bluetooth Speaker Pro",
        description: "Premium portable Bluetooth speaker with enhanced bass",
        price: "99.00",
        originalPrice: "179.00",
        discount: 45,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "electronics")!.id,
        images: ["https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&h=400&fit=crop"],
        stockCount: 2,
        isFlashSale: true,
        rating: "4.4",
        reviewCount: 234,
        warranty: "1 Year",
        brand: "SoundMax"
      },

      // Top Selling Items
      {
        name: "Wireless Earbuds Pro",
        description: "Premium wireless earbuds with noise cancellation",
        price: "199.00",
        originalPrice: "249.00",
        discount: 20,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "electronics")!.id,
        images: ["https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop"],
        stockCount: 25,
        isFeatured: true,
        isNewArrival: true,
        rating: "4.6",
        reviewCount: 189,
        warranty: "1 Year",
        brand: "AudioMax"
      },
      {
        name: "Power Bank 20000mAh",
        description: "High-capacity power bank with fast charging technology",
        price: "79.00",
        originalPrice: "99.00",
        discount: 20,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "electronics")!.id,
        images: ["https://images.unsplash.com/photo-1609592307530-93087a2b8766?w=400&h=400&fit=crop"],
        stockCount: 50,
        isFeatured: true,
        rating: "4.8",
        reviewCount: 456,
        warranty: "6 Months",
        brand: "PowerTech"
      },
      {
        name: "Premium Leather Wallet",
        description: "Handcrafted genuine leather wallet with RFID protection",
        price: "89.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "fashion")!.id,
        images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"],
        stockCount: 30,
        isFeatured: true,
        rating: "4.5",
        reviewCount: 78,
        brand: "LeatherCraft"
      },
      {
        name: "Fitness Tracker Elite",
        description: "Advanced fitness tracker with heart rate monitoring",
        price: "149.00",
        originalPrice: "199.00",
        discount: 25,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "sporting-goods")!.id,
        images: ["https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop"],
        stockCount: 20,
        isFeatured: true,
        rating: "4.7",
        reviewCount: 234,
        warranty: "1 Year",
        brand: "FitMax"
      },
      {
        name: "Coffee Maker Deluxe",
        description: "Professional coffee maker with programmable settings",
        price: "299.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "appliances")!.id,
        images: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop"],
        stockCount: 15,
        isFeatured: true,
        rating: "4.6",
        reviewCount: 145,
        warranty: "2 Years",
        brand: "BrewMaster"
      },
      {
        name: "Modern Table Lamp",
        description: "Elegant LED table lamp with adjustable brightness",
        price: "129.00",
        originalPrice: "149.00",
        discount: 15,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "home-office")!.id,
        images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"],
        stockCount: 40,
        isFeatured: true,
        rating: "4.4",
        reviewCount: 89,
        warranty: "1 Year",
        brand: "LightDesign"
      },

      // Computing Products
      {
        name: "Gaming Desktop PC",
        description: "High-performance gaming computer with RGB lighting",
        price: "3499.00",
        originalPrice: "4999.00",
        discount: 30,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "computing")!.id,
        images: ["https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=400&fit=crop"],
        stockCount: 10,
        rating: "4.9",
        reviewCount: 56,
        warranty: "2 Years",
        brand: "GameRig"
      },
      {
        name: "Ultra-Thin Laptop",
        description: "Lightweight laptop perfect for work and travel",
        price: "1899.00",
        originalPrice: "2499.00",
        discount: 25,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "computing")!.id,
        images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop"],
        stockCount: 18,
        rating: "4.5",
        reviewCount: 123,
        warranty: "1 Year",
        brand: "SlimTech"
      },
      {
        name: "Mechanical Keyboard RGB",
        description: "Premium mechanical keyboard with customizable RGB lighting",
        price: "189.00",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "computing")!.id,
        images: ["https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop"],
        stockCount: 35,
        isNewArrival: true,
        rating: "4.8",
        reviewCount: 267,
        warranty: "6 Months",
        brand: "TypeMax"
      },
      {
        name: "4K Monitor 27\"",
        description: "Ultra HD 4K monitor with IPS display technology",
        price: "799.00",
        originalPrice: "999.00",
        discount: 20,
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "computing")!.id,
        images: ["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop"],
        stockCount: 12,
        rating: "4.7",
        reviewCount: 189,
        warranty: "3 Years",
        brand: "ViewTech"
      }
    ];

    productData.forEach(prod => {
      const product: Product = { 
        ...prod, 
        id: randomUUID(), 
        createdAt: new Date(),
        inStock: true,
        specifications: null
      };
      this.products.set(product.id, product);
    });
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id, parentId: null };
    this.categories.set(id, category);
    return category;
  }

  async getProducts(filters?: { categoryId?: string; isFlashSale?: boolean; isFeatured?: boolean; search?: string }): Promise<Product[]> {
    let products = Array.from(this.products.values());

    if (filters?.categoryId) {
      products = products.filter(p => p.categoryId === filters.categoryId);
    }

    if (filters?.isFlashSale) {
      products = products.filter(p => p.isFlashSale);
    }

    if (filters?.isFeatured) {
      products = products.filter(p => p.isFeatured);
    }

    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description?.toLowerCase().includes(searchLower) ||
        p.brand?.toLowerCase().includes(searchLower)
      );
    }

    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isFeatured);
  }

  async getFlashSaleProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isFlashSale);
  }

  async searchProducts(query: string): Promise<Product[]> {
    const searchLower = query.toLowerCase();
    return Array.from(this.products.values()).filter(p => 
      p.name.toLowerCase().includes(searchLower) ||
      p.description?.toLowerCase().includes(searchLower) ||
      p.brand?.toLowerCase().includes(searchLower)
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      createdAt: new Date(),
      inStock: true,
      specifications: null
    };
    this.products.set(id, product);
    return product;
  }

  async subscribeNewsletter(insertNewsletter: InsertNewsletter): Promise<NewsletterSubscription> {
    const id = randomUUID();
    const subscription: NewsletterSubscription = { 
      ...insertNewsletter, 
      id, 
      subscribedAt: new Date() 
    };
    this.newsletters.set(id, subscription);
    return subscription;
  }

  // Authentication methods
  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date(),
      lastLoginAt: null
    };
    this.users.set(id, user);
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserById(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async loginUser(credentials: LoginData): Promise<User | undefined> {
    const user = await this.getUserByEmail(credentials.email);
    if (user && user.password === credentials.password) {
      await this.updateUserLastLogin(user.id);
      return user;
    }
    return undefined;
  }

  async updateUserLastLogin(userId: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      const updatedUser = { ...user, lastLoginAt: new Date() };
      this.users.set(userId, updatedUser);
    }
  }

  // Orders methods
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrdersByUserId(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(order => order.userId === userId);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async updateOrderStatus(orderId: string, status: string): Promise<void> {
    const order = this.orders.get(orderId);
    if (order) {
      const updatedOrder = { ...order, status, updatedAt: new Date() };
      this.orders.set(orderId, updatedOrder);
    }
  }

  async createOrderItem(insertOrderItem: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const orderItem: OrderItem = { 
      ...insertOrderItem, 
      id, 
      createdAt: new Date()
    };
    this.orderItems.set(id, orderItem);
    return orderItem;
  }

  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return Array.from(this.orderItems.values()).filter(item => item.orderId === orderId);
  }

  // Wishlist methods
  async addToWishlist(insertWishlistItem: InsertWishlistItem): Promise<WishlistItem> {
    const id = randomUUID();
    const wishlistItem: WishlistItem = { 
      ...insertWishlistItem, 
      id, 
      createdAt: new Date()
    };
    this.wishlistItems.set(id, wishlistItem);
    return wishlistItem;
  }

  async removeFromWishlist(userId: string, productId: string): Promise<void> {
    const itemToRemove = Array.from(this.wishlistItems.values()).find(
      item => item.userId === userId && item.productId === productId
    );
    if (itemToRemove) {
      this.wishlistItems.delete(itemToRemove.id);
    }
  }

  async getWishlistByUserId(userId: string): Promise<WishlistItem[]> {
    return Array.from(this.wishlistItems.values()).filter(item => item.userId === userId);
  }
}

export const storage = new MemStorage();
