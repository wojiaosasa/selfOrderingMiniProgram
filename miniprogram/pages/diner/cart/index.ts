import { createOrderFromCart } from '../../../services/order';
import {
  cartItemCount,
  clearCart,
  loadCart,
  orderDetailPath,
  saveCart,
  updateCartItemQuantity,
  type CartDraft,
  type CartDraftItem,
} from '../../../utils/order';

type CartListItem = CartDraftItem & {
  dishId: number;
  displayNote: string;
};

Page({
  data: {
    cart: null as CartDraft | null,
    items: [] as CartListItem[],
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
    const cart = loadCart();
    this.setData({
      cart,
      items: cart?.items.map(toCartListItem) ?? [],
      chefName: cart?.chefName ?? '',
      totalText: `共 ${cart ? cartItemCount(cart) : 0} 份`,
    });
  },

  increase(event: WechatMiniprogram.TouchEvent) {
    this.changeQuantity(event, 1);
  },

  decrease(event: WechatMiniprogram.TouchEvent) {
    this.changeQuantity(event, -1);
  },

  changeQuantity(event: WechatMiniprogram.TouchEvent, delta: number) {
    const cart = this.data.cart;
    const dishId = Number(event.currentTarget.dataset.dishId);
    if (!cart || !Number.isInteger(dishId)) {
      return;
    }

    const item = cart.items.find((entry) => entry.dish.id === dishId);
    if (!item) {
      return;
    }

    const nextCart = updateCartItemQuantity(cart, dishId, item.quantity + delta);
    if (nextCart.items.length === 0) {
      clearCart();
    } else {
      saveCart(nextCart);
    }
    this.refreshCart();
  },

  handlePhoneInput(event: WechatMiniprogram.Input) {
    this.setData({ contactPhone: event.detail.value });
  },

  handleNoteInput(event: WechatMiniprogram.Input) {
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
      // 提交成功后清空本地草稿，避免用户返回购物车重复提交同一批菜品。
      const order = await createOrderFromCart(cart.chefId, cart.items, {
        contactPhone: this.data.contactPhone || null,
        note: this.data.note || null,
      });
      clearCart();
      wx.redirectTo({ url: orderDetailPath('diner', order.id) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '提交订单失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },
});

function toCartListItem(item: CartDraftItem): CartListItem {
  return {
    ...item,
    dishId: item.dish.id,
    displayNote: item.dish.portionNote || item.dish.tasteNote || '家常菜',
  };
}
