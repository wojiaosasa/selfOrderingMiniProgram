"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emptyCart = emptyCart;
exports.addDishToCart = addDishToCart;
exports.updateCartItemQuantity = updateCartItemQuantity;
exports.cartItemCount = cartItemCount;
exports.saveCart = saveCart;
exports.loadCart = loadCart;
exports.clearCart = clearCart;
exports.orderStatusText = orderStatusText;
exports.orderDetailPath = orderDetailPath;
exports.orderTotalText = orderTotalText;
exports.orderPrimaryName = orderPrimaryName;
exports.orderItemSummary = orderItemSummary;
const CART_STORAGE_KEY = 'activeCart';
function emptyCart(chef) {
    return {
        chefId: chef.userId,
        chefName: chef.displayName,
        items: [],
    };
}
function addDishToCart(cart, dish) {
    const existing = cart.items.find((item) => item.dish.id === dish.id);
    if (!existing) {
        return {
            ...cart,
            items: [...cart.items, { dish, quantity: 1, note: null }],
        };
    }
    return {
        ...cart,
        items: cart.items.map((item) => (item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item)),
    };
}
function updateCartItemQuantity(cart, dishId, quantity) {
    const nextQuantity = Math.max(0, quantity);
    return {
        ...cart,
        items: cart.items
            .map((item) => (item.dish.id === dishId ? { ...item, quantity: nextQuantity } : item))
            .filter((item) => item.quantity > 0),
    };
}
function cartItemCount(cart) {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}
function saveCart(cart) {
    wx.setStorageSync(CART_STORAGE_KEY, cart);
}
function loadCart() {
    return wx.getStorageSync(CART_STORAGE_KEY) || null;
}
function clearCart() {
    wx.removeStorageSync(CART_STORAGE_KEY);
}
function orderStatusText(status) {
    const labels = {
        pending: '待接单',
        accepted: '已接单',
        rejected: '已拒单',
        completed: '已完成',
        canceled: '已取消',
    };
    return labels[status];
}
function orderDetailPath(owner, id) {
    return `/pages/${owner}/order-detail/index?id=${id}`;
}
function orderTotalText(order) {
    const count = order.items.reduce((sum, item) => sum + item.quantity, 0);
    return `共 ${count} 份`;
}
function orderPrimaryName(order, owner) {
    const user = owner === 'chef' ? order.diner : order.chef;
    return user?.nickname || (owner === 'chef' ? '食客' : '厨师');
}
function orderItemSummary(order) {
    return order.items.map((item) => `${item.dishSnapshot.name} x${item.quantity}`).join('，');
}
