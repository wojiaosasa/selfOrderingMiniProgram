import type { BoundDiner, DishStatus } from '../types/index';

export function chefStatusText(isAcceptingOrders: boolean): string {
  return isAcceptingOrders ? '营业中' : '暂停接单';
}

export function dishStatusText(status: DishStatus): string {
  return status === 'active' ? '上架' : '下架';
}

export function dishEditPath(id?: number): string {
  return id ? `/pages/chef/dish-edit/index?id=${id}` : '/pages/chef/dish-edit/index';
}

export function boundDinerPrimaryText(binding: BoundDiner): string {
  return binding.diner.phone || '已绑定';
}
