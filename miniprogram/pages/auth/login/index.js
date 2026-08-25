"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_1 = require("../../../services/auth");
const session_1 = require("../../../utils/session");
function requestWechatCode() {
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
        const { token, user } = (0, session_1.restoreStoredSession)();
        if (!user || this.data.loading) {
            return;
        }
        if (token) {
            wx.reLaunch({ url: (0, session_1.entryPathForUser)(user) });
        }
    },
    async handleLogin() {
        if (this.data.loading) {
            return;
        }
        this.setData({ loading: true });
        try {
            const code = await requestWechatCode();
            const session = await (0, auth_1.loginWithWechat)(code);
            (0, session_1.applyLoginSession)(session);
            wx.reLaunch({ url: (0, session_1.entryPathForUser)(session.user) });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '登录失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
});
