import type { BoundDiner } from '../miniprogram/types/index';
import { boundDinerPrimaryText, chefStatusText, dishEditPath, dishStatusText } from '../miniprogram/utils/chef';

function assertEqual<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

assertEqual(chefStatusText(true), '营业中');
assertEqual(chefStatusText(false), '暂停接单');
assertEqual(dishStatusText('active'), '上架');
assertEqual(dishStatusText('inactive'), '下架');
assertEqual(dishEditPath(), '/pages/chef/dish-edit/index');
assertEqual(dishEditPath(9), '/pages/chef/dish-edit/index?id=9');

const binding: BoundDiner = {
  id: 7,
  status: 'active',
  diner: {
    id: 3,
    nickname: '小王',
    avatarUrl: '',
    phone: '13800000000',
  },
};

assertEqual(boundDinerPrimaryText(binding), '13800000000');
assertEqual(boundDinerPrimaryText({ ...binding, diner: { ...binding.diner, phone: null } }), '已绑定');
