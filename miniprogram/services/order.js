"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createOrderFromCart = createOrderFromCart;
exports.listMyOrders = listMyOrders;
exports.getMyOrder = getMyOrder;
exports.cancelOrder = cancelOrder;
const request_1 = require("./request");
function createOrderFromCart(chefId, cartItems, details) {
    return (0, request_1.request)('/diner/orders', {
        method: 'POST',
        data: {
            chefId,
            items: cartItems.map((item) => ({
                dishId: item.dish.id,
                quantity: item.quantity,
                note: item.note,
            })),
            ...details,
        },
    });
}
function listMyOrders() {
    return (0, request_1.request)('/diner/orders');
}
function getMyOrder(id) {
    return (0, request_1.request)(`/diner/orders/${id}`);
}
function cancelOrder(id) {
    return (0, request_1.request)(`/diner/orders/${id}/cancel`, { method: 'POST' });
}
