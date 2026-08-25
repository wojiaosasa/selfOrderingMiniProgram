export type UserRole = 'chef' | 'diner';
export type DishCategory = 'meat' | 'small_meat' | 'vegetable' | 'soup';
export type DishStatus = 'active' | 'inactive';
export type OrderStatus = 'pending' | 'accepted' | 'rejected' | 'completed' | 'canceled';

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T | null;
}

export interface UserProfile {
  id: number;
  openid?: string;
  role: UserRole | null;
  nickname: string;
  avatarUrl: string;
  phone: string | null;
}

export interface ChefProfile {
  id: number;
  userId: number;
  displayName: string;
  avatarUrl: string;
  bio: string | null;
  serviceNote: string | null;
  isAcceptingOrders: boolean;
  bindingCode?: string;
}

export interface Dish {
  id: number;
  chefId: number;
  name: string;
  imageUrl: string;
  category: DishCategory;
  recipe: string | null;
  tasteNote: string | null;
  price: string | null;
  portionNote: string | null;
  status: DishStatus;
  sortOrder: number;
}

export interface Binding {
  id: number;
  status: 'active';
  chef: ChefProfile;
}

export interface BoundDiner {
  id: number;
  status: 'active';
  diner: {
    id: number;
    nickname: string;
    avatarUrl: string;
    phone: string | null;
  };
}

export interface UploadResult {
  url: string;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  note?: string | null;
}

export interface OrderItemSnapshot {
  id: number;
  name: string;
  imageUrl: string;
  category: DishCategory;
  price: string | null;
  portionNote: string | null;
}

export interface OrderItem {
  id: number;
  dishId: number | null;
  dishSnapshot: OrderItemSnapshot;
  quantity: number;
  note: string | null;
}

export interface OrderUserSummary {
  id: number;
  nickname: string;
  avatarUrl: string;
  phone?: string | null;
}

export interface Order {
  id: number;
  orderNo: string;
  chefId: number;
  dinerId: number;
  status: OrderStatus;
  expectedTime: string | null;
  note: string | null;
  contactPhone: string | null;
  rejectReason: string | null;
  items: OrderItem[];
  chef: OrderUserSummary | null;
  diner: OrderUserSummary | null;
  createdAt: string;
  updatedAt: string;
}
