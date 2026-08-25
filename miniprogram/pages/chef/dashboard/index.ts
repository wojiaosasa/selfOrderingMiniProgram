import { getChefProfile } from '../../../services/chef';
import type { ChefProfile } from '../../../types/index';
import { chefStatusText } from '../../../utils/chef';

Page({
  data: {
    profile: null as ChefProfile | null,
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
      const profile = await getChefProfile();
      this.setData({
        profile,
        displayTitle: profile.displayName || '厨师工作台',
        statusText: chefStatusText(profile.isAcceptingOrders),
        bindingCode: profile.bindingCode ?? '',
      });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载资料失败',
        icon: 'none',
      });
    } finally {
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
