import type { ChefProfile, Dish, Order, OrderStatus } from '../types/index';

const CART_STORAGE_KEY = 'activeCart';

export interface CartDraftItem {
  dish: Dish;
  quantity: number;
  note: string | null;
}

export interface CartDraft {
  chefId: number;
  chefName: string;
  items: CartDraftItem[];
}

export type OrderOwner = 'chef' | 'diner';

export function emptyCart(chef: ChefProfile): CartDraft {
  return {
    chefId: chef.userId,
    chefName: chef.displayName,
    items: [],
  };
}

export function addDishToCart(cart: CartDraft, dish: Dish): CartDraft {
  const existing = cart.items.find((item) => item.dish.id === dish.id);
  if (!existing) {
    return {
      ...cart,
      items: [...cart.items, { dish, quantity: 1, note: null }],
    };
  }

  return {
    ...cart,
    items: cart.items.map((item) => (
      item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
    )),
  };
}

export function updateCartItemQuantity(cart: CartDraft, dishId: number, quantity: number): CartDraft {
  const nextQuantity = Math.max(0, quantity);
  return {
    ...cart,
    items: cart.items
      .map((item) => (item.dish.id === dishId ? { ...item, quantity: nextQuantity } : item))
      .filter((item) => item.quantity > 0),
  };
}

export function cartItemCount(cart: CartDraft): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function saveCart(cart: CartDraft): void {
  // 小程序页面之间没有共享路由状态，这里用本地存储保留当前点菜单草稿。
  wx.setStorageSync(CART_STORAGE_KEY, cart);
}

export function loadCart(): CartDraft | null {
  return (wx.getStorageSync(CART_STORAGE_KEY) as CartDraft | '') || null;
}

export function clearCart(): void {
  wx.removeStorageSync(CART_STORAGE_KEY);
}

export function orderStatusText(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    pending: '待接单',
    accepted: '已接单',
    rejected: '已拒单',
    completed: '已完成',
    canceled: '已取消',
  };

  return labels[status];
}

export function orderDetailPath(owner: OrderOwner, id: number): string {
  return `/pages/${owner}/order-detail/index?id=${id}`;
}

export function orderTotalText(order: Order): string {
  const count = order.items.reduce((sum, item) => sum + item.quantity, 0);
  return `共 ${count} 份`;
}

export function orderPrimaryName(order: Order, owner: OrderOwner): string {
  const user = owner === 'chef' ? order.diner : order.chef;
  return user?.nickname || (owner === 'chef' ? '食客' : '厨师');
}

export function orderItemSummary(order: Order): string {
  return order.items.map((item) => `${item.dishSnapshot.name} x${item.quantity}`).join('，');
}
