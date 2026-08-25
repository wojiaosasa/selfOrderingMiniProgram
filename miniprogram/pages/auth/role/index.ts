import { selectRole } from '../../../services/auth';
import type { UserRole } from '../../../types/index';
import { applyCurrentUser, homePathForRole } from '../../../utils/session';

Page({
  data: {
    loading: false,
  },

  selectChef() {
    void this.selectRoleAndEnter('chef');
  },

  selectDiner() {
    void this.selectRoleAndEnter('diner');
  },

  async selectRoleAndEnter(role: UserRole) {
    if (this.data.loading) {
      return;
    }

    this.setData({ loading: true });
    try {
      const user = await selectRole(role);
      applyCurrentUser(user);
      wx.reLaunch({ url: homePathForRole(role) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '选择身份失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },
});
