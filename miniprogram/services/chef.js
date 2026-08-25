"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChefProfile = getChefProfile;
exports.updateChefProfile = updateChefProfile;
exports.listChefDishes = listChefDishes;
exports.createDish = createDish;
exports.updateDish = updateDish;
exports.updateDishStatus = updateDishStatus;
exports.deleteDish = deleteDish;
exports.listChefBindings = listChefBindings;
exports.uploadDishImage = uploadDishImage;
exports.listChefOrders = listChefOrders;
exports.getChefOrder = getChefOrder;
exports.acceptOrder = acceptOrder;
exports.rejectOrder = rejectOrder;
exports.completeOrder = completeOrder;
const request_1 = require("./request");
function getChefProfile() {
    return (0, request_1.request)('/chef/profile');
}
function updateChefProfile(profile) {
    return (0, request_1.request)('/chef/profile', {
        method: 'PUT',
        data: profile,
    });
}
function listChefDishes() {
    return (0, request_1.request)('/chef/dishes');
}
function createDish(dish) {
    return (0, request_1.request)('/chef/dishes', {
        method: 'POST',
        data: dish,
    });
}
function updateDish(id, dish) {
    return (0, request_1.request)(`/chef/dishes/${id}`, {
        method: 'PUT',
        data: dish,
    });
}
function updateDishStatus(id, status) {
    return (0, request_1.request)(`/chef/dishes/${id}/status`, {
        method: 'PATCH',
        data: { status },
    });
}
function deleteDish(id) {
    return (0, request_1.request)(`/chef/dishes/${id}`, { method: 'DELETE' });
}
function listChefBindings() {
    return (0, request_1.request)('/chef/bindings');
}
function uploadDishImage(filePath) {
    const app = getApp();
    return new Promise((resolve, reject) => {
        wx.uploadFile({
            url: `${app.globalData.apiBaseUrl}/uploads/dish-image`,
            filePath,
            name: 'image',
            header: {
                Authorization: app.globalData.token ? `Bearer ${app.globalData.token}` : '',
            },
            success: (response) => {
                const body = JSON.parse(response.data);
                if (response.statusCode >= 200 && response.statusCode < 300 && body.code === 0 && body.data !== null) {
                    resolve(body.data);
                    return;
                }
                reject(new Error(body.message || '上传失败'));
            },
            fail: reject,
        });
    });
}
function listChefOrders() {
    return (0, request_1.request)('/chef/orders');
}
function getChefOrder(id) {
    return (0, request_1.request)(`/chef/orders/${id}`);
}
function acceptOrder(id) {
    return (0, request_1.request)(`/chef/orders/${id}/accept`, { method: 'POST' });
}
function rejectOrder(id, rejectReason) {
    return (0, request_1.request)(`/chef/orders/${id}/reject`, {
        method: 'POST',
        data: { rejectReason },
    });
}
function completeOrder(id) {
    return (0, request_1.request)(`/chef/orders/${id}/complete`, { method: 'POST' });
}
