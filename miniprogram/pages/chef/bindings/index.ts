import { getChefProfile, listChefBindings } from '../../../services/chef';
import type { BoundDiner } from '../../../types/index';
import { boundDinerPrimaryText } from '../../../utils/chef';

type BoundDinerListItem = BoundDiner & {
  primaryText: string;
  displayInitial: string;
};

Page({
  data: {
    bindingCode: '',
    diners: [] as BoundDinerListItem[],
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
        getChefProfile(),
        listChefBindings(),
      ]);
      this.setData({
        bindingCode: profile.bindingCode ?? '',
        diners: bindings.map((binding) => ({
          ...binding,
          primaryText: boundDinerPrimaryText(binding),
          displayInitial: binding.diner.nickname.trim().slice(0, 1) || '客',
        })),
      });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载绑定信息失败',
        icon: 'none',
      });
    } finally {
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
