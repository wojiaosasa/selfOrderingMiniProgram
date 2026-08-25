"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chef_1 = require("../../../services/chef");
const chef_2 = require("../../../utils/chef");
Page({
    data: {
        profile: null,
        displayTitle: '厨师工作台',
        statusText: '',
        bindingCode: '',
        loading: false,
    },
    onShow() {
        void this.loadProfile();
    },
    async loadProfile() {
        if (this.data.loading) {
            return;
        }
        this.setData({ loading: true });
        try {
            const profile = await (0, chef_1.getChefProfile)();
            this.setData({
                profile,
                displayTitle: profile.displayName || '厨师工作台',
                statusText: (0, chef_2.chefStatusText)(profile.isAcceptingOrders),
                bindingCode: profile.bindingCode ?? '',
            });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '加载资料失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
    goDishes() {
        wx.navigateTo({ url: '/pages/chef/dishes/index' });
    },
    goBindings() {
        wx.navigateTo({ url: '/pages/chef/bindings/index' });
    },
    goOrders() {
        wx.navigateTo({ url: '/pages/chef/orders/index' });
    },
});
