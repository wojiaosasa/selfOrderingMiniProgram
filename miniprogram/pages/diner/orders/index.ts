import { listMyOrders } from '../../../services/order';
import type { Order } from '../../../types/index';
import { orderDetailPath, orderItemSummary, orderPrimaryName, orderStatusText, orderTotalText } from '../../../utils/order';

type OrderListItem = Order & {
  statusText: string;
  primaryName: string;
  summary: string;
  totalText: string;
  statusClass: string;
  actionText: string;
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
      const orders = await listMyOrders();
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

    wx.navigateTo({ url: orderDetailPath('diner', orderId) });
  },
});

function toOrderListItem(order: Order): OrderListItem {
  // 页面样式按状态分组，展示字段在 TS 中统一生成，WXML 只负责渲染。
  const isActive = order.status !== 'completed' && order.status !== 'canceled';

  return {
    ...order,
    statusText: orderStatusText(order.status),
    primaryName: orderPrimaryName(order, 'diner'),
    summary: orderItemSummary(order),
    totalText: orderTotalText(order),
    statusClass: isActive ? 'active' : 'done',
    actionText: isActive ? '查看详情' : '再来一单',
  };
}
