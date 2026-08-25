"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chef_1 = require("../../../services/chef");
const order_1 = require("../../../utils/order");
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
            const orders = await (0, chef_1.listChefOrders)();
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
        wx.navigateTo({ url: (0, order_1.orderDetailPath)('chef', orderId) });
    },
});
function toOrderListItem(order) {
    return {
        ...order,
        statusText: (0, order_1.orderStatusText)(order.status),
        primaryName: (0, order_1.orderPrimaryName)(order, 'chef'),
        summary: (0, order_1.orderItemSummary)(order),
        totalText: (0, order_1.orderTotalText)(order),
    };
}
