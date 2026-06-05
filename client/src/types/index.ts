export interface User {
  _id?: string;
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
  phone?: string;
  preferences?: {
    gender?: string;
    ageRange?: string;
    style?: string;
    budget?: string;
  };
  addresses?: Address[];
  viewHistory?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Address {
  _id?: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: Category | string;
  brand: string;
  sku: string;
  sizes: string[];
  colors: Color[];
  specifications: Specification[];
  stock: number;
  rating: number;
  numReviews: number;
  isFeatured: boolean;
  isTrending: boolean;
  tags: string[];
  material?: string;
  occasion?: string[];
  gender: 'men' | 'women' | 'unisex';
  createdAt: string;
}

export interface Color {
  name: string;
  hex: string;
}

export interface Specification {
  key: string;
  value: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface Review {
  _id: string;
  user: { _id: string; name: string; avatar?: string };
  product: string;
  name: string;
  rating: number;
  comment: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Order {
  _id: string;
  user: string | { _id: string; name: string; email: string };
  orderItems: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  itemsPrice: number;
  shippingPrice: number;
  discount: number;
  totalPrice: number;
  couponCode?: string;
  status: 'processing' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  trackingNumber?: string;
  createdAt: string;
}

export interface OrderItem {
  product: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
}

export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

export interface WishlistItem {
  _id: string;
  user: string;
  products: Product[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalProducts: number;
  totalUsers: number;
  totalRevenue: number;
  recentOrders: Order[];
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  products?: T;
  total?: number;
  pages?: number;
  page?: number;
}

export interface CouponValidation {
  valid: boolean;
  discount: number;
  discountType: string;
  discountValue: number;
  code: string;
  message?: string;
}
