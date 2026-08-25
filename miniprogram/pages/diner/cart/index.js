"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = require("../../../services/order");
const order_2 = require("../../../utils/order");
Page({
    data: {
        cart: null,
        items: [],
        chefName: '',
        totalText: '共 0 份',
        contactPhone: '',
        note: '',
        loading: false,
    },
    onShow() {
        this.refreshCart();
    },
    goBack() {
        wx.navigateBack();
    },
    refreshCart() {
        const cart = (0, order_2.loadCart)();
        this.setData({
            cart,
            items: cart?.items.map(toCartListItem) ?? [],
            chefName: cart?.chefName ?? '',
            totalText: `共 ${cart ? (0, order_2.cartItemCount)(cart) : 0} 份`,
        });
    },
    increase(event) {
        this.changeQuantity(event, 1);
    },
    decrease(event) {
        this.changeQuantity(event, -1);
    },
    changeQuantity(event, delta) {
        const cart = this.data.cart;
        const dishId = Number(event.currentTarget.dataset.dishId);
        if (!cart || !Number.isInteger(dishId)) {
            return;
        }
        const item = cart.items.find((entry) => entry.dish.id === dishId);
        if (!item) {
            return;
        }
        const nextCart = (0, order_2.updateCartItemQuantity)(cart, dishId, item.quantity + delta);
        if (nextCart.items.length === 0) {
            (0, order_2.clearCart)();
        }
        else {
            (0, order_2.saveCart)(nextCart);
        }
        this.refreshCart();
    },
    handlePhoneInput(event) {
        this.setData({ contactPhone: event.detail.value });
    },
    handleNoteInput(event) {
        this.setData({ note: event.detail.value });
    },
    async submitOrder() {
        const cart = this.data.cart;
        if (!cart || cart.items.length === 0) {
            wx.showToast({ title: '还没有选择菜品', icon: 'none' });
            return;
        }
        if (this.data.loading) {
            return;
        }
        this.setData({ loading: true });
        try {
            const order = await (0, order_1.createOrderFromCart)(cart.chefId, cart.items, {
                contactPhone: this.data.contactPhone || null,
                note: this.data.note || null,
            });
            (0, order_2.clearCart)();
            wx.redirectTo({ url: (0, order_2.orderDetailPath)('diner', order.id) });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '提交订单失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
});
function toCartListItem(item) {
    return {
        ...item,
        dishId: item.dish.id,
        displayNote: item.dish.portionNote || item.dish.tasteNote || '家常菜',
    };
}
