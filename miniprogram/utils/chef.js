"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chefStatusText = chefStatusText;
exports.dishStatusText = dishStatusText;
exports.dishEditPath = dishEditPath;
exports.boundDinerPrimaryText = boundDinerPrimaryText;
function chefStatusText(isAcceptingOrders) {
    return isAcceptingOrders ? '营业中' : '暂停接单';
}
function dishStatusText(status) {
    return status === 'active' ? '上架' : '下架';
}
function dishEditPath(id) {
    return id ? `/pages/chef/dish-edit/index?id=${id}` : '/pages/chef/dish-edit/index';
}
function boundDinerPrimaryText(binding) {
    return binding.diner.phone || '已绑定';
}
