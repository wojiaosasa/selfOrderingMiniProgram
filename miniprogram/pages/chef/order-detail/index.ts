import { acceptOrder, completeOrder, getChefOrder, rejectOrder } from '../../../services/chef';
import type { Order, OrderItem } from '../../../types/index';
import { orderItemSummary, orderPrimaryName, orderStatusText, orderTotalText } from '../../../utils/order';

type OrderDetailItem = OrderItem & {
  quantityText: string;
};

type OrderDetail = Omit<Order, 'items'> & {
  items: OrderDetailItem[];
  statusText: string;
  primaryName: string;
  summary: string;
  totalText: string;
  canAccept: boolean;
  canReject: boolean;
  canComplete: boolean;
};

Page({
  data: {
    order: null as OrderDetail | null,
    loading: false,
    actionLoading: false,
  },

  onLoad(query: Record<string, string | undefined>) {
    const orderId = Number(query.id);
    if (!Number.isInteger(orderId) || orderId <= 0) {
      wx.showToast({ title: '订单信息无效', icon: 'none' });
      return;
    }

    void this.loadOrder(orderId);
  },

  goBack() {
    wx.navigateBack();
  },

  async loadOrder(orderId: number) {
    this.setData({ loading: true });
    try {
      const order = await getChefOrder(orderId);
      this.setData({ order: toOrderDetail(order) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载订单失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  async acceptOrder() {
    const order = this.data.order;
    if (order?.canAccept) {
      await this.runOrderAction(() => acceptOrder(order.id));
    }
  },

  rejectOrder() {
    const order = this.data.order;
    if (!order?.canReject) {
      return;
    }

    wx.showModal({
      title: '拒绝订单',
      content: '确认拒绝这笔订单？',
      success: (result) => {
        if (result.confirm) {
          void this.runOrderAction(() => rejectOrder(order.id, ''));
        }
      },
    });
  },

  async completeOrder() {
    const order = this.data.order;
    if (order?.canComplete) {
      await this.runOrderAction(() => completeOrder(order.id));
    }
  },

  async runOrderAction(action: () => Promise<Order>) {
    if (this.data.actionLoading) {
      return;
    }

    this.setData({ actionLoading: true });
    try {
      // 所有状态动作都以服务端返回的订单为准，避免本地猜状态。
      const order = await action();
      this.setData({ order: toOrderDetail(order) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '操作失败',
        icon: 'none',
      });
    } finally {
      this.setData({ actionLoading: false });
    }
  },
});

function toOrderDetail(order: Order): OrderDetail {
  return {
    ...order,
    statusText: orderStatusText(order.status),
    primaryName: orderPrimaryName(order, 'chef'),
    summary: orderItemSummary(order),
    totalText: orderTotalText(order),
    canAccept: order.status === 'pending',
    canReject: order.status === 'pending',
    canComplete: order.status === 'accepted',
    items: order.items.map(toOrderDetailItem),
  };
}

function toOrderDetailItem(item: OrderItem): OrderDetailItem {
  return {
    ...item,
    quantityText: item.note ? `x${item.quantity} · ${item.note}` : `x${item.quantity}`,
  };
}
