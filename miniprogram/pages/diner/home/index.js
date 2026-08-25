"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const diner_1 = require("../../../services/diner");
const order_1 = require("../../../services/order");
const diner_2 = require("../../../utils/diner");
const order_2 = require("../../../utils/order");
Page({
    data: {
        chefs: [],
        recentOrder: null,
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
                (0, diner_1.listBoundChefs)(),
                (0, order_1.listMyOrders)(),
            ]);
            this.setData({
                chefs: chefs.map((chef) => ({
                    ...chef,
                    primaryText: (0, diner_2.primaryChefText)(chef),
                    displayInitial: chef.displayName.trim().slice(0, 1) || '厨',
                })),
                recentOrder: orders[0] ? toRecentOrder(orders[0]) : null,
            });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '加载厨师失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
    goBindChef() {
        wx.navigateTo({ url: '/pages/diner/bind-chef/index' });
    },
    openChefMenu(event) {
        const chefId = Number(event.currentTarget.dataset.chefId);
        if (!Number.isInteger(chefId) || chefId <= 0) {
            wx.showToast({ title: '厨师信息无效', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: (0, diner_2.chefMenuPath)(chefId) });
    },
    goOrders() {
        wx.navigateTo({ url: '/pages/diner/orders/index' });
    },
    openRecentOrder() {
        const order = this.data.recentOrder;
        if (order) {
            wx.navigateTo({ url: (0, order_2.orderDetailPath)('diner', order.id) });
        }
    },
});
function toRecentOrder(order) {
    return {
        ...order,
        statusText: (0, order_2.orderStatusText)(order.status),
        primaryName: (0, order_2.orderPrimaryName)(order, 'diner'),
        summary: (0, order_2.orderItemSummary)(order),
    };
}
