"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const diner_1 = require("../../../services/diner");
const diner_2 = require("../../../utils/diner");
Page({
    data: {
        bindingCode: '',
        loading: false,
    },
    onCodeInput(event) {
        this.setData({ bindingCode: event.detail.value });
    },
    goBack() {
        wx.navigateBack();
    },
    async submitBinding() {
        if (this.data.loading) {
            return;
        }
        const bindingCode = (0, diner_2.normalizeBindingCode)(this.data.bindingCode);
        if (!bindingCode) {
            wx.showToast({ title: '请输入绑定码', icon: 'none' });
            return;
        }
        this.setData({ loading: true, bindingCode });
        try {
            const binding = await (0, diner_1.bindChef)(bindingCode);
            wx.redirectTo({ url: (0, diner_2.chefMenuPath)(binding.chef.id) });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '绑定失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
});
