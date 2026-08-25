import { listBoundChefs } from '../../../services/diner';
import { listMyOrders } from '../../../services/order';
import type { ChefProfile, Order } from '../../../types/index';
import { chefMenuPath, primaryChefText } from '../../../utils/diner';
import { orderDetailPath, orderItemSummary, orderPrimaryName, orderStatusText } from '../../../utils/order';

type ChefListItem = ChefProfile & {
  primaryText: string;
  displayInitial: string;
};

type RecentOrder = Order & {
  statusText: string;
  primaryName: string;
  summary: string;
};

Page({
  data: {
    chefs: [] as ChefListItem[],
    recentOrder: null as RecentOrder | null,
    loading: false,
  },

  onShow() {
    void this.loadChefs();
  },

  async loadChefs() {
    if (this.data.loading) {
      return;
    }

    this.setData({ loading: true });
    try {
      const [chefs, orders] = await Promise.all([
        listBoundChefs(),
        listMyOrders(),
      ]);
      this.setData({
        chefs: chefs.map((chef) => ({
          ...chef,
          primaryText: primaryChefText(chef),
          displayInitial: chef.displayName.trim().slice(0, 1) || '厨',
        })),
        recentOrder: orders[0] ? toRecentOrder(orders[0]) : null,
      });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载厨师失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  goBindChef() {
    wx.navigateTo({ url: '/pages/diner/bind-chef/index' });
  },

  openChefMenu(event: WechatMiniprogram.TouchEvent) {
    const chefId = Number(event.currentTarget.dataset.chefId);
    if (!Number.isInteger(chefId) || chefId <= 0) {
      wx.showToast({ title: '厨师信息无效', icon: 'none' });
      return;
    }

    wx.navigateTo({ url: chefMenuPath(chefId) });
  },

  goOrders() {
    wx.navigateTo({ url: '/pages/diner/orders/index' });
  },

  openRecentOrder() {
    const order = this.data.recentOrder;
    if (order) {
      wx.navigateTo({ url: orderDetailPath('diner', order.id) });
    }
  },
});

function toRecentOrder(order: Order): RecentOrder {
  return {
    ...order,
    statusText: orderStatusText(order.status),
    primaryName: orderPrimaryName(order, 'diner'),
    summary: orderItemSummary(order),
  };
}
