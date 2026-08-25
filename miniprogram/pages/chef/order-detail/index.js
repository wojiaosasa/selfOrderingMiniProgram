"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chef_1 = require("../../../services/chef");
const order_1 = require("../../../utils/order");
Page({
    data: {
        order: null,
        loading: false,
        actionLoading: false,
    },
    onLoad(query) {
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
    async loadOrder(orderId) {
        this.setData({ loading: true });
        try {
            const order = await (0, chef_1.getChefOrder)(orderId);
            this.setData({ order: toOrderDetail(order) });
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
    async acceptOrder() {
        const order = this.data.order;
        if (order?.canAccept) {
            await this.runOrderAction(() => (0, chef_1.acceptOrder)(order.id));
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
                    void this.runOrderAction(() => (0, chef_1.rejectOrder)(order.id, ''));
                }
            },
        });
    },
    async completeOrder() {
        const order = this.data.order;
        if (order?.canComplete) {
            await this.runOrderAction(() => (0, chef_1.completeOrder)(order.id));
        }
    },
    async runOrderAction(action) {
        if (this.data.actionLoading) {
            return;
        }
        this.setData({ actionLoading: true });
        try {
            const order = await action();
            this.setData({ order: toOrderDetail(order) });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '操作失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ actionLoading: false });
        }
    },
});
function toOrderDetail(order) {
    return {
        ...order,
        statusText: (0, order_1.orderStatusText)(order.status),
        primaryName: (0, order_1.orderPrimaryName)(order, 'chef'),
        summary: (0, order_1.orderItemSummary)(order),
        totalText: (0, order_1.orderTotalText)(order),
        canAccept: order.status === 'pending',
        canReject: order.status === 'pending',
        canComplete: order.status === 'accepted',
        items: order.items.map(toOrderDetailItem),
    };
}
function toOrderDetailItem(item) {
    return {
        ...item,
        quantityText: item.note ? `x${item.quantity} · ${item.note}` : `x${item.quantity}`,
    };
}
