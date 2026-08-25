"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = require("../../../services/order");
const order_2 = require("../../../utils/order");
Page({
    data: {
        orders: [],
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
            const orders = await (0, order_1.listMyOrders)();
            this.setData({ orders: orders.map((order) => toOrderListItem(order)) });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '加载订单失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
    goDetail(event) {
        const orderId = Number(event.currentTarget.dataset.orderId);
        if (!Number.isInteger(orderId) || orderId <= 0) {
            wx.showToast({ title: '订单信息无效', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: (0, order_2.orderDetailPath)('diner', orderId) });
    },
});
function toOrderListItem(order) {
    const isActive = order.status !== 'completed' && order.status !== 'canceled';
    return {
        ...order,
        statusText: (0, order_2.orderStatusText)(order.status),
        primaryName: (0, order_2.orderPrimaryName)(order, 'diner'),
        summary: (0, order_2.orderItemSummary)(order),
        totalText: (0, order_2.orderTotalText)(order),
        statusClass: isActive ? 'active' : 'done',
        actionText: isActive ? '查看详情' : '再来一单',
    };
}
