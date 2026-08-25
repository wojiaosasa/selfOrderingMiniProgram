"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTypedApp = getTypedApp;
exports.homePathForRole = homePathForRole;
exports.needsRoleSelection = needsRoleSelection;
exports.entryPathForUser = entryPathForUser;
exports.applyLoginSession = applyLoginSession;
exports.applyCurrentUser = applyCurrentUser;
exports.restoreAuthToken = restoreAuthToken;
exports.restoreCurrentUser = restoreCurrentUser;
exports.restoreStoredSession = restoreStoredSession;
const AUTH_TOKEN_KEY = 'authToken';
const CURRENT_USER_KEY = 'currentUser';
function getTypedApp() {
    return getApp();
}
function homePathForRole(role) {
    return role === 'chef' ? '/pages/chef/dashboard/index' : '/pages/diner/home/index';
}
function needsRoleSelection(user) {
    return user.role === null;
}
function entryPathForUser(user) {
    return needsRoleSelection(user) || user.role === null
        ? '/pages/auth/role/index'
        : homePathForRole(user.role);
}
function applyLoginSession(session) {
    const app = getTypedApp();
    app.globalData.token = session.token;
    app.globalData.user = session.user;
    wx.setStorageSync(AUTH_TOKEN_KEY, session.token);
    wx.setStorageSync(CURRENT_USER_KEY, JSON.stringify(session.user));
}
function applyCurrentUser(user) {
    getTypedApp().globalData.user = user;
    wx.setStorageSync(CURRENT_USER_KEY, JSON.stringify(user));
}
function restoreAuthToken() {
    const token = wx.getStorageSync(AUTH_TOKEN_KEY);
    const normalizedToken = typeof token === 'string' ? token : '';
    getTypedApp().globalData.token = normalizedToken;
    return normalizedToken;
}
function restoreCurrentUser() {
    const storedUser = wx.getStorageSync(CURRENT_USER_KEY);
    if (typeof storedUser !== 'string' || !storedUser) {
        getTypedApp().globalData.user = null;
        return null;
    }
    try {
        const user = JSON.parse(storedUser);
        getTypedApp().globalData.user = user;
        return user;
    }
    catch {
        wx.removeStorageSync(CURRENT_USER_KEY);
        getTypedApp().globalData.user = null;
        return null;
    }
}
function restoreStoredSession() {
    return {
        token: restoreAuthToken(),
        user: restoreCurrentUser(),
    };
}
