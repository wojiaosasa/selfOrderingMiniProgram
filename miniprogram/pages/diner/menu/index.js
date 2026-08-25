"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const diner_1 = require("../../../services/diner");
const diner_2 = require("../../../utils/diner");
const order_1 = require("../../../utils/order");
Page({
    data: {
        categories: ['全部', '大荤', '小荤', '蔬菜', '汤'],
        chef: null,
        chefTitle: '菜单',
        chefSubtitle: '',
        dishes: [],
        cartCount: 0,
        cartButtonText: '点菜单',
        loading: false,
    },
    onLoad(query) {
        const chefId = Number(query.chefId);
        if (!Number.isInteger(chefId) || chefId <= 0) {
            wx.showToast({ title: '厨师信息无效', icon: 'none' });
            return;
        }
        void this.loadMenu(chefId);
    },
    async loadMenu(chefId) {
        if (this.data.loading) {
            return;
        }
        this.setData({ loading: true });
        try {
            const menu = await (0, diner_1.getChefMenu)(chefId);
            const currentCart = (0, order_1.loadCart)();
            const count = (0, order_1.cartItemCount)(currentCart?.chefId === menu.chef.userId ? currentCart : (0, order_1.emptyCart)(menu.chef));
            this.setData({
                chef: menu.chef,
                chefTitle: menu.chef.displayName,
                chefSubtitle: menu.chef.serviceNote ?? '',
                dishes: menu.dishes.map((dish) => ({
                    ...dish,
                    categoryLabel: (0, diner_2.dishCategoryLabel)(dish.category),
                    displayNote: dish.tasteNote || dish.portionNote || (0, diner_2.dishCategoryLabel)(dish.category),
                    thumbText: dishThumbText(dish),
                })),
                cartCount: count,
                cartButtonText: cartButtonText(count),
            });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '加载菜单失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
    addDish(event) {
        const dishId = Number(event.currentTarget.dataset.dishId);
        const chef = this.data.chef;
        const dish = this.data.dishes.find((item) => item.id === dishId);
        if (!chef || !dish) {
            wx.showToast({ title: '菜品信息无效', icon: 'none' });
            return;
        }
        const currentCart = (0, order_1.loadCart)();
        const baseCart = currentCart?.chefId === chef.userId ? currentCart : (0, order_1.emptyCart)(chef);
        const nextCart = (0, order_1.addDishToCart)(baseCart, dish);
        const count = (0, order_1.cartItemCount)(nextCart);
        (0, order_1.saveCart)(nextCart);
        this.setData({ cartCount: count, cartButtonText: cartButtonText(count) });
        wx.showToast({ title: '已加入点菜单', icon: 'success' });
    },
    goCart() {
        wx.navigateTo({ url: '/pages/diner/cart/index' });
    },
});
function cartButtonText(count) {
    return count > 0 ? `点菜单(${count})` : '点菜单';
}
function dishThumbText(dish) {
    if (dish.category === 'soup') {
        return '慢炖';
    }
    if (dish.category === 'vegetable') {
        return '清爽';
    }
    if (dish.category === 'small_meat') {
        return '鲜味';
    }
    return '现做';
}
