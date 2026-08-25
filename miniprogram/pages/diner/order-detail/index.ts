import { cancelOrder, getMyOrder } from '../../../services/order';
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
  canCancel: boolean;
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
      const order = await getMyOrder(orderId);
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

  cancelOrder() {
    const order = this.data.order;
    if (!order || !order.canCancel) {
      return;
    }

    wx.showModal({
      title: '取消订单',
      content: '只可取消待接单订单',
      success: (result) => {
        if (result.confirm) {
          void this.confirmCancelOrder(order.id);
        }
      },
    });
  },

  async confirmCancelOrder(orderId: number) {
    if (this.data.actionLoading) {
      return;
    }

    this.setData({ actionLoading: true });
    try {
      const order = await cancelOrder(orderId);
      this.setData({ order: toOrderDetail(order) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '取消订单失败',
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
    primaryName: orderPrimaryName(order, 'diner'),
    summary: orderItemSummary(order),
    totalText: orderTotalText(order),
    canCancel: order.status === 'pending',
    items: order.items.map(toOrderDetailItem),
  };
}

function toOrderDetailItem(item: OrderItem): OrderDetailItem {
  return {
    ...item,
    quantityText: item.note ? `x${item.quantity} · ${item.note}` : `x${item.quantity}`,
  };
}
