import type { ChefProfile, DishCategory } from '../types/index';

export function normalizeBindingCode(value: string): string {
  return value.trim().toUpperCase();
}

export function primaryChefText(chef: ChefProfile): string {
  if (!chef.isAcceptingOrders) {
    return '暂不接单';
  }
  return chef.serviceNote || '可接单';
}

export function chefMenuPath(chefId: number): string {
  return `/pages/diner/menu/index?chefId=${chefId}`;
}

export function dishCategoryLabel(category: DishCategory): string {
  const labels: Record<DishCategory, string> = {
    meat: '大荤',
    small_meat: '小荤',
    vegetable: '蔬菜',
    soup: '汤',
  };

  return labels[category];
}
