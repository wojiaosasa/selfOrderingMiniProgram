"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_1 = require("../../../services/auth");
const session_1 = require("../../../utils/session");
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
    async selectRoleAndEnter(role) {
        if (this.data.loading) {
            return;
        }
        this.setData({ loading: true });
        try {
            const user = await (0, auth_1.selectRole)(role);
            (0, session_1.applyCurrentUser)(user);
            wx.reLaunch({ url: (0, session_1.homePathForRole)(role) });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '选择身份失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
});
