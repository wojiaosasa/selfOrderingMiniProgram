"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chef_1 = require("../../../services/chef");
const chef_2 = require("../../../utils/chef");
Page({
    data: {
        bindingCode: '',
        diners: [],
        loading: false,
    },
    onShow() {
        void this.loadBindings();
    },
    async loadBindings() {
        if (this.data.loading) {
            return;
        }
        this.setData({ loading: true });
        try {
            const [profile, bindings] = await Promise.all([
                (0, chef_1.getChefProfile)(),
                (0, chef_1.listChefBindings)(),
            ]);
            this.setData({
                bindingCode: profile.bindingCode ?? '',
                diners: bindings.map((binding) => ({
                    ...binding,
                    primaryText: (0, chef_2.boundDinerPrimaryText)(binding),
                    displayInitial: binding.diner.nickname.trim().slice(0, 1) || '客',
                })),
            });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '加载绑定信息失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
    copyBindingCode() {
        if (!this.data.bindingCode) {
            wx.showToast({ title: '绑定码未生成', icon: 'none' });
            return;
        }
        wx.setClipboardData({ data: this.data.bindingCode });
    },
});
