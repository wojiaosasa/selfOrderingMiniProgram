import type { ChefProfile } from '../miniprogram/types/index';
import { chefMenuPath, dishCategoryLabel, normalizeBindingCode, primaryChefText } from '../miniprogram/utils/diner';

function assertEqual<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

const chef: ChefProfile = {
  id: 12,
  userId: 3,
  displayName: '家常菜',
  avatarUrl: '',
  bio: null,
  serviceNote: '今晚 6 点后接单',
  isAcceptingOrders: true,
};

assertEqual(normalizeBindingCode('  ab-12  '), 'AB-12');
assertEqual(primaryChefText(chef), '今晚 6 点后接单');
assertEqual(primaryChefText({ ...chef, serviceNote: null }), '可接单');
assertEqual(primaryChefText({ ...chef, isAcceptingOrders: false }), '暂不接单');
assertEqual(chefMenuPath(12), '/pages/diner/menu/index?chefId=12');
assertEqual(dishCategoryLabel('meat'), '大荤');
assertEqual(dishCategoryLabel('small_meat'), '小荤');
