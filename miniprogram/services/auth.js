"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginWithWechat = loginWithWechat;
exports.getMe = getMe;
exports.updateMyProfile = updateMyProfile;
exports.selectRole = selectRole;
const request_1 = require("./request");
function loginWithWechat(code) {
    return (0, request_1.request)('/wechat/login', {
        method: 'POST',
        data: { code },
    });
}
function getMe() {
    return (0, request_1.request)('/me');
}
function updateMyProfile(profile) {
    return (0, request_1.request)('/me/profile', {
        method: 'PUT',
        data: profile,
    });
}
function selectRole(role) {
    return (0, request_1.request)('/me/role', {
        method: 'POST',
        data: { role },
    });
}
