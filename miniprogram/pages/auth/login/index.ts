import { loginWithWechat } from '../../../services/auth';
import { applyLoginSession, entryPathForUser, restoreStoredSession } from '../../../utils/session';

function requestWechatCode(): Promise<string> {
  return new Promise((resolve, reject) => {
    wx.login({
      success: (result) => {
        if (!result.code) {
          reject(new Error('微信登录失败'));
          return;
        }
        resolve(result.code);
      },
      fail: reject,
    });
  });
}

Page({
  data: {
    loading: false,
  },

  onShow() {
    this.redirectAuthenticatedUser();
  },

  redirectAuthenticatedUser() {
    const { token, user } = restoreStoredSession();
    if (!user || this.data.loading) {
      return;
    }

    // 微信左上角 Home 会回到 app.json 的第一个页面；有本地会话时直接回业务首页。
    if (token) {
      wx.reLaunch({ url: entryPathForUser(user) });
    }
  },

  async handleLogin() {
    if (this.data.loading) {
      return;
    }

    this.setData({ loading: true });
    try {
      const code = await requestWechatCode();
      const session = await loginWithWechat(code);
      applyLoginSession(session);
      wx.reLaunch({ url: entryPathForUser(session.user) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '登录失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },
});
