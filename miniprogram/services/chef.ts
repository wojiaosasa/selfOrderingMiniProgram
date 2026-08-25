import type { ApiResponse, BoundDiner, ChefProfile, Dish, DishStatus, Order, UploadResult } from '@/types/index';
import type { DishFormPayload } from '@/utils/dish-form';
import { request } from './request';

export interface DeleteDishResult {
  deleted: true;
}

export function getChefProfile(): Promise<ChefProfile> {
  return request<ChefProfile>('/chef/profile');
}

export function updateChefProfile(profile: Partial<ChefProfile>): Promise<ChefProfile> {
  return request<ChefProfile, Partial<ChefProfile>>('/chef/profile', {
    method: 'PUT',
    data: profile,
  });
}

export function listChefDishes(): Promise<Dish[]> {
  return request<Dish[]>('/chef/dishes');
}

export function createDish(dish: DishFormPayload): Promise<Dish> {
  return request<Dish, DishFormPayload>('/chef/dishes', {
    method: 'POST',
    data: dish,
  });
}

export function updateDish(id: number, dish: Partial<DishFormPayload>): Promise<Dish> {
  return request<Dish, Partial<DishFormPayload>>(`/chef/dishes/${id}`, {
    method: 'PUT',
    data: dish,
  });
}

export function updateDishStatus(id: number, status: DishStatus): Promise<Dish> {
  return request<Dish, { status: DishStatus }>(`/chef/dishes/${id}/status`, {
    method: 'PATCH',
    data: { status },
  });
}

export function deleteDish(id: number): Promise<DeleteDishResult> {
  return request<DeleteDishResult>(`/chef/dishes/${id}`, { method: 'DELETE' });
}

export function listChefBindings(): Promise<BoundDiner[]> {
  return request<BoundDiner[]>('/chef/bindings');
}

export function uploadDishImage(filePath: string): Promise<UploadResult> {
  const app = getApp<{ globalData: { apiBaseUrl: string; token: string } }>();

  return new Promise((resolve, reject) => {
    wx.uploadFile({
      url: `${app.globalData.apiBaseUrl}/uploads/dish-image`,
      filePath,
      name: 'image',
      header: {
        Authorization: app.globalData.token ? `Bearer ${app.globalData.token}` : '',
      },
      success: (response) => {
        const body = JSON.parse(response.data) as ApiResponse<UploadResult>;
        if (response.statusCode >= 200 && response.statusCode < 300 && body.code === 0 && body.data !== null) {
          resolve(body.data);
          return;
        }
        reject(new Error(body.message || '上传失败'));
      },
      fail: reject,
    });
  });
}

export function listChefOrders(): Promise<Order[]> {
  return request<Order[]>('/chef/orders');
}

export function getChefOrder(id: number): Promise<Order> {
  return request<Order>(`/chef/orders/${id}`);
}

export function acceptOrder(id: number): Promise<Order> {
  return request<Order>(`/chef/orders/${id}/accept`, { method: 'POST' });
}

export function rejectOrder(id: number, rejectReason: string): Promise<Order> {
  return request<Order, { rejectReason: string }>(`/chef/orders/${id}/reject`, {
    method: 'POST',
    data: { rejectReason },
  });
}

export function completeOrder(id: number): Promise<Order> {
  return request<Order>(`/chef/orders/${id}/complete`, { method: 'POST' });
}
