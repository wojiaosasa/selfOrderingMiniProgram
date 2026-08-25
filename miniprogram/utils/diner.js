"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeBindingCode = normalizeBindingCode;
exports.primaryChefText = primaryChefText;
exports.chefMenuPath = chefMenuPath;
exports.dishCategoryLabel = dishCategoryLabel;
function normalizeBindingCode(value) {
    return value.trim().toUpperCase();
}
function primaryChefText(chef) {
    if (!chef.isAcceptingOrders) {
        return '暂不接单';
    }
    return chef.serviceNote || '可接单';
}
function chefMenuPath(chefId) {
    return `/pages/diner/menu/index?chefId=${chefId}`;
}
function dishCategoryLabel(category) {
    const labels = {
        meat: '大荤',
        small_meat: '小荤',
        vegetable: '蔬菜',
        soup: '汤',
    };
    return labels[category];
}
