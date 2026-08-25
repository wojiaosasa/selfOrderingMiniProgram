import type { CartItem, Order } from '@/types/index';
import { request } from './request';

export interface CreateOrderPayload {
  chefId: number;
  items: Array<{
    dishId: number;
    quantity: number;
    note?: string | null;
  }>;
  expectedTime?: string | null;
  note?: string | null;
  contactPhone?: string | null;
}

export function createOrderFromCart(
  chefId: number,
  cartItems: CartItem[],
  details: Omit<CreateOrderPayload, 'chefId' | 'items'>,
): Promise<Order> {
  return request<Order, CreateOrderPayload>('/diner/orders', {
    method: 'POST',
    data: {
      chefId,
      items: cartItems.map((item) => ({
        dishId: item.dish.id,
        quantity: item.quantity,
        note: item.note,
      })),
      ...details,
    },
  });
}

export function listMyOrders(): Promise<Order[]> {
  return request<Order[]>('/diner/orders');
}

export function getMyOrder(id: number): Promise<Order> {
  return request<Order>(`/diner/orders/${id}`);
}

export function cancelOrder(id: number): Promise<Order> {
  return request<Order>(`/diner/orders/${id}/cancel`, { method: 'POST' });
}
