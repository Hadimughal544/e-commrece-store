export type { Role, OrderStatus } from "@/generated/prisma/client";

export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  search?: string;
  sort?: "newest" | "price-asc" | "price-desc" | "rating" | "name";
  page?: number;
  limit?: number;
}

export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
}

export interface CartItemLocal {
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
}

export interface DashboardStats {
  totalSales: number;
  ordersCount: number;
  productsCount: number;
  usersCount: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface StatusCount {
  status: string;
  count: number;
}

export interface DashboardAnalytics {
  revenueByDay: RevenueDataPoint[];
  ordersByStatus: StatusCount[];
}
