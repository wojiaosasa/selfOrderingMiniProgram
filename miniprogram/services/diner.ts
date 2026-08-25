import type { Binding, ChefProfile, Dish } from '@/types/index';
import { request } from './request';

export interface ChefMenu {
  chef: ChefProfile;
  dishes: Dish[];
}

export function bindChef(bindingCode: string): Promise<Binding> {
  return request<Binding, { bindingCode: string }>('/diner/bindings', {
    method: 'POST',
    data: { bindingCode },
  });
}

export function listBoundChefs(): Promise<ChefProfile[]> {
  return request<ChefProfile[]>('/diner/chefs');
}

export function getChefMenu(chefId: number): Promise<ChefMenu> {
  return request<ChefMenu>(`/diner/chefs/${chefId}/menu`);
}
