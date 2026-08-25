"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = require("../../../services/order");
const order_2 = require("../../../utils/order");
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
            const order = await (0, order_1.getMyOrder)(orderId);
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
    async confirmCancelOrder(orderId) {
        if (this.data.actionLoading) {
            return;
        }
        this.setData({ actionLoading: true });
        try {
            const order = await (0, order_1.cancelOrder)(orderId);
            this.setData({ order: toOrderDetail(order) });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '取消订单失败',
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
        statusText: (0, order_2.orderStatusText)(order.status),
        primaryName: (0, order_2.orderPrimaryName)(order, 'diner'),
        summary: (0, order_2.orderItemSummary)(order),
        totalText: (0, order_2.orderTotalText)(order),
        canCancel: order.status === 'pending',
        items: order.items.map(toOrderDetailItem),
    };
}
function toOrderDetailItem(item) {
    return {
        ...item,
        quantityText: item.note ? `x${item.quantity} · ${item.note}` : `x${item.quantity}`,
    };
}
