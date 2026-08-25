import type { Dish, Order } from '../miniprogram/types/index';
import {
  addDishToCart,
  cartItemCount,
  orderDetailPath,
  orderStatusText,
  orderTotalText,
} from '../miniprogram/utils/order';

function assertEqual<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

const dish: Dish = {
  id: 8,
  chefId: 3,
  name: '番茄炒蛋',
  imageUrl: '',
  category: 'vegetable',
  recipe: null,
  tasteNote: null,
  price: '18',
  portionNote: '2人份',
  status: 'active',
  sortOrder: 1,
};

const order: Order = {
  id: 11,
  orderNo: 'SO202608240001',
  chefId: 3,
  dinerId: 6,
  status: 'accepted',
  expectedTime: null,
  note: null,
  contactPhone: null,
  rejectReason: null,
  items: [
    {
      id: 1,
      dishId: 8,
      dishSnapshot: {
        id: 8,
        name: '番茄炒蛋',
        imageUrl: '',
        category: 'vegetable',
        price: '18',
        portionNote: '2人份',
      },
      quantity: 2,
      note: null,
    },
  ],
  chef: null,
  diner: null,
  createdAt: '2026-08-24T10:00:00+08:00',
  updatedAt: '2026-08-24T10:00:00+08:00',
};

const cart = addDishToCart({ chefId: 3, chefName: '家常菜', items: [] }, dish);
const mergedCart = addDishToCart(cart, dish);

assertEqual(cartItemCount(mergedCart), 2);
assertEqual(orderStatusText('accepted'), '已接单');
assertEqual(orderDetailPath('diner', 11), '/pages/diner/order-detail/index?id=11');
assertEqual(orderDetailPath('chef', 11), '/pages/chef/order-detail/index?id=11');
assertEqual(orderTotalText(order), '共 2 份');
