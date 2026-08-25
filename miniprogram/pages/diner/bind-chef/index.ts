import { bindChef } from '../../../services/diner';
import { chefMenuPath, normalizeBindingCode } from '../../../utils/diner';

Page({
  data: {
    bindingCode: '',
    loading: false,
  },

  onCodeInput(event: WechatMiniprogram.Input) {
    this.setData({ bindingCode: event.detail.value });
  },

  goBack() {
    wx.navigateBack();
  },

  async submitBinding() {
    if (this.data.loading) {
      return;
    }

    const bindingCode = normalizeBindingCode(this.data.bindingCode);
    if (!bindingCode) {
      wx.showToast({ title: '请输入绑定码', icon: 'none' });
      return;
    }

    this.setData({ loading: true, bindingCode });
    try {
      const binding = await bindChef(bindingCode);
      wx.redirectTo({ url: chefMenuPath(binding.chef.id) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '绑定失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },
});
