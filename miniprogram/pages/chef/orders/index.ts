import { listChefOrders } from '../../../services/chef';
import type { Order } from '../../../types/index';
import { orderDetailPath, orderItemSummary, orderPrimaryName, orderStatusText, orderTotalText } from '../../../utils/order';

type OrderListItem = Order & {
  statusText: string;
  primaryName: string;
  summary: string;
  totalText: string;
};

Page({
  data: {
    orders: [] as OrderListItem[],
    loading: false,
  },

  onShow() {
    void this.loadOrders();
  },

  async loadOrders() {
    if (this.data.loading) {
      return;
    }

    this.setData({ loading: true });
    try {
      const orders = await listChefOrders();
      this.setData({ orders: orders.map((order) => toOrderListItem(order)) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载订单失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  goDetail(event: WechatMiniprogram.TouchEvent) {
    const orderId = Number(event.currentTarget.dataset.orderId);
    if (!Number.isInteger(orderId) || orderId <= 0) {
      wx.showToast({ title: '订单信息无效', icon: 'none' });
      return;
    }

    wx.navigateTo({ url: orderDetailPath('chef', orderId) });
  },
});

function toOrderListItem(order: Order): OrderListItem {
  return {
    ...order,
    statusText: orderStatusText(order.status),
    primaryName: orderPrimaryName(order, 'chef'),
    summary: orderItemSummary(order),
    totalText: orderTotalText(order),
  };
}
