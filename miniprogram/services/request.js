"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.request = request;
function request(path, options = {}) {
    const app = getApp();
    const method = options.method ?? 'GET';
    return new Promise((resolve, reject) => {
        wx.request({
            url: `${app.globalData.apiBaseUrl}${path}`,
            method: method,
            data: options.data,
            header: {
                Authorization: app.globalData.token ? `Bearer ${app.globalData.token}` : '',
            },
            success: (response) => {
                const body = response.data;
                if (response.statusCode >= 200 && response.statusCode < 300 && body.code === 0 && body.data !== null) {
                    resolve(body.data);
                    return;
                }
                reject(new Error(body.message || '请求失败'));
            },
            fail: reject,
        });
    });
}
